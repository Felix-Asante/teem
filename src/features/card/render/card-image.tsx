import "server-only";
import { ImageResponse } from "next/og";
import type { Card } from "../schema";
import { CardRender, cardHeight } from "./card";
import { satoriFontNames, satoriFonts } from "./fonts";

/** PNG of a card. `qr` is what the code opens: the profile URL once claimed. */
export function cardImage(card: Card, qr: string, width = 720) {
  return new ImageResponse(<CardRender {...card} qr={qr} width={width} fonts={satoriFontNames} />, {
    width,
    height: cardHeight(width),
    fonts: satoriFonts,
  });
}

/** Link preview (PRD FR-7): the card on the laminate grey, 1200 × 630. */
export function cardOgImage(card: Card, qr: string) {
  const width = Math.round((560 * 54) / 85.6);
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", alignItems: "center", justifyContent: "center", backgroundColor: "#ECEEF1" }}>
        <CardRender {...card} qr={qr} width={width} fonts={satoriFontNames} />
      </div>
    ),
    { width: 1200, height: 630, fonts: satoriFonts },
  );
}
