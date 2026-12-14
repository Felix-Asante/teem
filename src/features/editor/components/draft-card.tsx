"use client";

import { CardRender, type CardFonts } from "@/features/card";
import { en } from "@/messages/en";
import { useDraft } from "../draft-store";
import { firstLink } from "../first-link";

const browserFonts: CardFonts = { display: "var(--font-big-shoulders)", text: "var(--font-familjen)" };

/** The live preview: the same render as the PNG, drawn in the browser. */
export function DraftCard({ width = 320 }: { width?: number }) {
  const draft = useDraft();
  return (
    // opsz 72 matches the static display cut in the PNG. Ink changes cross-fade in 150 ms (DESIGN §7).
    <div className="[font-variation-settings:'opsz'_72] [&_svg_*]:transition-[fill,stroke] [&_svg_*]:duration-150 motion-reduce:[&_svg_*]:transition-none">
      <CardRender
        {...draft}
        name={draft.name.trim() || en.editor.placeholderName}
        qr={firstLink(draft)}
        width={width}
        fonts={browserFonts}
      />
    </div>
  );
}
