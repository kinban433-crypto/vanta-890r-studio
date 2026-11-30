import { NextResponse, type NextRequest } from "next/server";

const LOCALE_COOKIE = "vanta:locale";
const PREFIXED = new Set(["fr", "ar"]);

/**
 * A visitor who picked French or Arabic is sent to that language's own URL, so
 * the tab title and link previews are in their language rather than in English.
 * Crawlers (no cookie) still get the English `/` page, which declares every
 * language through hreflang alternates.
 */
export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname !== "/") return NextResponse.next();

  const preferred = request.cookies.get(LOCALE_COOKIE)?.value;
  if (!preferred || !PREFIXED.has(preferred)) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${preferred}`;
  return NextResponse.redirect(url);
}

export const config = { matcher: "/" };
