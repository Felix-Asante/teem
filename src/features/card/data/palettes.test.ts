import { describe, expect, it } from "vitest";
import { cardInk, palettes } from "./palettes";

// WCAG relative luminance and contrast ratio.
const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

describe("card palettes (DESIGN §10)", () => {
  it.each(Object.entries(palettes))("%s: card text and QR on paper reach 4.5:1", (_, { paper }) => {
    expect(contrast(cardInk, paper)).toBeGreaterThanOrEqual(4.5);
  });

  it("computes contrast correctly", () => {
    expect(contrast("#000000", "#FFFFFF")).toBeCloseTo(21, 0);
  });
});
