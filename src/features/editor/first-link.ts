import { normaliseLink, type Draft } from "@/features/card";

/** The first link that is valid: what an unclaimed card's QR code opens. */
export const firstLink = (draft: Draft) =>
  draft.links.map((link) => normaliseLink(link.kind, link.value)).find(Boolean) ?? null;
