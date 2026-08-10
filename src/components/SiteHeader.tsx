"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LangSwitcher } from "@/components/LangSwitcher";
import { CATEGORIES, GITHUB_USER, PROFILE } from "@/lib/content";
import { dict } from "@/lib/dictionary";
import { localeHref, tr, type Lang } from "@/lib/i18n";

export function SiteHeader({ lang }: { lang: Lang }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const t = dict(lang);
  const home = localeHref(lang, "/");

  // The overlay is bound to the route it was opened on. The header never
  // unmounts between navigations, so deriving "open" this way closes the menu
  // on any route change — including browser back — with no effect involved.
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const menuOpen = openedAt === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isHome = pathname === home;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          // No backdrop blur: it re-filtered a full-width strip of the page on
          // every scroll frame, and behind 92% opaque near-black there was
          // nothing left to see through it anyway.
          scrolled || !isHome
            ? "border-b border-iron/80 bg-void/92"
            : "border-b border-transparent bg-gradient-to-b from-black/70 to-transparent"
        }`}
        style={{ height: "var(--header-h)" }}
      >
        <div className="mx-auto flex h-full max-w-[1600px] items-center justify-between px-5 md:px-10">
          <Link
            href={home}
            className="group flex items-center gap-3"
            aria-label={t.common.home}
            onClick={(event) => {
              // A modified click is a request for a new tab; let it be a link.
              if (
                !isHome ||
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey ||
                event.altKey ||
                event.button !== 0
              ) {
                return;
              }
              // Already at home: there is no route change to make, so a plain
              // click reads as dead — an open hero blade or the mobile menu
              // just stays put. Take it as "back to the top of the site" and
              // undo both. `hero:close` is answered by <HeroPanels>.
              event.preventDefault();
              window.dispatchEvent(new Event("hero:close"));
              setOpenedAt(null);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <span className="block h-6 w-[3px] bg-parchment transition-all duration-500 group-hover:h-8" />
            <span className="display text-[15px] leading-none font-bold tracking-[0.16em] md:text-[19px]">
              {tr(PROFILE.displayName, lang)}
            </span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {CATEGORIES.map((category) => {
              const href = localeHref(lang, `/works/${category.id}`);
              const active = pathname === href;
              return (
                <Link
                  key={category.id}
                  href={href}
                  className="group relative py-2"
                  style={{ ["--section-accent" as string]: category.accent }}
                >
                  <span
                    className={`display text-[13px] tracking-[0.24em] transition-colors duration-300 ${
                      active
                        ? "text-parchment"
                        : "text-bone/70 group-hover:text-parchment"
                    }`}
                  >
                    {category.label}
                  </span>
                  <span
                    className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-400 group-hover:scale-x-100"
                    style={{
                      background: category.accent,
                      transform: active ? "scaleX(1)" : undefined,
                    }}
                  />
                </Link>
              );
            })}

            <Link
              href={localeHref(lang, "/sobre")}
              className="group relative py-2"
              style={{ ["--section-accent" as string]: "#e9e9e4" }}
            >
              <span
                className={`display text-[13px] tracking-[0.24em] transition-colors duration-300 ${
                  pathname === localeHref(lang, "/sobre")
                    ? "text-parchment"
                    : "text-bone/70 group-hover:text-parchment"
                }`}
              >
                {t.common.about}
              </span>
              <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-parchment transition-transform duration-400 group-hover:scale-x-100" />
            </Link>

            <a
              href={`https://github.com/${GITHUB_USER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border border-steel px-4 py-2 text-bone/80 transition-colors duration-300 hover:border-parchment hover:text-parchment"
            >
              <GithubMark className="h-4 w-4" />
              <span className="display text-[12px] tracking-[0.2em]">
                GitHub
              </span>
            </a>

            <LangSwitcher lang={lang} label={t.common.language} />
          </nav>

          {/* On phones the switcher sits beside the burger rather than inside
              the overlay: changing language is a one-tap decision, and burying
              it behind a menu makes a visitor who cannot read the page open a
              menu they cannot read either. */}
          <div className="flex items-center gap-4 lg:hidden">
            <LangSwitcher lang={lang} label={t.common.language} />

            <button
              type="button"
              onClick={() => setOpenedAt(menuOpen ? null : pathname)}
              className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-[6px]"
              aria-label={menuOpen ? t.common.closeMenu : t.common.openMenu}
              aria-expanded={menuOpen}
            >
              <span
                className={`block h-px w-6 bg-parchment transition-all duration-400 ${
                  menuOpen ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-px w-6 bg-parchment transition-all duration-300 ${
                  menuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-px w-6 bg-parchment transition-all duration-400 ${
                  menuOpen ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-40 bg-void/97 transition-all duration-500 lg:hidden ${
          menuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <nav className="flex h-full flex-col justify-center gap-1 px-8">
          {CATEGORIES.map((category, index) => (
            <Link
              key={category.id}
              href={localeHref(lang, `/works/${category.id}`)}
              className="group flex items-baseline gap-4 border-b border-iron py-5"
              style={{
                transitionDelay: `${index * 60}ms`,
                transform: menuOpen ? "none" : "translateY(20px)",
                opacity: menuOpen ? 1 : 0,
                transition: "transform .6s var(--ease-out-expo), opacity .6s",
              }}
            >
              <span
                className="display text-[13px] tracking-[0.2em]"
                style={{ color: category.accent }}
              >
                {category.index}
              </span>
              <span className="display text-4xl tracking-[0.04em] text-parchment">
                {category.label}
              </span>
              <span className="ml-auto text-xs text-ash">
                {category.labelJp}
              </span>
            </Link>
          ))}
          <Link
            href={localeHref(lang, "/sobre")}
            className="flex items-baseline gap-4 border-b border-iron py-5"
            style={{
              transitionDelay: "240ms",
              transform: menuOpen ? "none" : "translateY(20px)",
              opacity: menuOpen ? 1 : 0,
              transition: "transform .6s var(--ease-out-expo), opacity .6s",
            }}
          >
            <span className="display text-[13px] tracking-[0.2em] text-ash">
              05
            </span>
            <span className="display text-4xl tracking-[0.04em] text-parchment">
              {t.common.about}
            </span>
          </Link>
          <a
            href={`https://github.com/${GITHUB_USER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 flex items-center gap-3 text-bone"
          >
            <GithubMark className="h-5 w-5" />
            <span className="display text-sm tracking-[0.2em]">
              github.com/{GITHUB_USER}
            </span>
          </a>
        </nav>
      </div>
    </>
  );
}

export function GithubMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden="true">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.42 7.42 0 0 1 2-.27c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}
