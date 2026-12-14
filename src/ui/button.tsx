import type { ButtonHTMLAttributes } from "react";

type Kind = "primary" | "secondary" | "text";

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 text-body font-semibold disabled:opacity-50 disabled:pointer-events-none";

const kinds: Record<Kind, string> = {
  // ink on strap: about 4.6:1. White on strap fails at this size (DESIGN §6).
  primary: "rounded-button bg-strap px-6 text-ink hover:brightness-95",
  secondary: "rounded-button border-[1.5px] border-ink px-6 text-ink hover:bg-sheet",
  text: "px-1 text-ink underline-offset-4 hover:underline",
};

/** Class names for a button, so links can look like buttons too: `<a className={buttonStyles("primary")}>`. */
export function buttonStyles(kind: Kind = "primary", className = "") {
  return `${base} ${kinds[kind]} ${className}`;
}

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { kind?: Kind };

export function Button({ kind = "primary", className, type = "button", ...props }: Props) {
  return <button type={type} className={buttonStyles(kind, className)} {...props} />;
}
