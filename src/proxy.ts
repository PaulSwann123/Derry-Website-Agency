import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";

/**
 * Runs before protected routes:
 *  - refreshes the Supabase session cookie
 *  - redirects signed-out visitors away from /portal and /admin
 * Admin ROLE checks happen server-side in the admin layout and in every
 * admin action (requireAdmin), backed by database RLS policies.
 */
export async function proxy(request: NextRequest) {
  const { response, user, configured } = await updateSession(request);
  const path = request.nextUrl.pathname;
  const isProtected = path.startsWith("/portal") || path.startsWith("/admin");

  if (isProtected && (!configured || !user)) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.search = "";
    url.searchParams.set("next", path + request.nextUrl.search);
    return NextResponse.redirect(url);
  }
  return response;
}

export const config = {
  matcher: ["/portal/:path*", "/admin/:path*", "/login", "/signup", "/update-password"],
};
