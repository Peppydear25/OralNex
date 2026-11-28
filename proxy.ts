import { NextResponse, type NextRequest } from "next/server";
import { updateSupabaseSession } from "./lib/supabase/proxy";
import { contentSecurityPolicy } from "./lib/security/content-security-policy";

export async function proxy(request: NextRequest) {
  const target = new URL(request.nextUrl.toString());
  let shouldRedirect = false;
  const canonicalOrigin = process.env.SITE_URL;
  if (canonicalOrigin) {
    const canonical = new URL(canonicalOrigin);
    const storefrontHosts = ["oralnex.com", "www.oralnex.com"];
    const requestHost =
      request.headers.get("host")?.toLowerCase().split(":")[0] ?? request.nextUrl.hostname;
    if (
      storefrontHosts.includes(canonical.hostname) &&
      storefrontHosts.includes(requestHost) &&
      requestHost !== canonical.hostname
    ) {
      target.host = canonical.host;
      target.protocol = canonical.protocol;
      target.port = canonical.port;
      shouldRedirect = true;
    }
  }
  if (request.nextUrl.pathname === "/shop") {
    const category = request.nextUrl.searchParams.get("category")?.trim().toLowerCase();
    if (category && /^[a-z0-9-]+$/.test(category)) {
      target.pathname = `/shop/${category}`;
      target.search = "";
      shouldRedirect = true;
    }
  }
  if (shouldRedirect) return NextResponse.redirect(target, 308);
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const policy = contentSecurityPolicy(nonce);
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("x-oralnex-pathname", request.nextUrl.pathname);
  requestHeaders.set("Content-Security-Policy", policy);
  const response = await updateSupabaseSession(request, requestHeaders);
  response.headers.set("Content-Security-Policy", policy);
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};
