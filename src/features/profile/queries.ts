import "server-only";
import { and, asc, eq, gt, inArray, sql } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";
import { paletteKeys, patternKeys, type PaletteKey, type PatternKey } from "@/features/card";
import { db } from "@/lib/db";
import { handleRedirects, profileLinks, profiles } from "@/db/schema";

export type Profile = NonNullable<Awaited<ReturnType<typeof getProfileById>>>;

export async function getProfileById(id: string) {
  const [profile] = await db.select().from(profiles).where(eq(profiles.id, id));
  if (!profile) return null;
  const links = await db
    .select({ kind: profileLinks.kind, value: profileLinks.value })
    .from(profileLinks)
    .where(eq(profileLinks.profileId, id))
    .orderBy(asc(profileLinks.position));
  // A palette or pattern removed from the data files falls back instead of breaking the page.
  const palette = (paletteKeys as string[]).includes(profile.palette) ? (profile.palette as PaletteKey) : "federal";
  const pattern = (patternKeys as string[]).includes(profile.pattern) ? (profile.pattern as PatternKey) : "dots";
  return { ...profile, palette, pattern, links };
}

/**
 * The public profile behind /u/{handle}, cached until the owner changes it (ARCHITECTURE §6.2.2).
 * Edits call updateTag(`profile:{id}`); claiming or freeing a handle calls updateTag(`handle:{handle}`).
 */
export async function getPublicProfile(handle: string) {
  "use cache";
  cacheLife("max");
  cacheTag(`handle:${handle}`);
  const [row] = await db.select({ id: profiles.id }).from(profiles).where(eq(profiles.handle, handle));
  if (!row) return null;
  cacheTag(`profile:${row.id}`);
  return getProfileById(row.id);
}

/** The current handle for an old one, for 90 days after a change (PRD FR-14). */
export async function getRedirectedHandle(handle: string) {
  const [row] = await db
    .select({ handle: profiles.handle })
    .from(handleRedirects)
    .innerJoin(profiles, eq(profiles.id, handleRedirects.profileId))
    .where(and(eq(handleRedirects.handle, handle), gt(handleRedirects.expiresAt, sql`now()`))); // the database clock, not new Date(), which prerendering rejects
  return row?.handle ?? null;
}

export async function getProfileByUserId(userId: string) {
  const [row] = await db.select({ id: profiles.id }).from(profiles).where(eq(profiles.userId, userId));
  return row ? getProfileById(row.id) : null;
}

/** Which of these handles are already in use. */
export async function takenHandles(handles: string[]) {
  if (!handles.length) return new Set<string>();
  const rows = await db.select({ handle: profiles.handle }).from(profiles).where(inArray(profiles.handle, handles));
  return new Set(rows.map((row) => row.handle));
}
