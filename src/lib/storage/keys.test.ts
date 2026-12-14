import { describe, expect, it } from "vitest";
import { incomingKey, isIncomingKeyFor, profilePhotoKey } from "./keys";

describe("storage keys", () => {
  it("only accepts a user's own incoming keys", () => {
    const key = incomingKey("user_1");
    expect(isIncomingKeyFor(key, "user_1")).toBe(true);
    expect(isIncomingKeyFor(key, "user_2")).toBe(false);
    expect(isIncomingKeyFor("incoming/user_1/../profiles/x", "user_1")).toBe(false);
    expect(isIncomingKeyFor("profiles/abc/123.webp", "user_1")).toBe(false);
  });

  it("names photos by profile and content hash", () => {
    expect(profilePhotoKey("p1", "abc")).toBe("profiles/p1/abc.webp");
  });
});
