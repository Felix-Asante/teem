"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { XIcon } from "@phosphor-icons/react/ssr";
import { en } from "@/messages/en";

type Props = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
};

/** Bottom sheet on mobile, centred panel on desktop. Native <dialog> gives focus trapping and Escape. */
export function Sheet({ open, onClose, title, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog?.open) dialog?.showModal();
    if (!open && dialog?.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-labelledby="sheet-title"
      className="fixed inset-x-0 top-auto bottom-0 m-0 w-full max-w-none rounded-t-sheet bg-sheet p-6 text-ink transition-[translate] duration-250 ease-out backdrop:bg-ink/40 starting:open:translate-y-full motion-reduce:transition-none md:inset-0 md:m-auto md:max-w-lg md:rounded-sheet md:starting:open:translate-y-4"
    >
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 id="sheet-title" className="text-title">
          {title}
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label={en.common.close}
          className="flex size-11 items-center justify-center rounded-button hover:bg-laminate"
        >
          <XIcon size={20} aria-hidden />
        </button>
      </div>
      {children}
    </dialog>
  );
}
