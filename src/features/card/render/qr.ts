import { encode } from "uqr";

/** QR modules as one SVG path in a size × size box, so Satori and the browser draw it the same way. */
export function qrPath(text: string) {
  const { data, size } = encode(text, { ecc: "M", border: 0 });
  let d = "";
  data.forEach((row, y) =>
    row.forEach((on, x) => {
      if (on) d += `M${x} ${y}h1v1h-1z`;
    }),
  );
  return { d, size };
}
