"use server";

import { updateTag } from "next/cache";
import { cardSchema } from "@/features/card";
import { getSession } from "@/features/auth/server";
import { handleAlternatives, handleProblem, type HandleProblem } from "@/features/profile";
import { takenHandles } from "@/features/profile/server";
import { db } from "@/lib/db";
import { rateLimit } from "@/lib/rate-limit";
import { profileLinks, profiles } from "@/db/schema";

export type HandleStatus =
  | { status: "available" }
  | { status: HandleProblem }
  | { status: "taken"; suggestions: string[] }
  | { status: "error" };

const allowCheck = rateLimit("handle-check", 60, "10 m"); // per user (ARCHITECTURE §9)

/** Live check while the user types a handle (plan M4.4). */
export async function checkHandle(handle: string, name: string): Promise<HandleStatus> {
  const session = await getSession();
  if (!session || !(await allowCheck(session.user.id))) return { status: "error" };
  const problem = handleProblem(handle);
  if (problem) return { status: problem };

  const alternatives = handleAlternatives(handle, name);
  const taken = await takenHandles([handle, ...alternatives]);
  if (!taken.has(handle)) return { status: "available" };
  return { status: "taken", suggestions: alternatives.filter((option) => !taken.has(option)).slice(0, 2) };
}

export type ClaimResult = { ok: true } | { error: "auth" | "card" | "taken" | "exists" | HandleProblem | "unknown" };

/** Saves the browser draft as the signed-in user's card, in one transaction (ARCHITECTURE §6.1.4). */
export async function claimCard(draft: unknown, handle: string): Promise<ClaimResult> {
  const session = await getSession();
  if (!session) return { error: "auth" };
  const card = cardSchema.safeParse(draft);
  if (!card.success) return { error: "card" };
  const problem = handleProblem(handle);
  if (problem) return { error: problem };

  const { links, ...fields } = card.data;
  try {
    await db.transaction(async (tx) => {
      const [profile] = await tx.insert(profiles).values({ ...fields, handle, userId: session.user.id }).returning({ id: profiles.id });
      await tx.insert(profileLinks).values(links.map((link, position) => ({ ...link, position, profileId: profile.id })));
    });
  } catch (error) {
    return { error: uniqueViolation(error) ?? "unknown" };
  }
  updateTag(`handle:${handle}`); // a visit before the claim may have cached "not found"
  return { ok: true };
}

/** Postgres unique violations: the handle is taken, or this user already has a card (D6). */
function uniqueViolation(error: unknown): "taken" | "exists" | null {
  const pg = (error as { cause?: { code?: string; constraint_name?: string } })?.cause ?? (error as { code?: string; constraint_name?: string });
  if (pg?.code !== "23505") return null;
  return pg.constraint_name?.includes("handle") ? "taken" : "exists";
}
