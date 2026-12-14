"use client";

import type { InputHTMLAttributes } from "react";
import { updateDraft, useDraft } from "../draft-store";

type TextField = "name" | "role" | "organisation" | "location";
type Props = InputHTMLAttributes<HTMLInputElement> & { field: TextField; label: string };

/** An underlined blank inside the editor sentence, like writing on a badge (DESIGN §5.2). */
export function Blank({ field, label, className = "", ...props }: Props) {
  const draft = useDraft();
  return (
    <label className="inline-block">
      <span className="sr-only">{label}</span>
      <input
        value={draft[field]}
        onChange={(event) => updateDraft({ [field]: event.target.value })}
        maxLength={40}
        placeholder={label}
        className={`min-h-11 border-b border-hairline bg-transparent px-1 text-body-l text-ink outline-none placeholder:text-graphite focus:border-strap focus:shadow-[0_1px_0_0_var(--color-strap)] ${className}`}
        {...props}
      />
    </label>
  );
}
