// Handle rules (ARCHITECTURE §5): 3–24 lowercase letters, numbers and single dashes.
const pattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

// Paths and words a handle must never take over.
const reserved = new Set([
  "admin", "api", "app", "dashboard", "dev", "e", "events", "help", "make", "me", "new", "pricing",
  "settings", "sign-in", "sign-out", "signin", "signup", "support", "teem", "u", "www",
]);

export type HandleProblem = "invalid" | "reserved";

export function handleProblem(handle: string): HandleProblem | null {
  if (handle.length < 3 || handle.length > 24 || !pattern.test(handle)) return "invalid";
  return reserved.has(handle) ? "reserved" : null;
}

/** "Aïsha Benali" → "aisha-benali". Empty if nothing usable is left. */
export function suggestHandle(name: string): string {
  const handle = name
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "") // accents
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 24)
    .replace(/-+$/, "");
  return handleProblem(handle) === "invalid" ? "" : handle;
}

/** Alternatives to offer when a handle is taken: "aisha-b", "aisha-benali-2". */
export function handleAlternatives(handle: string, name: string): string[] {
  const [first, last] = suggestHandle(name).split("-");
  const options = [last && `${first}-${last[0]}`, `${handle.slice(0, 22)}-2`, `${handle.slice(0, 22)}-hi`];
  return options.filter((option): option is string => Boolean(option) && option !== handle && !handleProblem(option));
}
