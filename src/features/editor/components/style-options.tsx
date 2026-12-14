import type { ReactNode } from "react";
import { ART, palettes, patterns, type PaletteKey, type PatternKey } from "@/features/card";

type SwatchProps = { name: string; label: string; checked: boolean; onSelect: () => void; children: ReactNode };

/** A native radio with a visual swatch; selected is a 2 px ink ring with a gap (DESIGN §6). */
function Swatch({ name, label, checked, onSelect, children }: SwatchProps) {
  return (
    <label className="cursor-pointer">
      <input type="radio" name={name} checked={checked} onChange={onSelect} className="peer sr-only" />
      <span className="sr-only">{label}</span>
      <span
        aria-hidden
        className="block rounded-button p-1 ring-ink peer-checked:ring-2 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-strap"
      >
        {children}
      </span>
    </label>
  );
}

type InkProps = { palette: PaletteKey; checked: boolean; onSelect: () => void };

/** Two inks printed over each other. */
export function InkOption({ palette, ...props }: InkProps) {
  const { label, inkA, inkB } = palettes[palette];
  return (
    <Swatch name="palette" label={label} {...props}>
      <svg width={60} height={40} viewBox="0 0 60 40">
        <circle cx={20} cy={20} r={17} fill={inkA} />
        <circle cx={40} cy={20} r={17} fill={inkB} style={{ mixBlendMode: "multiply" }} />
      </svg>
    </Swatch>
  );
}

type PatternProps = { pattern: PatternKey; palette: PaletteKey; checked: boolean; onSelect: () => void };

/** A pattern printed in the inks chosen above, so the choice is seen in context. */
export function PatternOption({ pattern, palette, ...props }: PatternProps) {
  const ink = palettes[palette];
  return (
    <Swatch name="pattern" label={patterns[pattern].label} {...props}>
      <svg width={64} height={64} viewBox={`0 0 ${ART} ${ART}`} className="rounded-[4px]">
        <rect width={ART} height={ART} fill={ink.paper} />
        {patterns[pattern].draw(ink.inkA)}
        <circle cx={250} cy={90} r={100} fill={ink.inkB} style={{ mixBlendMode: "multiply" }} />
      </svg>
    </Swatch>
  );
}
