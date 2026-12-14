import type { ReactNode } from "react";
import { DraftCard } from "@/features/editor";
import { Strap } from "@/ui/strap";

// Editor stage (DESIGN §5.2): the card hangs on the left, the step on the right. On mobile the card sits
// on top at 60% size. The strap is still here; it only swings on the done step, where Motion is loaded.
// shortcut: the mobile card doesn't shrink as you scroll yet.
export default function StepsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid flex-1 md:grid-cols-[5fr_7fr]">
      <div aria-hidden className="flex justify-center bg-laminate pb-6 md:sticky md:top-0 md:h-dvh">
        <div className="max-md:[zoom:0.6]">
          <Strap length={72}>
            <DraftCard />
          </Strap>
        </div>
      </div>
      <main className="bg-sheet px-5 pt-8 pb-32 md:px-12 md:py-16">{children}</main>
    </div>
  );
}
