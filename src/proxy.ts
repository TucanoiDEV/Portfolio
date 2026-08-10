import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LANG, LANGS } from "@/lib/i18n";

/**
 * Puts every request on the `[lang]` segment.
 *
 * Portuguese is the default and keeps the bare URLs, so `/works/games` is
 * *rewritten* (not redirected) onto `/pt/works/games`: the reader's address bar
 * never grows a prefix, and the page served is the same statically generated
 * `/pt/...` route. English and Japanese already carry their prefix and pass
 * through untouched.
 *
 * `/pt/...` typed by hand redirects down to the bare path, so each page has
 * exactly one canonical URL per language instead of two for Portuguese.
 */

const PREFIXED = LANGS.filter((lang) => lang !== DEFAULT_LANG);

function isUnder(pathname: string, lang: string) {
  return pathname === `/${lang}` || pathname.startsWith(`/${lang}/`);
}

/**
 * The language, forwarded on the request itself. A `not-found.tsx` is rendered
 * for a URL that matched no route, so it is handed no `[lang]` param to read —
 * this header is how it still knows which language to apologise in.
 */
export const LANG_HEADER = "x-site-lang";

function withLang(request: NextRequest, lang: string) {
  const headers = new Headers(request.headers);
  headers.set(LANG_HEADER, lang);
  return { request: { headers } };
}

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (isUnder(pathname, DEFAULT_LANG)) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(DEFAULT_LANG.length + 1) || "/";
    return NextResponse.redirect(url);
  }

  const prefixed = PREFIXED.find((lang) => isUnder(pathname, lang));
  if (prefixed) {
    return NextResponse.next(withLang(request, prefixed));
  }

  const url = request.nextUrl.clone();
  url.pathname = `/${DEFAULT_LANG}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url, withLang(request, DEFAULT_LANG));
}

export const config = {
  // Everything except Next's own assets, the metadata routes and any request
  // for a file (the Unity builds under /builds and the art under /art both hit
  // this rule, and neither has a language).
  matcher: [
    "/((?!_next/|api/|robots\\.txt|sitemap\\.xml|favicon\\.ico|.*\\.).*)",
  ],
};
