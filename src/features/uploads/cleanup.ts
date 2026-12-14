import "server-only";
import { DeleteObjectsCommand, ListObjectsV2Command } from "@aws-sdk/client-s3";
import { isNotNull } from "drizzle-orm";
import { db } from "@/lib/db";
import { storage } from "@/lib/storage/client";
import { profiles } from "@/db/schema";

/** Weekly: delete public photos no profile points to any more (ARCHITECTURE §6.7, "Deleting"). */
export async function deleteOrphanedPhotos() {
  if (!storage) return { deleted: 0 };
  const used = new Set((await db.select({ key: profiles.photoKey }).from(profiles).where(isNotNull(profiles.photoKey))).map((row) => row.key));
  const dayAgo = Date.now() - 24 * 60 * 60 * 1000; // leave anything an upload may still be finishing with
  let deleted = 0;
  let token: string | undefined;
  do {
    const page = await storage.s3.send(new ListObjectsV2Command({ Bucket: storage.publicBucket, Prefix: "profiles/", ContinuationToken: token }));
    const orphans = (page.Contents ?? []).filter((o) => o.Key && !used.has(o.Key) && (o.LastModified?.getTime() ?? 0) < dayAgo);
    if (orphans.length) {
      await storage.s3.send(new DeleteObjectsCommand({ Bucket: storage.publicBucket, Delete: { Objects: orphans.map((o) => ({ Key: o.Key! })) } }));
      deleted += orphans.length;
    }
    token = page.NextContinuationToken;
  } while (token);
  return { deleted };
}
