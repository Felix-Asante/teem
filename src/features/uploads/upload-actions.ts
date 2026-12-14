"use server";

import { DeleteObjectCommand, GetObjectCommand, PutObjectCommand } from "@aws-sdk/client-s3";
import { eq, sql } from "drizzle-orm";
import { updateTag } from "next/cache";
import { z } from "zod";
import { getSession } from "@/features/auth/server";
import { db } from "@/lib/db";
import { rateLimit } from "@/lib/rate-limit";
import { storage } from "@/lib/storage/client";
import { incomingKey, isIncomingKeyFor, profilePhotoKey } from "@/lib/storage/keys";
import { presignedPut } from "@/lib/storage/presign";
import { profiles } from "@/db/schema";
import { sniffImageType } from "./file-signature";
import { maxPhotoBytes, photoTypes } from "./limits";
import { processPhoto } from "./process-image";

const allow = rateLimit("upload", 10, "1 h"); // per user (ARCHITECTURE §9)
const request = z.object({ type: z.enum(photoTypes), size: z.number().int().positive().max(maxPhotoBytes) });

/** Step 1: a short-lived URL the browser uploads straight to R2 with (ARCHITECTURE §6.7.1–2). */
export async function requestUpload(input: { type: string; size: number }) {
  const session = await getSession();
  const file = request.safeParse(input);
  if (!storage || !session || !file.success) return { error: "invalid" as const };
  if (!(await allow(session.user.id))) return { error: "limited" as const };
  const key = incomingKey(session.user.id);
  return { key, url: await presignedPut(storage, key, file.data.type, file.data.size) };
}

/** Step 2: check, clean and publish the uploaded file, then point the profile at it (§6.7.4–6). */
export async function finaliseUpload(key: string) {
  const session = await getSession();
  if (!storage || !session || !isIncomingKeyFor(key, session.user.id)) return { error: "invalid" as const };
  const [profile] = await db.select({ id: profiles.id, photoKey: profiles.photoKey }).from(profiles).where(eq(profiles.userId, session.user.id));
  if (!profile) return { error: "invalid" as const };

  const raw = await storage.s3.send(new GetObjectCommand({ Bucket: storage.uploadsBucket, Key: key }));
  const bytes = await raw.Body!.transformToByteArray();
  const remove = () => storage!.s3.send(new DeleteObjectCommand({ Bucket: storage!.uploadsBucket, Key: key }));
  if (bytes.length > maxPhotoBytes || !sniffImageType(bytes)) return remove().then(() => ({ error: "invalid" as const }));

  const { output, hash } = await processPhoto(bytes);
  const photoKey = profilePhotoKey(profile.id, hash);
  await storage.s3.send(
    new PutObjectCommand({ Bucket: storage.publicBucket, Key: photoKey, Body: output, ContentType: "image/webp", CacheControl: "public, max-age=31536000, immutable" }),
  );
  await db.update(profiles).set({ photoKey, renderVersion: sql`${profiles.renderVersion} + 1` }).where(eq(profiles.id, profile.id));
  // The old photo goes only after the database points at the new one, so a failure never leaves a broken image.
  if (profile.photoKey && profile.photoKey !== photoKey) {
    await storage.s3.send(new DeleteObjectCommand({ Bucket: storage.publicBucket, Key: profile.photoKey }));
  }
  await remove();
  updateTag(`profile:${profile.id}`);
  return { ok: true as const };
}
