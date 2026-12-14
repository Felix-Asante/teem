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
