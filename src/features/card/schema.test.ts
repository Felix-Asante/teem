import { describe, expect, it } from "vitest";
import { cardSchema, draftSchema, emptyDraft } from "./schema";

const card = { ...emptyDraft, name: "Aisha Benali", links: [{ kind: "linkedin", value: "@aishabenali" }] };

describe("cardSchema", () => {
  it("accepts a finished card and normalises its links", () => {
    const parsed = cardSchema.parse(card);
    expect(parsed.links[0].value).toBe("https://www.linkedin.com/in/aishabenali");
  });

  it("needs a name and at least one valid link", () => {
    expect(cardSchema.safeParse({ ...card, name: "  " }).success).toBe(false);
    expect(cardSchema.safeParse({ ...card, links: [] }).success).toBe(false);
    expect(cardSchema.safeParse({ ...card, links: [{ kind: "website", value: "javascript:alert(1)" }] }).success).toBe(false);
  });

  it("enforces the field limits", () => {
    expect(cardSchema.safeParse({ ...card, name: "a".repeat(41) }).success).toBe(false);
    expect(cardSchema.safeParse({ ...card, note: "a".repeat(121) }).success).toBe(false);
    expect(cardSchema.safeParse({ ...card, links: Array(9).fill(card.links[0]) }).success).toBe(false);
    expect(cardSchema.safeParse({ ...card, palette: "neon" }).success).toBe(false);
  });
});

describe("draftSchema", () => {
  it("accepts the empty draft", () => {
    expect(draftSchema.parse(emptyDraft)).toEqual(emptyDraft);
  });
});

describe("draft vs card trimming", () => {
  it("keeps spaces in a draft so typing isn't eaten, and trims the finished card", () => {
    expect(draftSchema.parse({ ...emptyDraft, name: "Aisha " }).name).toBe("Aisha ");
    expect(cardSchema.parse({ ...card, name: " Aisha Benali " }).name).toBe("Aisha Benali");
  });
});
