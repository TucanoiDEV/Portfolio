"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import { CATEGORIES, categoryCount, type CategoryId } from "@/lib/content";
import { dict } from "@/lib/dictionary";
import { localeHref, tr, type Lang } from "@/lib/i18n";

type HeroPanelsProps = {
  lang: Lang;
  /**
   * Body each blade unfolds into, keyed by category. Rendered on the server
   * (see <CategoryPreview>) so the cards keep their live GitHub data.
   * A blade with no entry here stays a plain link to its own page.
   */
  panels?: Partial<Record<CategoryId, ReactNode>>;
};

/**
 * The four diagonal blades.
 *
 * Hover/dim behaviour lives in CSS (`.hero-rail:has(...)` in globals.css) so
 * engaging a panel never waits on a React render — the FromSoftware rail feels
 * immediate precisely because nothing is scheduled.
 *
 * Clicking opens the blade in place: the panel takes the rail, its shear
 * straightens and the section's projects unfold inside it, instead of
 * navigating away. Only the open/closed flag is state; the motion is still
 * CSS. Every trigger remains a real link to `/works/<id>`, so ctrl/cmd-click,
 * crawlers and a JS-less visitor all still get the standalone page.
 */
export function HeroPanels({ lang, panels }: HeroPanelsProps) {
  const t = dict(lang);
  const [open, setOpen] = useState<CategoryId | null>(null);
  const panelRefs = useRef<Partial<Record<CategoryId, HTMLDivElement | null>>>(
    {},
  );
  const triggerRefs = useRef<
    Partial<Record<CategoryId, HTMLAnchorElement | null>>
  >({});

  const close = useCallback(() => {
    setOpen((current) => {
      // Send focus back to the blade that was opened, or it lands on <body>
      // and the next Tab restarts from the top of the page.
      if (current) triggerRefs.current[current]?.focus();
      return null;
    });
  }, []);

  /* The hero's floating title and scroll cue are siblings of the rail on a
     higher layer, and the outer blades leave slivers of them uncovered. They
     are told to step aside through a body flag rather than a prop, because
     they live in the server-rendered page around this component. */
  useEffect(() => {
    if (open) document.body.dataset.heroOpen = open;
    else delete document.body.dataset.heroOpen;
    return () => {
      delete document.body.dataset.heroOpen;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  /* An open blade is a screen, but not a route — the URL is still "/". The
     header's home link therefore has nothing to navigate to and would leave
     the blade standing, so it asks for the fold through this event instead
     (dispatched in <SiteHeader>). Focus is deliberately left where the click
     put it: the reader is on their way to the header, not back to the blade. */
  useEffect(() => {
    const onRequestClose = () => setOpen(null);
    window.addEventListener("hero:close", onRequestClose);
    return () => window.removeEventListener("hero:close", onRequestClose);
  }, []);

  /* Stacked on phones, the blade that opens can sit well below the fold — and
     it just grew by a screenful. Bring its top edge up under the header. */
  useEffect(() => {
    if (!open) return;
    const node = panelRefs.current[open];
    if (!node) return;
    const headerH =
      parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue(
          "--header-h",
        ),
      ) || 84;
    const top = window.scrollY + node.getBoundingClientRect().top - headerH;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  }, [open]);

  return (
    <div className="hero-rail" data-open={open ?? undefined}>
      {CATEGORIES.map((category, index) => {
        const content = panels?.[category.id];
        const isOpen = open === category.id;

        return (
          <div
            key={category.id}
            ref={(node) => {
              panelRefs.current[category.id] = node;
            }}
            className="hero-panel group"
            data-state={isOpen ? "open" : "closed"}
            style={{
              ["--i" as string]: index,
              ["--section-accent" as string]: category.accent,
            }}
          >
            <div className="hero-panel__inner">
              <div
                className="hero-panel__art"
                style={{ backgroundImage: `url(${category.art})` }}
              />
              <div className="hero-panel__scrim" />
            </div>

            <span className="hero-panel__blade" aria-hidden="true" />
            <span className="hero-panel__edge" aria-hidden="true" />

            <Link
              href={localeHref(lang, `/works/${category.id}`)}
              ref={(node) => {
                triggerRefs.current[category.id] = node;
              }}
              className="hero-panel__trigger"
              aria-label={`${category.label} — ${tr(category.tagline, lang)}`}
              aria-expanded={content ? isOpen : undefined}
              tabIndex={isOpen ? -1 : undefined}
              onClick={(event: MouseEvent<HTMLAnchorElement>) => {
                // A modified click is a request for a new tab or window; let
                // the link be a link.
                if (
                  !content ||
                  event.metaKey ||
                  event.ctrlKey ||
                  event.shiftKey ||
                  event.altKey ||
                  event.button !== 0
                ) {
                  return;
                }
                event.preventDefault();
                setOpen(category.id);
              }}
            >
              <div className="hero-panel__content px-6 pb-10 md:px-8">
                {/* Vertical Japanese label, pinned along the panel's upper edge. */}
                <span
                  className="absolute top-[16%] left-6 hidden text-[11px] tracking-[0.3em] text-bone/45 transition-colors duration-500 group-hover:text-bone/80 md:left-8 md:block"
                  style={{ writingMode: "vertical-rl" }}
                  aria-hidden="true"
                >
                  {category.labelJp}
                </span>

                <div className="mt-auto">
                  <div className="flex items-center gap-3">
                    <span
                      className="display text-[13px] tracking-[0.3em]"
                      style={{ color: category.accent }}
                    >
                      {category.index}
                    </span>
                    <span
                      className="h-px flex-1 origin-left scale-x-40 transition-transform duration-700 group-hover:scale-x-100"
                      style={{ background: category.accent, opacity: 0.6 }}
                    />
                  </div>

                  <h2 className="display mt-3 text-[clamp(1.9rem,3.2vw,3.1rem)] leading-[0.95] text-parchment">
                    {category.label}
                  </h2>

                  <p className="mt-2 text-[12px] tracking-[0.14em] text-bone/70 uppercase">
                    {tr(category.tagline, lang)}
                  </p>

                  {/* Extra copy only fits once the blade has opened. */}
                  <div className="max-h-0 overflow-hidden opacity-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:max-h-40 group-hover:opacity-100 group-focus-within:max-h-40 group-focus-within:opacity-100">
                    <p className="mt-4 max-w-xs text-sm leading-relaxed text-bone/80">
                      {tr(category.description, lang)}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-3">
                    <span className="font-mono text-[11px] text-ash">
                      {String(categoryCount(category.id)).padStart(2, "0")}{" "}
                      {t.common.projectsLower}
                    </span>
                    <span
                      className="flex items-center gap-2 text-[11px] tracking-[0.24em] text-parchment opacity-0 transition-all duration-500 group-hover:translate-x-1 group-hover:opacity-100 group-focus-within:opacity-100"
                      style={{ color: category.accent }}
                    >
                      {t.hero.open}
                      <svg
                        viewBox="0 0 24 12"
                        className="h-2 w-6"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        aria-hidden="true"
                      >
                        <path d="M0 6h22M17 1l5 5-5 5" />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
            </Link>

            {content && (
              <div className="hero-panel__open" inert={!isOpen}>
                <div className="hero-panel__open-bar">
                  <button
                    type="button"
                    onClick={close}
                    className="hero-panel__close display"
                  >
                    <svg
                      viewBox="0 0 24 12"
                      className="h-2 w-6 rotate-180"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      aria-hidden="true"
                    >
                      <path d="M0 6h22M17 1l5 5-5 5" />
                    </svg>
                    {t.hero.close}
                  </button>

                  <Link
                    href={localeHref(lang, `/works/${category.id}`)}
                    className="hero-panel__close display"
                    style={{ color: category.accent }}
                  >
                    {t.hero.fullPage}
                  </Link>
                </div>

                <div className="hero-panel__open-body">{content}</div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
