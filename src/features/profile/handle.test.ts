import { describe, expect, it } from "vitest";
import { handleAlternatives, handleProblem, suggestHandle } from "./handle";

describe("handleProblem", () => {
  it.each(["aisha", "aisha-benali", "a1b", "x".repeat(24)])("accepts %j", (handle) => {
    expect(handleProblem(handle)).toBeNull();
  });

  it.each(["ab", "x".repeat(25), "Aisha", "aisha_b", "-aisha", "aisha-", "ai--sha", "aïsha", "a b"])("rejects %j", (handle) => {
    expect(handleProblem(handle)).toBe("invalid");
  });

  it("blocks reserved words", () => {
    expect(handleProblem("dashboard")).toBe("reserved");
    expect(handleProblem("api")).toBe("reserved");
  });
});

describe("suggestHandle", () => {
  it.each([
    ["Aisha Benali", "aisha-benali"],
    ["Aïsha  Benali!", "aisha-benali"],
    ["  Jean-Luc Picard ", "jean-luc-picard"],
    ["Alexandria Ocasio-Cortez Smith", "alexandria-ocasio-cortez"],
    ["李", ""],
    ["Al", ""],
  ])("%j → %j", (name, expected) => {
    expect(suggestHandle(name)).toBe(expected);
  });
});

describe("handleAlternatives", () => {
  it("offers valid alternatives that differ from the taken handle", () => {
    const options = handleAlternatives("aisha-benali", "Aisha Benali");
    expect(options).toContain("aisha-b");
    expect(options).not.toContain("aisha-benali");
    options.forEach((option) => expect(handleProblem(option)).toBeNull());
  });
});
