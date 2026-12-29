import { NextResponse, type NextRequest } from "next/server";
import { AUTH_SESSION_COOKIE } from "@/core/features/auth/services/authSession";

/**
 * Redirects unauthenticated requests for protected routes to the login
 * page. The cookie is only a presence check; real authorization stays
 * with the backend (or the mock adapter for now).
 */
export default function proxy(request: NextRequest) {
  const hasSession = request.cookies.get(AUTH_SESSION_COOKIE)?.value === "1";
  if (hasSession) return NextResponse.next();

  const { pathname, search } = request.nextUrl;
  const loginUrl = request.nextUrl.clone();
  loginUrl.pathname = "/login";
  loginUrl.search = "";
  loginUrl.searchParams.set("next", `${pathname}${search}`);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/dashboard", "/dashboard/:path*"],
};
