import type { ReactNode } from "react";

/** The lanyard strap and clip a card hangs from (DESIGN §7). Static: the moving version is Lanyard. */
export function Strap({ length = 96, children }: { length?: number; children: ReactNode }) {
  return (
    <div className="flex flex-col items-center">
      <div aria-hidden className="w-7 bg-strap" style={{ height: length }} />
      <div aria-hidden className="-mb-3 h-6 w-12 rounded-md border-4 border-ink bg-laminate" />
      <div className="rounded-card shadow-card">{children}</div>
    </div>
  );
}
