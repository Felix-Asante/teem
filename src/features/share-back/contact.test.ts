import { describe, expect, it } from "vitest";
import { normaliseContact } from "./contact";

describe("normaliseContact", () => {
  it.each([
    ["sam@studio.co", "mailto:sam@studio.co"],
    ["@sam.makes", "@sam.makes"],
    ["+212 6 12 34 56 78", "tel:+212612345678"],
    ["sam.studio", "https://sam.studio/"],
    ["linkedin.com/in/sam", "https://linkedin.com/in/sam"],
  ])("%j → %j", (raw, expected) => {
    expect(normaliseContact(raw)).toBe(expected);
  });

  it.each(["", "javascript:alert(1)", "sam@", "@", "@has spaces", "not a contact"])("rejects %j", (raw) => {
    expect(normaliseContact(raw)).toBeNull();
  });
});
