import Link from "next/link";
import {
  CATEGORY_MAP,
  STATUS_LABEL,
  tagLabel,
  type CategoryId,
  type Project,
} from "@/lib/content";
import { dict } from "@/lib/dictionary";
import { localeHref, tr, type Lang } from "@/lib/i18n";
import { type RepoMeta } from "@/lib/github";

/**
 * Cover art for a project. Drop a real screenshot at `cover` and it wins;
 * otherwise the section's key art stands in. GitHub's social card is
 * deliberately not used here — it is a bright, text-heavy image that fights
 * the page instead of sitting behind it. It still serves as the OpenGraph
 * preview, where a legible card is exactly what you want.
 */
export function coverFor(project: Project, fallbackCategory?: CategoryId) {
  if (project.cover) return project.cover;
  const category = fallbackCategory ?? project.categories[0];
  return CATEGORY_MAP[category].art;
}

function hashOf(slug: string) {
  let hash = 0;
  for (let i = 0; i < slug.length; i += 1) {
    hash = (hash * 31 + slug.charCodeAt(i)) >>> 0;
  }
  return hash;
}

/** Stable per-project crop, kept near the middle where the subject sits. */
export function coverPosition(slug: string) {
  return `center ${28 + (hashOf(slug) % 40)}%`;
}

/**
 * Projects in the same section share one piece of key art, which reads as a
 * bug when three cards sit side by side looking identical. A stable per-slug
 * crop plus a small hue and exposure shift makes each card its own frame
 * without leaving the section's palette. Set a project's `cover` to a real
 * screenshot and none of this applies.
 */
export function coverVariant(slug: string) {
  const hash = hashOf(slug);
  const hue = (hash % 25) - 12;
  // Spread stays upward of 1: the variation should separate the cards, not
  // darken them — the covers already sit under a gradient and the vignette.
  const brightness = 0.96 + ((hash >> 5) % 24) / 100;
  return `hue-rotate(${hue}deg) brightness(${brightness.toFixed(2)})`;
}

type ProjectCardProps = {
  project: Project;
  lang: Lang;
  meta?: RepoMeta | null;
  category?: CategoryId;
  playable?: boolean;
  /**
   * Widens the cover to a banner crop. Column span is not set here — the card
   * is wrapped by <Reveal>, so the wrapper is the grid item and any span put on
   * the card itself would do nothing.
   */
  large?: boolean;
};

export function ProjectCard({
  project,
  lang,
  meta,
  category,
  playable = false,
  large = false,
}: ProjectCardProps) {
  const accentCategory = category ?? project.categories[0];
  const accent = CATEGORY_MAP[accentCategory].accent;
  const cover = coverFor(project, accentCategory);
  const t = dict(lang);

  return (
    <Link
      href={localeHref(lang, `/projeto/${project.slug}`)}
      className="card group flex h-full flex-col overflow-hidden"
      style={{ ["--section-accent" as string]: accent }}
    >
      <div
        className={`relative overflow-hidden bg-ink ${
          large ? "aspect-[16/9] sm:aspect-[21/8]" : "aspect-[16/9]"
        }`}
      >
        {/* Tint sits on a wrapper so the hover transitions on the image itself
            stay in CSS — an inline filter or transform would outrank them. */}
        <div
          className="absolute inset-0"
          style={
            project.cover
              ? undefined
              : { filter: coverVariant(project.slug) }
          }
        >
          <img
            src={cover}
            alt=""
            loading="lazy"
            decoding="async"
            style={
              project.cover
                ? undefined
                : { objectPosition: coverPosition(project.slug) }
            }
            className="h-full w-full object-cover grayscale-[0.035] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.1] group-hover:grayscale-0"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/4 to-transparent" />

        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          {/* These badges carried `backdrop-blur-sm`. Three of them per card,
              times a grid of cards, is a blur pass per badge over the cover art
              underneath — paid again on every scroll frame. Opaquer plates read
              the same against art this dark. */}
          <span
            className="border px-2 py-1 font-mono text-[10px] tracking-wider"
            style={{
              borderColor: `${accent}66`,
              color: accent,
              background: "rgba(5,5,6,.78)",
            }}
          >
            {tr(STATUS_LABEL[project.status], lang)}
          </span>
          {playable && (
            <span className="border border-parchment/50 bg-void/80 px-2 py-1 font-mono text-[10px] tracking-wider text-parchment">
              {t.card.playable}
            </span>
          )}
          {project.private && (
            <span className="border border-steel bg-void/80 px-2 py-1 font-mono text-[10px] tracking-wider text-ash">
              {t.card.private}
            </span>
          )}
        </div>

        <span
          className="absolute right-3 bottom-3 display text-[11px] tracking-[0.24em] text-parchment opacity-0 transition-all duration-500 group-hover:opacity-100"
        >
          {t.card.view}
        </span>
      </div>

      <div className="relative flex flex-1 flex-col p-5 md:p-6">
        <span className="card__corner top-0 left-0 border-t border-l" />
        <span className="card__corner top-0 right-0 border-t border-r" />

        <div className="flex items-baseline gap-3">
          <h3 className="display text-xl leading-tight text-parchment transition-colors duration-300 md:text-2xl">
            {project.title}
          </h3>
          <span className="ml-auto font-mono text-[11px] text-ash">
            {project.year}
          </span>
        </div>

        <p className="mt-1 text-[11px] tracking-[0.18em] text-ash uppercase">
          {project.engine}
        </p>

        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-bone/85">
          {tr(project.summary, lang)}
        </p>

        <div className="mt-auto pt-5">
          <div className="flex flex-wrap gap-2">
            {project.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="border border-iron px-2 py-0.5 font-mono text-[10px] text-ash transition-colors duration-300 group-hover:border-steel"
              >
                {tagLabel(tag, lang)}
              </span>
            ))}
          </div>

          {meta && (
            <div className="mt-4 flex items-center gap-4 border-t border-iron pt-3 font-mono text-[11px] text-ash">
              {meta.language && (
                <span className="flex items-center gap-1.5">
                  <span
                    className="inline-block h-2 w-2 rounded-full"
                    style={{ background: accent }}
                  />
                  {meta.language}
                </span>
              )}
              {meta.stars > 0 && <span>★ {meta.stars}</span>}
              {meta.forks > 0 && <span>⑂ {meta.forks}</span>}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
