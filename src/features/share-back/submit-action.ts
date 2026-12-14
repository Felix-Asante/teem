"use server";

import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/lib/db";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { profiles, shareBacks } from "@/db/schema";
import { shareBackSchema } from "./schema";

export type ShareBackState = {
  status: "idle" | "sent" | "invalid" | "limited" | "closed";
  errors?: Partial<Record<"name" | "contact" | "message", true>>;
};

// ARCHITECTURE §6.5 rate limits.
const perIp = rateLimit("share-back-ip", 5, "1 h");
const perProfile = rateLimit("share-back-profile", 50, "1 d");

/** Checks in the order ARCHITECTURE §6.5 gives: honeypot, rate limit, validation, owner setting. */
export async function submitShareBack(profileId: string, _: ShareBackState, form: FormData): Promise<ShareBackState> {
  if (form.get("website")) return { status: "sent" }; // honeypot: a bot gets the same answer and learns nothing
  if (!(await perIp(await clientIp())) || !(await perProfile(profileId))) return { status: "limited" };

  const parsed = shareBackSchema.safeParse({ name: form.get("name"), contact: form.get("contact"), message: form.get("message") ?? "" });
  if (!parsed.success) {
    const errors = Object.fromEntries(parsed.error.issues.map((issue) => [issue.path[0], true]));
    return { status: "invalid", errors };
  }

  if (!z.uuid().safeParse(profileId).success) return { status: "closed" };
  const [owner] = await db
    .select({ enabled: profiles.shareBackEnabled, paused: profiles.isPaused })
    .from(profiles)
    .where(eq(profiles.id, profileId));
  if (!owner?.enabled || owner.paused) return { status: "closed" };

  await db.insert(shareBacks).values({ profileId, ...parsed.data });
  return { status: "sent" };
}
