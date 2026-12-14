import "server-only";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { CardFonts } from "./card";

// Read once per server instance (ARCHITECTURE §6.3.4). Static TTFs: Satori can't read woff2 or variable fonts.
const dir = join(process.cwd(), "src/features/card/render/fonts");
const load = (file: string) => readFile(join(dir, file));

const [display, text400, text600] = await Promise.all([
  load("BigShoulders-700.ttf"),
  load("FamiljenGrotesk-400.ttf"),
  load("FamiljenGrotesk-600.ttf"),
]);

export const satoriFonts = [
  { name: "Big Shoulders", data: display, weight: 700 as const, style: "normal" as const },
  { name: "Familjen Grotesk", data: text400, weight: 400 as const, style: "normal" as const },
  { name: "Familjen Grotesk", data: text600, weight: 600 as const, style: "normal" as const },
];

export const satoriFontNames: CardFonts = { display: "Big Shoulders", text: "Familjen Grotesk" };
