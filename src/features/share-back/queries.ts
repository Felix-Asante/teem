import "server-only";
import { desc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { shareBacks } from "@/db/schema";

// shortcut: the latest 50 only; add paging when someone's inbox outgrows it.
export function inboxFor(profileId: string) {
  return db
    .select({ id: shareBacks.id, name: shareBacks.name, contact: shareBacks.contact, message: shareBacks.message, readAt: shareBacks.readAt, createdAt: shareBacks.createdAt })
    .from(shareBacks)
    .where(eq(shareBacks.profileId, profileId))
    .orderBy(desc(shareBacks.createdAt))
    .limit(50);
}
