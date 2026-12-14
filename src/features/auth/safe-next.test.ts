import { describe, expect, it } from "vitest";
import { safeNextPath } from "./safe-next";

describe("safeNextPath", () => {
  it("keeps paths on this site", () => {
    expect(safeNextPath("/claim")).toBe("/claim");
    expect(safeNextPath("/dashboard?tab=inbox")).toBe("/dashboard?tab=inbox");
  });

  it.each(["https://evil.com", "//evil.com", "/\\evil.com", "javascript:alert(1)", "", null, undefined])(
    "falls back for %j",
    (next) => {
      expect(safeNextPath(next)).toBe("/dashboard");
    },
  );
});
