"use client";

import { useSyncExternalStore } from "react";
import { draftSchema, emptyDraft, type Draft } from "@/features/card";

// The draft lives in this browser until the card is claimed (ARCHITECTURE §6.1, PRD FR-4).
export const DRAFT_KEY = "teem:draft:v1";

const listeners = new Set<() => void>();
let cache: { raw: string | null; draft: Draft } = { raw: null, draft: emptyDraft };

/** An old or damaged draft resets to empty instead of crashing the editor. */
export function parseDraft(raw: string | null): Draft {
  if (!raw) return emptyDraft;
  try {
    const parsed = draftSchema.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : emptyDraft;
  } catch {
    return emptyDraft;
  }
}

function read(): Draft {
  const raw = localStorage.getItem(DRAFT_KEY);
  if (raw !== cache.raw) cache = { raw, draft: parseDraft(raw) }; // same object until it changes
  return cache.draft;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener); // edits in another tab
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export const useDraft = () => useSyncExternalStore(subscribe, read, () => emptyDraft);

export function updateDraft(patch: Partial<Draft>) {
  localStorage.setItem(DRAFT_KEY, JSON.stringify({ ...read(), ...patch }));
  listeners.forEach((listener) => listener());
}

const noop = () => () => {};
/** False during the server render and hydration, when the saved draft can't be read yet. */
export const useDraftLoaded = () => useSyncExternalStore(noop, () => true, () => false);

/** After the card is claimed, the server copy is the real one. */
export function clearDraft() {
  localStorage.removeItem(DRAFT_KEY);
  listeners.forEach((listener) => listener());
}
