import { describe, expect, it } from "vitest";
import { emptyDraft } from "@/features/card";
import { DRAFT_KEY, parseDraft, updateDraft } from "./draft-store";

describe("parseDraft", () => {
  it("falls back to an empty draft for missing, broken or outdated data", () => {
    expect(parseDraft(null)).toBe(emptyDraft);
    expect(parseDraft("{not json")).toBe(emptyDraft);
    expect(parseDraft(JSON.stringify({ name: 42 }))).toBe(emptyDraft);
  });

  it("reads a saved draft", () => {
    const draft = { ...emptyDraft, name: "Aisha" };
    expect(parseDraft(JSON.stringify(draft))).toEqual(draft);
  });
});

describe("updateDraft", () => {
  it("merges changes into the saved draft", () => {
    localStorage.clear();
    updateDraft({ name: "Aisha" });
    updateDraft({ role: "Designer" });
    expect(parseDraft(localStorage.getItem(DRAFT_KEY))).toMatchObject({ name: "Aisha", role: "Designer" });
  });
});
