"use client";

import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";

const ToastContext = createContext<(message: string) => void>(() => {});

/** Show a short confirmation that uses the action's verb: "Link copied" (DESIGN §6). */
export const useToast = () => useContext(ToastContext);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const show = useCallback((next: string) => {
    clearTimeout(timer.current);
    setMessage(next);
    timer.current = setTimeout(() => setMessage(""), 4000);
  }, []);

  return (
    <ToastContext value={show}>
      {children}
      {/* Always rendered so screen readers pick up every change. */}
      <div
        role="status"
        className="pointer-events-none fixed inset-x-5 top-5 z-50 flex justify-center md:inset-x-auto md:top-auto md:bottom-8 md:left-12"
      >
        {message && <p className="rounded-button bg-ink px-4 py-3 text-body text-sheet">{message}</p>}
      </div>
    </ToastContext>
  );
}
