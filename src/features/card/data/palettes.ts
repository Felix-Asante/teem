// Card inks (DESIGN §2.2). Ink A carries the pattern; ink B is the overprint.
export const palettes = {
  federal: { label: "Federal", inkA: "#3255A4", inkB: "#F2387F", paper: "#F6F4EF" },
  "teal-sun": { label: "Teal and sun", inkA: "#00838A", inkB: "#FFD12E", paper: "#F7F6F1" },
  tangerine: { label: "Tangerine", inkA: "#FF6C2F", inkB: "#2E6FB7", paper: "#F7F3EE" },
  grass: { label: "Grass", inkA: "#00A95C", inkB: "#765BA7", paper: "#F4F5F0" },
  burgundy: { label: "Burgundy", inkA: "#914E72", inkB: "#FF8E91", paper: "#F8F2F0" },
  midnight: { label: "Midnight", inkA: "#1F2A55", inkB: "#7FC7E8", paper: "#EEF1F6" },
  fern: { label: "Fern", inkA: "#3D5A3B", inkB: "#E8B4A0", paper: "#F3F2EC" },
  signal: { label: "Signal", inkA: "#E63B2E", inkB: "#171B2E", paper: "#F5F5F2" },
  violet: { label: "Violet", inkA: "#5D3FD3", inkB: "#FFB3D9", paper: "#F4F2F8" },
  mono: { label: "Mono", inkA: "#171B2E", inkB: "#9AA1AE", paper: "#F6F7F8" },
} as const;

export type PaletteKey = keyof typeof palettes;
export type Palette = (typeof palettes)[PaletteKey];
export const paletteKeys = Object.keys(palettes) as [PaletteKey, ...PaletteKey[]];

/** Card text colour. Kept here, not in tokens.css, because Satori can't read CSS variables. */
export const cardInk = "#171B2E";
