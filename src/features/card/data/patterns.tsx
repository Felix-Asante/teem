import type { ReactNode } from "react";

// Patterns are drawn in ink A on a 320 × 320 tile (DESIGN §2.2). Plain SVG shapes only, so the
// browser and Satori draw them the same way.
// shortcut: 12 geometric stand-ins until the real patterns are drawn (plan.md Q7).
export const ART = 320;

const range = (count: number, step: number, start = 0) =>
  Array.from({ length: count }, (_, i) => start + i * step);

const grid = (step: number, draw: (x: number, y: number, i: number) => ReactNode) =>
  range(Math.ceil(ART / step) + 1, step).flatMap((y, row) =>
    range(Math.ceil(ART / step) + 1, step).map((x, col) => draw(x, y, row * 100 + col)),
  );

type Draw = (ink: string) => ReactNode;

export const patterns = {
  dots: { label: "Dots", draw: (ink) => grid(24, (x, y, i) => <circle key={i} cx={x} cy={y} r={6} fill={ink} />) },
  stripes: {
    label: "Stripes",
    draw: (ink) =>
      range(24, 28, -ART).map((x) => (
        <line key={x} x1={x} y1={ART} x2={x + ART} y2={0} stroke={ink} strokeWidth={10} />
      )),
  },
  grid: {
    label: "Grid",
    draw: (ink) =>
      range(12, 32).flatMap((p) => [
        <line key={`h${p}`} x1={0} y1={p} x2={ART} y2={p} stroke={ink} strokeWidth={3} />,
        <line key={`v${p}`} x1={p} y1={0} x2={p} y2={ART} stroke={ink} strokeWidth={3} />,
      ]),
  },
  waves: {
    label: "Waves",
    draw: (ink) =>
      range(12, 30, 0).map((y) => (
        <path key={y} d={`M-20 ${y} q20 -14 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0`} fill="none" stroke={ink} strokeWidth={6} />
      )),
  },
  rings: {
    label: "Rings",
    draw: (ink) =>
      range(14, 22, 10).map((r) => <circle key={r} cx={60} cy={260} r={r} fill="none" stroke={ink} strokeWidth={8} />),
  },
  checks: {
    label: "Checks",
    draw: (ink) => grid(40, (x, y, i) => ((x + y) / 40) % 2 === 0 && <rect key={i} x={x} y={y} width={40} height={40} fill={ink} />),
  },
  halftone: {
    label: "Halftone",
    draw: (ink) => grid(20, (x, y, i) => <circle key={i} cx={x} cy={y} r={1 + (y / ART) * 9} fill={ink} />),
  },
  sunburst: {
    label: "Sunburst",
    draw: (ink) =>
      range(9, 10).map((deg) => {
        // Rays fan out from the bottom-left corner.
        const point = (d: number) => `${(Math.cos((d * Math.PI) / 180) * 600).toFixed(1)} ${(ART - Math.sin((d * Math.PI) / 180) * 600).toFixed(1)}`;
        return <path key={deg} d={`M0 ${ART} L${point(deg)} L${point(deg + 5)} Z`} fill={ink} />;
      }),
  },
  zigzag: {
    label: "Zigzag",
    draw: (ink) =>
      range(11, 32, 8).map((y) => (
        <path key={y} d={`M-16 ${y} ${range(12, 32).map((x) => `L${x + 16} ${y - 14} L${x + 32} ${y}`).join(" ")}`} fill="none" stroke={ink} strokeWidth={6} />
      )),
  },
  confetti: {
    label: "Confetti",
    draw: (ink) =>
      range(42, 1).map((i) => {
        const x = (i * 97) % ART, y = (i * 61) % ART, turn = (i * 37) % 180;
        return <rect key={i} x={x} y={y} width={22} height={8} transform={`rotate(${turn} ${x + 11} ${y + 4})`} fill={ink} />;
      }),
  },
  arcs: {
    label: "Arcs",
    draw: (ink) => grid(40, (x, y, i) => <path key={i} d={`M${x} ${y + 40} A40 40 0 0 1 ${x + 40} ${y}`} fill="none" stroke={ink} strokeWidth={6} />),
  },
  plus: {
    label: "Plus",
    draw: (ink) => grid(32, (x, y, i) => <path key={i} d={`M${x - 8} ${y}h16M${x} ${y - 8}v16`} stroke={ink} strokeWidth={5} />),
  },
} satisfies Record<string, { label: string; draw: Draw }>;

export type PatternKey = keyof typeof patterns;
export const patternKeys = Object.keys(patterns) as [PatternKey, ...PatternKey[]];
