import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/Reveal";
import { GithubMark } from "@/components/SiteHeader";
import { ProjectCard, coverFor, coverPosition } from "@/components/ProjectCard";
import { UnityIframe, UnityPlayer } from "@/components/UnityPlayer";
import {
  CATEGORY_MAP,
  PROJECTS,
  PROJECT_MAP,
  STATUS_LABEL,
  tagLabel,
} from "@/lib/content";
import { dict, type Dict } from "@/lib/dictionary";
import {
  alternatesFor,
  isLang,
  localeHref,
  tr,
  type Lang,
} from "@/lib/i18n";
import {
  assetLabel,
  formatBytes,
  formatDate,
  getLanguages,
  getReadmeHtml,
  getReleases,
  getRepo,
  socialCard,
  type Release,
  type RepoMeta,
} from "@/lib/github";
import { getUnityBuild, listAvailableBuilds } from "@/lib/builds";

export const revalidate = 3600;

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://tucanoi.vercel.app";

type PageProps = { params: Promise<{ lang: string; slug: string }> };

/** The `lang` half comes from the layout above; this only fans out slugs. */
export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang: rawLang, slug } = await params;
  const lang: Lang = isLang(rawLang) ? rawLang : "pt";
  const project = PROJECT_MAP[slug];
  if (!project) return { title: dict(lang).common.notFound };
  // The GitHub social card is a proper 1200x630 PNG, which is exactly what a
  // link preview needs — even though it is too busy to use as page art.
  const preview =
    project.cover ??
    (project.repo && !project.private ? socialCard(project.repo) : null);

  const summary = tr(project.summary, lang);
  return {
    title: project.title,
    description: summary,
    alternates: alternatesFor(lang, `/projeto/${project.slug}`, SITE_URL),
    openGraph: {
      title: project.title,
      description: summary,
      ...(preview ? { images: [{ url: preview }] } : {}),
    },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { lang: rawLang, slug } = await params;
  if (!isLang(rawLang)) notFound();
  const lang: Lang = rawLang;
  const t = dict(lang);

  const project = PROJECT_MAP[slug];
  if (!project) notFound();

  const category = CATEGORY_MAP[project.categories[0]];
  const accent = category.accent;
  const canQueryApi = !!project.repo && !project.private;

  const [meta, releases, readme, languages] = await Promise.all([
    canQueryApi ? getRepo(project.repo!) : null,
    canQueryApi ? getReleases(project.repo!) : [],
    canQueryApi ? getReadmeHtml(project.repo!) : null,
    canQueryApi ? getLanguages(project.repo!) : [],
  ]);

  const embed = getUnityBuild(project.webgl);
  const builds = listAvailableBuilds();

  const downloads = releases
    .flatMap((release) =>
      release.assets
        .filter((asset) => asset.kind !== "source")
        .map((asset) => ({ asset, release })),
    )
    .slice(0, 8);

  const related = PROJECTS.filter(
    (candidate) =>
      candidate.slug !== project.slug &&
      candidate.categories.some((id) => project.categories.includes(id)),
  ).slice(0, 3);

  return (
    <div style={{ ["--section-accent" as string]: accent }}>
      {/* ----------------------------------------------------------- HERO */}
      <section className="relative flex min-h-[68svh] items-end overflow-hidden border-b border-iron">
        <div
          className="absolute inset-0 scale-105 opacity-100"
          style={{
            backgroundImage: `url(${coverFor(project)})`,
            backgroundSize: "cover",
            backgroundPosition: coverPosition(project.slug),
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-void via-void/20 to-void/8" />

        <div className="relative mx-auto w-full max-w-[1600px] px-5 pt-32 pb-14 md:px-10 md:pt-40 md:pb-20">
          <nav className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-ash">
            <Link
              href={localeHref(lang, "/")}
              className="transition-colors hover:text-parchment"
            >
              {t.common.homeUpper}
            </Link>
            <span>/</span>
            <Link
              href={localeHref(lang, `/works/${category.id}`)}
              className="transition-colors hover:text-parchment"
            >
              {category.label.toUpperCase()}
            </Link>
            <span>/</span>
            <span className="text-bone">{project.title.toUpperCase()}</span>
          </nav>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span
              className="border px-2.5 py-1 font-mono text-[10px] tracking-wider"
              style={{ borderColor: `${accent}66`, color: accent }}
            >
              {tr(STATUS_LABEL[project.status], lang)}
            </span>
            {project.categories.map((id) => (
              <Link
                key={id}
                href={localeHref(lang, `/works/${id}`)}
                className="border border-iron px-2.5 py-1 font-mono text-[10px] tracking-wider text-ash transition-colors hover:border-steel hover:text-parchment"
              >
                {CATEGORY_MAP[id].label.toUpperCase()}
              </Link>
            ))}
          </div>

          <h1 className="display anim-fade-up mt-6 text-[clamp(2.6rem,8vw,6.5rem)] leading-[0.88] text-parchment">
            {project.title}
          </h1>

          <p
            className="anim-fade-up mt-6 max-w-2xl text-base leading-relaxed text-bone md:text-lg"
            style={{ animationDelay: "0.15s" }}
          >
            {tr(project.summary, lang)}
          </p>

          <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4">
            <Field label={t.project.fieldYear} value={project.year} />
            <Field label={t.project.fieldEngine} value={project.engine} />
            <Field label={t.project.fieldRole} value={tr(project.role, lang)} />
            <Field
              label={t.project.fieldUpdated}
              value={meta ? formatDate(meta.pushedAt, lang) : "—"}
            />
          </dl>

          <div className="mt-10 flex flex-wrap gap-4">
            {meta && (
              <a
                href={meta.htmlUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--solid"
              >
                <GithubMark className="h-4 w-4" />
                {t.project.viewRepo}
              </a>
            )}
            {meta?.homepage && (
              <a
                href={meta.homepage}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
              >
                {t.project.projectSite}
              </a>
            )}
            {project.links?.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
              >
                {tr(link.label, lang)} ↗
              </a>
            ))}
            {downloads.length > 0 && (
              <a href="#downloads" className="btn">
                {t.project.jumpToDownloads}
              </a>
            )}
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------- PLAY */}
      {embed && (
        <section className="border-b border-iron bg-ink">
          <div className="mx-auto max-w-[1400px] px-5 py-16 md:px-10 md:py-20">
            <Reveal>
              <p className="eyebrow">{t.project.demoEyebrow}</p>
              <h2 className="display mt-4 mb-8 text-3xl text-parchment md:text-4xl">
                {t.project.demoTitle}
              </h2>
            </Reveal>
            <Reveal delay={100}>
              {embed.mode === "unity" ? (
                <UnityPlayer
                  build={embed.build}
                  accent={accent}
                  title={project.title}
                  lang={lang}
                />
              ) : (
                <UnityIframe src={embed.src} title={project.title} />
              )}
            </Reveal>
          </div>
        </section>
      )}

      {/* ------------------------------------------------------ MAIN + ASIDE */}
      <section className="bg-void">
        <div className="mx-auto max-w-[1600px] px-5 py-16 md:px-10 md:py-24">
          <div className="grid gap-14 lg:grid-cols-[1.6fr_0.9fr] lg:gap-20">
            <div className="min-w-0">
              {downloads.length > 0 && (
                <div id="downloads" className="mb-16 scroll-mt-28">
                  <Reveal>
                    <p className="eyebrow">{t.project.downloadsEyebrow}</p>
                    <h2 className="display mt-4 text-3xl text-parchment md:text-4xl">
                      {t.project.downloadsTitle}
                    </h2>
                    <p className="mt-3 text-sm text-ash">
                      {t.project.downloadsNote}
                    </p>
                  </Reveal>

                  <ul className="mt-8 divide-y divide-iron border border-iron">
                    {downloads.map(({ asset, release }) => (
                      <li key={asset.url}>
                        <a
                          href={asset.url}
                          className="group flex flex-wrap items-center gap-4 p-4 transition-colors duration-300 hover:bg-carbon md:p-5"
                        >
                          <span
                            className="border px-2.5 py-1 font-mono text-[10px] tracking-wider"
                            style={{ borderColor: `${accent}66`, color: accent }}
                          >
                            {assetLabel(asset.kind, lang)}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm text-parchment">
                              {asset.name}
                            </span>
                            <span className="mt-0.5 block font-mono text-[11px] text-ash">
                              {release.tag} · {formatBytes(asset.size)} ·{" "}
                              {asset.downloadCount} {t.project.downloadsSuffix}
                            </span>
                          </span>
                          <span
                            className="display text-[12px] tracking-[0.2em] transition-transform duration-300 group-hover:translate-x-1"
                            style={{ color: accent }}
                          >
                            {t.project.downloadAction}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {readme ? (
                <Reveal>
                  <p className="eyebrow">{t.project.docsEyebrow}</p>
                  <h2 className="display mt-4 mb-8 text-3xl text-parchment md:text-4xl">
                    {t.project.docsTitle}
                  </h2>
                  {/* The README itself is whatever language its author wrote it
                      in — GitHub serves one file per repository, so it is not
                      translated with the page around it. */}
                  <div
                    className="prose-fs max-w-none"
                    dangerouslySetInnerHTML={{ __html: readme }}
                  />
                </Reveal>
              ) : (
                <Reveal>
                  <div className="border border-iron bg-ink p-8">
                    <p className="eyebrow">{t.project.docsEyebrow}</p>
                    <p className="mt-4 text-sm leading-relaxed text-bone">
                      {project.private
                        ? t.project.docsPrivate
                        : t.project.docsMissing}
                    </p>
                  </div>
                </Reveal>
              )}
            </div>

            <aside className="space-y-10">
              <Reveal>
                <h2 className="eyebrow">{t.project.techEyebrow}</h2>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-iron px-3 py-1.5 font-mono text-[11px] text-bone"
                    >
                      {tagLabel(tag, lang)}
                    </span>
                  ))}
                </div>
              </Reveal>

              {languages.length > 0 && (
                <Reveal delay={80}>
                  <h2 className="eyebrow">{t.project.compositionEyebrow}</h2>
                  <div className="mt-5 flex h-1.5 overflow-hidden bg-iron">
                    {languages.map((language, index) => (
                      <span
                        key={language.name}
                        style={{
                          width: `${language.pct}%`,
                          background: accent,
                          opacity: 1 - index * 0.16,
                        }}
                      />
                    ))}
                  </div>
                  <ul className="mt-4 space-y-2">
                    {languages.map((language, index) => (
                      <li
                        key={language.name}
                        className="flex items-center justify-between font-mono text-[11px] text-ash"
                      >
                        <span className="flex items-center gap-2">
                          <span
                            className="inline-block h-2 w-2"
                            style={{
                              background: accent,
                              opacity: 1 - index * 0.16,
                            }}
                          />
                          {language.name}
                        </span>
                        <span>{language.pct.toFixed(1)}%</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              )}

              {meta && (
                <RepoStats
                  meta={meta}
                  releases={releases}
                  lang={lang}
                  t={t}
                />
              )}
            </aside>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- RELATED */}
      {related.length > 0 && (
        <section className="border-t border-iron bg-ink">
          <div className="mx-auto max-w-[1600px] px-5 py-16 md:px-10 md:py-24">
            <Reveal>
              <p className="eyebrow">{t.project.relatedEyebrow}</p>
              <h2 className="display mt-4 text-3xl text-parchment md:text-4xl">
                {t.project.relatedTitle}
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {related.map((item, index) => (
                <Reveal key={item.slug} delay={index * 90}>
                  <ProjectCard
                    project={item}
                    lang={lang}
                    playable={!!item.webgl && builds.has(item.webgl)}
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-mono text-[10px] tracking-[0.2em] text-ash uppercase">
        {label}
      </dt>
      <dd className="mt-2 text-sm text-parchment">{value}</dd>
    </div>
  );
}

function RepoStats({
  meta,
  releases,
  lang,
  t,
}: {
  meta: RepoMeta;
  releases: Release[];
  lang: Lang;
  t: Dict;
}) {
  const rows: [string, string][] = [
    [t.project.repoStars, String(meta.stars)],
    [t.project.repoForks, String(meta.forks)],
    [t.project.repoCreated, formatDate(meta.createdAt, lang)],
    [t.project.repoPushed, formatDate(meta.pushedAt, lang)],
    [t.project.repoSize, formatBytes(meta.size * 1024)],
    [t.project.repoLicense, meta.license ?? "—"],
    [t.project.repoReleases, String(releases.length)],
  ];

  return (
    <Reveal delay={160}>
      <h2 className="eyebrow">{t.project.repoEyebrow}</h2>
      <dl className="mt-5 divide-y divide-iron border-t border-b border-iron">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between py-2.5">
            <dt className="font-mono text-[11px] text-ash">{label}</dt>
            <dd className="font-mono text-[11px] text-bone">{value}</dd>
          </div>
        ))}
      </dl>
      {meta.topics.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-2">
          {meta.topics.map((topic) => (
            <span
              key={topic}
              className="border border-iron px-2 py-1 font-mono text-[10px] text-ash"
            >
              {topic}
            </span>
          ))}
        </div>
      )}
    </Reveal>
  );
}
