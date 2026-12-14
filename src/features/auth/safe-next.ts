/**
 * Where to go after sign-in. Only paths on this site are allowed, so a crafted link can't send people
 * to another site after they sign in (ARCHITECTURE §9: no open redirects).
 */
export function safeNextPath(next: string | null | undefined, fallback = "/dashboard") {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.startsWith("/\\")) return fallback;
  return next;
}
