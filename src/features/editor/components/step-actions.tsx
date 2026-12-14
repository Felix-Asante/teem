import type { ReactNode } from "react";

/** A step's buttons: in a bar fixed to the bottom on mobile (DESIGN §5.2), inline on desktop. */
export function StepActions({ children }: { children: ReactNode }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-10 flex items-center justify-end gap-4 border-t border-hairline bg-sheet px-5 py-3 md:static md:justify-start md:border-0 md:bg-transparent md:p-0">
      {children}
    </div>
  );
}
