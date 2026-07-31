"use client";

import Link from "next/link";
import { CATEGORIES, categoryCount } from "@/lib/content";

/**
 * The four diagonal blades.
 *
 * Hover/dim/expand behaviour lives in CSS (`.hero-rail:has(...)` in
 * globals.css) so engaging a panel never waits on a React render — the
 * FromSoftware rail feels immediate precisely because nothing is scheduled.
 */
export function HeroPanels() {
  return (
    <div className="hero-rail">
      {CATEGORIES.map((category, index) => (
        <Link
          key={category.id}
          href={`/works/${category.id}`}
          className="hero-panel group"
          style={{
            ["--i" as string]: index,
            ["--section-accent" as string]: category.accent,
          }}
          aria-label={`${category.label} — ${category.tagline}`}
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
                {category.tagline}
              </p>

              {/* Extra copy only fits once the blade has opened. */}
              <div className="max-h-0 overflow-hidden opacity-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:max-h-40 group-hover:opacity-100 group-focus-within:max-h-40 group-focus-within:opacity-100">
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-bone/80">
                  {category.description}
                </p>
              </div>

              <div className="mt-5 flex items-center gap-3">
                <span className="font-mono text-[11px] text-ash">
                  {String(categoryCount(category.id)).padStart(2, "0")} projetos
                </span>
                <span
                  className="flex items-center gap-2 text-[11px] tracking-[0.24em] text-parchment opacity-0 transition-all duration-500 group-hover:translate-x-1 group-hover:opacity-100 group-focus-within:opacity-100"
                  style={{ color: category.accent }}
                >
                  ENTRAR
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
      ))}
    </div>
  );
}
