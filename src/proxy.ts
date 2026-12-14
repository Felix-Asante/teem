import { NextResponse, type NextRequest } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

// A fast redirect for signed-out visitors. Not a security check: every page and action still
// verifies the session itself (ARCHITECTURE §9).
export function proxy(request: NextRequest) {
  if (getSessionCookie(request)) return NextResponse.next();
  const next = request.nextUrl.pathname + request.nextUrl.search;
  return NextResponse.redirect(new URL(`/sign-in?next=${encodeURIComponent(next)}`, request.url));
}

export const config = { matcher: ["/dashboard/:path*", "/claim"] };
