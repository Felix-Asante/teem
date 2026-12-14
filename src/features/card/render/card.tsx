import { cardInk, palettes, type PaletteKey } from "../data/palettes";
import { ART, patterns, type PatternKey } from "../data/patterns";
import { qrPath } from "./qr";

export type CardFonts = { display: string; text: string };

type Props = {
  name: string;
  role: string;
  organisation: string;
  location: string;
  note: string;
  palette: PaletteKey;
  pattern: PatternKey;
  /** What the QR code opens. Null draws an empty frame. */
  qr: string | null;
  width: number;
  fonts: CardFonts;
};

/** CR80 card, portrait. */
export const cardHeight = (width: number) => Math.round((width * 85.6) / 54);

/**
 * The one card render (ARCHITECTURE §1.1) for the preview, PNG, Open Graph and Wallet images.
 * Satori rules: inline styles, flexbox only, display:flex on any element with several children.
 * Sizes are designed at 320 px wide and scaled by `s`.
 */
export function CardRender({ width, palette, pattern, qr, fonts, ...text }: Props) {
  const s = width / 320;
  const ink = palettes[palette];
  const artHeight = Math.round(cardHeight(width) * 0.56);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        position: "relative",
        width,
        height: cardHeight(width),
        borderRadius: 22 * s,
        overflow: "hidden",
        backgroundColor: ink.paper,
        color: cardInk,
      }}
    >
      <div style={{ display: "flex", position: "relative", height: artHeight }}>
        {/* The viewBox keeps the art area's proportions, so patterns crop instead of stretching. */}
        <svg width={width} height={artHeight} viewBox={`0 0 ${ART} ${(ART * artHeight) / width}`}>
          <g>{patterns[pattern].draw(ink.inkA)}</g>
          {/* Ink B printed over ink A: multiply mixes them where they overlap, like riso inks. */}
          <circle cx={250} cy={90} r={100} fill={ink.inkB} style={{ mixBlendMode: "multiply" }} />
        </svg>
        <QrTile qr={qr} frame={ink.inkB} paper={ink.paper} s={s} />
      </div>
      <InfoPanel {...text} s={s} fonts={fonts} />
    </div>
  );
}

type PanelProps = Pick<Props, "name" | "role" | "organisation" | "location" | "note" | "fonts"> & { s: number };

/** Card text sits on plain paper, never on the pattern (DESIGN §2.2). */
function InfoPanel({ s, fonts, ...text }: PanelProps) {
  const meta = [text.role, text.organisation].filter(Boolean).join(", ");
  return (
    <div style={{ display: "flex", flexDirection: "column", flexGrow: 1, padding: `${18 * s}px ${20 * s}px`, gap: 8 * s }}>
      <div style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: 32 * s, lineHeight: 1, letterSpacing: -0.32 * s }}>
        {text.name}
      </div>
      <div style={{ display: "flex", flexDirection: "column", fontFamily: fonts.text, fontSize: 14 * s, lineHeight: 1.43 }}>
        {meta && <div style={{ fontWeight: 600 }}>{meta}</div>}
        {text.location && <div>{text.location}</div>}
      </div>
      {text.note && <div style={{ fontFamily: fonts.text, fontSize: 14 * s, lineHeight: 1.43 }}>{text.note}</div>}
    </div>
  );
}

function QrTile({ qr, frame, paper, s }: { qr: string | null; frame: string; paper: string; s: number }) {
  const code = qr ? qrPath(qr) : null;
  return (
    <div
      style={{
        display: "flex",
        position: "absolute",
        right: 18 * s,
        bottom: -14 * s,
        padding: 6 * s,
        backgroundColor: paper,
        border: `${4 * s}px solid ${frame}`,
        borderRadius: 8 * s,
      }}
    >
      <svg width={76 * s} height={76 * s} viewBox={code ? `0 0 ${code.size} ${code.size}` : "0 0 1 1"}>
        {code && <path d={code.d} fill={cardInk} shapeRendering="crispEdges" />}
      </svg>
    </div>
  );
}
