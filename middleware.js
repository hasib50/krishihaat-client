import { NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

// Quick check only. The role check happens in the dashboard layout.
export function middleware(request) {
  if (!getSessionCookie(request)) {
    const url = new URL("/login", request.url);
    url.searchParams.set("next", request.nextUrl.pathname);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}
export const config = { matcher: ["/dashboard/:path*"] };
