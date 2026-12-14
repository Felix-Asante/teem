import { describe, expect, it } from "vitest";
import { emptyDraft } from "@/features/card";
import { cardDescription } from "./card-description";

describe("cardDescription", () => {
  it("reads like a sentence and skips empty parts", () => {
    const draft = { ...emptyDraft, name: "Aisha Benali", role: "Product designer", organisation: "Atlas", location: "Casablanca" };
    expect(cardDescription(draft)).toBe("Teem card for Aisha Benali, Product designer at Atlas, Casablanca");
    expect(cardDescription({ ...draft, role: "", location: "" })).toBe("Teem card for Aisha Benali, Atlas");
  });
});
