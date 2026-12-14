import { describe, expect, it } from "vitest";
import { displayLink, normaliseLink } from "./normalise-link";

describe("normaliseLink", () => {
  it.each([
    ["website", "aisha.design", "https://aisha.design/"],
    ["website", "http://aisha.design/work", "https://aisha.design/work"],
    ["website", "  https://aisha.design  ", "https://aisha.design/"],
    ["linkedin", "aishabenali", "https://www.linkedin.com/in/aishabenali"],
    ["linkedin", "linkedin.com/in/aishabenali", "https://linkedin.com/in/aishabenali"],
    ["instagram", "@aisha.b", "https://www.instagram.com/aisha.b"],
    ["x", "https://twitter.com/aisha", "https://twitter.com/aisha"],
    ["tiktok", "@aisha", "https://www.tiktok.com/@aisha"],
    ["email", "aisha@atlas.ma", "mailto:aisha@atlas.ma"],
    ["email", "mailto:aisha@atlas.ma", "mailto:aisha@atlas.ma"],
    ["phone", "+212 6 12 34 56 78", "tel:+212612345678"],
    ["whatsapp", "+212 (6) 12-34-56-78", "https://wa.me/212612345678"],
  ] as const)("%s %j → %s", (kind, raw, expected) => {
    expect(normaliseLink(kind, raw)).toBe(expected);
  });

  it.each([
    ["website", "javascript:alert(1)"],
    ["website", "JavaScript:alert(1)"],
    ["website", "data:text/html,hi"],
    ["custom", "ftp://files.example.com"],
    ["website", "not a url"],
    ["website", "localhost"],
    ["website", ""],
    ["linkedin", "https://evil.com/in/aisha"],
    ["linkedin", "https://linkedin.com.evil.com/in/aisha"],
    ["instagram", "has spaces"],
    ["email", "aisha@"],
    ["phone", "12"],
    ["website", `https://${"a".repeat(200)}.com`],
  ] as const)("rejects %s %j", (kind, raw) => {
    expect(normaliseLink(kind, raw)).toBeNull();
  });
});

describe("displayLink", () => {
  it("drops the scheme, www and trailing slash", () => {
    expect(displayLink("https://www.aisha.design/")).toBe("aisha.design");
    expect(displayLink("mailto:aisha@atlas.ma")).toBe("aisha@atlas.ma");
    expect(displayLink("tel:+212612345678")).toBe("+212612345678");
  });
});
