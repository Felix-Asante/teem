"use server";

import { and, eq, inArray, isNull } from "drizzle-orm";
import { z } from "zod";
import { getSession } from "@/features/auth/server";
import { db } from "@/lib/db";
import { profiles, shareBacks } from "@/db/schema";

/** Marks share-backs as read once the owner has seen them. Only their own rows can change. */
export async function markRead(ids: string[]) {
  const session = await getSession();
  const valid = z.array(z.uuid()).max(100).safeParse(ids);
  if (!session || !valid.success || !valid.data.length) return;
  const own = db.select({ id: profiles.id }).from(profiles).where(eq(profiles.userId, session.user.id));
  await db
    .update(shareBacks)
    .set({ readAt: new Date() })
    .where(and(inArray(shareBacks.id, valid.data), inArray(shareBacks.profileId, own), isNull(shareBacks.readAt)));
}
