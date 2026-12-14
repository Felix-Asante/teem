import { describe, expect, it } from "vitest";
import { encode } from "uqr";
import { qrPath } from "./qr";

describe("qrPath", () => {
  it("draws one square per dark module", () => {
    const text = "https://www.linkedin.com/in/aishabenali";
    const { d, size } = qrPath(text);
    const dark = encode(text, { ecc: "M", border: 0 }).data.flat().filter(Boolean).length;
    expect(size).toBeGreaterThanOrEqual(21);
    expect(d.match(/M/g)).toHaveLength(dark);
  });
});
