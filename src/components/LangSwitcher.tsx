"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LANGS,
  LANG_META,
  localeHref,
  splitLocale,
  type Lang,
} from "@/lib/i18n";

type LangSwitcherProps = {
  /** The language the page was rendered in. */
  lang: Lang;
  /** Accessible name for the group, already translated. */
  label: string;
  className?: string;
};

/**
 * PT · EN · 日本語, as a row of hairline-separated links.
 *
 * Each one is a real href to the same page in another language — the reader
 * keeps their place, the choice is bookmarkable, and it works before any
 * JavaScript has run. The current path comes from the browser, so `/works/games`
 * and `/ja/works/games` both resolve back to the same `/works/games` to
 * re-prefix.
 */
export function LangSwitcher({ lang, label, className = "" }: LangSwitcherProps) {
  const pathname = usePathname();
  const { path } = splitLocale(pathname ?? "/");

  return (
    <div
      className={`flex items-center gap-2 ${className}`}
      role="group"
      aria-label={label}
    >
      {LANGS.map((option, index) => {
        const current = option === lang;
        return (
          <span key={option} className="flex items-center gap-2">
            {index > 0 && (
              <span className="h-3 w-px bg-iron" aria-hidden="true" />
            )}
            <Link
              href={localeHref(option, path)}
              hrefLang={LANG_META[option].htmlLang}
              lang={LANG_META[option].htmlLang}
              aria-current={current ? "true" : undefined}
              aria-label={LANG_META[option].name}
              className={`font-mono text-[11px] tracking-[0.16em] transition-colors duration-300 ${
                current
                  ? "text-parchment"
                  : "text-ash hover:text-parchment"
              }`}
            >
              {LANG_META[option].label}
            </Link>
          </span>
        );
      })}
    </div>
  );
}
