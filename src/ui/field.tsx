import { useId, type InputHTMLAttributes } from "react";
import { WarningCircleIcon } from "@phosphor-icons/react/ssr";

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
};

/** Underline input (DESIGN §6). The underline thickens and turns strap on focus. */
export function Field({ label, error, id, className = "", ...props }: Props) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;

  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <label htmlFor={inputId} className="text-small text-graphite">
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className="min-h-11 border-b border-hairline bg-transparent text-body text-ink outline-none placeholder:text-graphite focus:border-strap focus:shadow-[0_1px_0_0_var(--color-strap)] aria-invalid:border-error"
        {...props}
      />
      <p id={errorId} aria-live="polite" className="flex items-center gap-1 text-small text-error empty:hidden">
        {error && (
          <>
            <WarningCircleIcon size={16} aria-hidden />
            {error}
          </>
        )}
      </p>
    </div>
  );
}
