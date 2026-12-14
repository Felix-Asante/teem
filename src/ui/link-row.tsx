import type { ReactNode } from "react";

type Props = {
  href: string;
  glyph: ReactNode;
  label: string;
  value: string;
};

/** A list row on the profile page; the whole row is the tap target (DESIGN §6). */
export function LinkRow({ href, glyph, label, value }: Props) {
  return (
    <a
      href={href}
      className="flex min-h-12 items-center gap-3 border-b border-hairline py-3 text-ink hover:bg-sheet"
      rel="noopener noreferrer"
    >
      <span aria-hidden className="flex size-5 shrink-0 items-center justify-center">
        {glyph}
      </span>
      <span className="text-body">{label}</span>
      <span className="ml-auto truncate text-body text-graphite">{value}</span>
    </a>
  );
}
