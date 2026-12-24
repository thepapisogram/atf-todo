import { NextResponse, type NextRequest } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

// A fast, optimistic check on the session cookie. Every page and server action
// still checks the session on the server before reading or changing data.
export function proxy(request: NextRequest) {
  const hasSession = Boolean(getSessionCookie(request));
  if (request.nextUrl.pathname === "/") {
    return NextResponse.redirect(new URL(hasSession ? "/lists" : "/login", request.url));
  }
  if (!hasSession) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/lists/:path*"],
};
