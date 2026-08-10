/**
 * Three languages, one tree of routes.
 *
 * Portuguese is the default and owns the bare URLs (`/works/games`); English
 * and Japanese live under a prefix (`/en/works/games`, `/ja/works/games`).
 * `middleware.ts` rewrites the unprefixed paths onto the `[lang]` segment, so
 * every page is still a real, statically generated route per language — the
 * language is part of the URL, not a cookie, which keeps the pages cacheable,
 * indexable per language, and shareable in the language they were read in.
 *
 * Nothing here reads the browser's Accept-Language. A visitor always lands on
 * the language the link named, and changes it deliberately through the header
 * switcher.
 */

export const LANGS = ["pt", "en", "ja"] as const;

export type Lang = (typeof LANGS)[number];

/** The language that owns the unprefixed URLs. */
export const DEFAULT_LANG: Lang = "pt";

export const LANG_META: Record<
  Lang,
  {
    /** Shown in the switcher. */
    label: string;
    /** Full name, for the switcher's accessible label. */
    name: string;
    /** `<html lang>` and `hreflang`. */
    htmlLang: string;
    /** OpenGraph `locale`. */
    ogLocale: string;
    /** Passed to Intl for dates and numbers. */
    intlLocale: string;
  }
> = {
  pt: {
    label: "PT",
    name: "Português",
    htmlLang: "pt-BR",
    ogLocale: "pt_BR",
    intlLocale: "pt-BR",
  },
  en: {
    label: "EN",
    name: "English",
    htmlLang: "en",
    ogLocale: "en_US",
    intlLocale: "en-US",
  },
  ja: {
    label: "日本語",
    name: "日本語",
    htmlLang: "ja",
    ogLocale: "ja_JP",
    intlLocale: "ja-JP",
  },
};

export function isLang(value: string): value is Lang {
  return (LANGS as readonly string[]).includes(value);
}

/** A value that exists once per language. */
export type Localized<T = string> = Record<Lang, T>;

/** Picks the caller's language out of a localized value. */
export function tr<T>(value: Localized<T>, lang: Lang): T {
  return value[lang];
}

/**
 * Builds an in-site href for a language. `path` is always the canonical
 * Portuguese path ("/", "/works/games"); the prefix is added when needed.
 */
export function localeHref(lang: Lang, path: string): string {
  const clean = path === "/" ? "" : path;
  return lang === DEFAULT_LANG ? clean || "/" : `/${lang}${clean}`;
}

/**
 * Splits a pathname into its language and the path underneath it — the inverse
 * of `localeHref`, used by the switcher to hold the reader's place while
 * changing language.
 *
 * The default language is stripped here too, even though its URLs never carry
 * the prefix in a browser: on the server this runs against the *rewritten*
 * path, where Portuguese pages really are `/pt/...`. Handling both spellings
 * means the server and the client agree on the answer, so the switcher's hrefs
 * survive hydration.
 */
export function splitLocale(pathname: string): { lang: Lang; path: string } {
  for (const lang of LANGS) {
    if (pathname === `/${lang}`) return { lang, path: "/" };
    if (pathname.startsWith(`/${lang}/`)) {
      return { lang, path: pathname.slice(lang.length + 1) };
    }
  }
  return { lang: DEFAULT_LANG, path: pathname || "/" };
}

/**
 * `alternates` for a page's metadata: the canonical URL plus one `hreflang`
 * per language, so a search engine serves the right one to the right reader.
 */
export function alternatesFor(lang: Lang, path: string, siteUrl: string) {
  return {
    canonical: `${siteUrl}${localeHref(lang, path)}`,
    languages: Object.fromEntries(
      LANGS.map((l) => [
        LANG_META[l].htmlLang,
        `${siteUrl}${localeHref(l, path)}`,
      ]),
    ),
  };
}
