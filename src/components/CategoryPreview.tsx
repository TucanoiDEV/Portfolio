import { ProjectCard } from "@/components/ProjectCard";
import type { Category, CategoryId, Project } from "@/lib/content";
import { dict } from "@/lib/dictionary";
import { tr, type Lang } from "@/lib/i18n";
import type { RepoMeta } from "@/lib/github";

type CategoryPreviewProps = {
  category: Category;
  lang: Lang;
  projects: Project[];
  /** Aligned with `projects`, index by index. */
  metas: (RepoMeta | null)[];
  /** Aligned with `projects`, index by index. */
  playable: boolean[];
};

/**
 * The body a hero blade unfolds into: the same header and grid the
 * `/works/<id>` page shows, sized to live inside a panel.
 *
 * Rendered on the server and handed to <HeroPanels> as a prop, so the cards
 * keep their live GitHub data without turning the rail into a client-side
 * fetch.
 *
 * Entrances are CSS-only (`.hero-open-item`, keyed off the panel's open state)
 * rather than <Reveal> — this content starts hidden inside a collapsed panel,
 * and an IntersectionObserver would fire while it is still invisible, spending
 * the animation before anyone sees it. Each piece names its own effect through
 * a modifier class and its place in the sequence through `--i`; the shared
 * one-second wait for the blade to finish opening lives in globals.css.
 */
export function CategoryPreview({
  category,
  lang,
  projects,
  metas,
  playable,
}: CategoryPreviewProps) {
  const t = dict(lang);

  return (
    <div className="mx-auto w-full max-w-[1500px]">
      <header>
        <div
          className="hero-open-item hero-open-item--mark flex items-center gap-4"
          style={{ ["--i" as string]: 0 }}
        >
          <span
            className="display text-[13px] tracking-[0.34em]"
            style={{ color: category.accent }}
          >
            {category.index}
          </span>
          <span
            className="block h-px w-14"
            style={{ background: category.accent }}
          />
          <span className="font-mono text-[11px] text-ash">
            {category.labelJp}
          </span>
        </div>

        <h2
          className="hero-open-item hero-open-item--title display mt-4 text-[clamp(2.4rem,6vw,4.6rem)] leading-[0.88] text-parchment"
          style={{ ["--i" as string]: 1 }}
        >
          {category.label}
        </h2>

        <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <p
            className="hero-open-item hero-open-item--text max-w-2xl text-sm leading-relaxed text-bone/85 md:text-base"
            style={{ ["--i" as string]: 2 }}
          >
            {tr(category.description, lang)}
          </p>
          <p
            className="hero-open-item hero-open-item--count font-mono text-[11px] tracking-[0.2em] whitespace-nowrap text-ash"
            style={{ ["--i" as string]: 2.6 }}
          >
            {String(projects.length).padStart(2, "0")} {t.common.projectsUpper}
          </p>
        </div>
      </header>

      {projects.length === 0 ? (
        <div
          className="hero-open-item hero-open-item--text mt-8 border border-iron bg-ink/80 p-8"
          style={{ ["--i" as string]: 3 }}
        >
          <p className="eyebrow">{t.category.curatingEyebrow}</p>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-bone">
            {t.category.curatingBody}
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <div
              key={project.slug}
              className="hero-open-item hero-open-card h-full"
              style={{ ["--i" as string]: index + 3 }}
            >
              <ProjectCard
                project={project}
                lang={lang}
                meta={metas[index]}
                category={category.id as CategoryId}
                playable={playable[index]}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
