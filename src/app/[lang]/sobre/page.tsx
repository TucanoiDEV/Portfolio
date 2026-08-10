import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/Reveal";
import { GithubMark } from "@/components/SiteHeader";
import { CATEGORIES, GITHUB_USER, PROFILE, PROJECTS } from "@/lib/content";
import { dict, fill, type Dict } from "@/lib/dictionary";
import {
  alternatesFor,
  isLang,
  localeHref,
  tr,
  type Lang,
} from "@/lib/i18n";
import { getUser } from "@/lib/github";

export const revalidate = 3600;

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://tucanoi.vercel.app";

type PageProps = { params: Promise<{ lang: string }> };

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang: raw } = await params;
  const lang: Lang = isLang(raw) ? raw : "pt";
  return {
    title: dict(lang).about.eyebrow,
    description: tr(PROFILE.bio, lang),
    alternates: alternatesFor(lang, "/sobre", SITE_URL),
  };
}

/** The tools rail. Group names are translated; the tools keep their own. */
function skills(t: Dict): { group: string; items: string[] }[] {
  return [
    {
      group: t.about.skillGameDev,
      items: ["Unity", "GameMaker", "Game Design", "Shaders", "Level Design"],
    },
    {
      group: t.about.skillLanguages,
      items: ["C#", "C++", "TypeScript", "Python", "GML"],
    },
    {
      group: t.about.skillWeb,
      items: ["React", "Next.js", "FastAPI", "Supabase", "PostgreSQL"],
    },
    {
      group: t.about.skillTools,
      items: ["Git", "Docker", "Blender", "Unreal Modding", "Vercel"],
    },
  ];
}

export default async function AboutPage({ params }: PageProps) {
  const { lang: raw } = await params;
  if (!isLang(raw)) notFound();
  const lang: Lang = raw;
  const t = dict(lang);

  const user = await getUser(GITHUB_USER);

  return (
    <>
      <section className="relative flex min-h-[60svh] items-end overflow-hidden border-b border-iron">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: "url(/art/csharp.svg)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-void via-void/75 to-void/50" />

        <div className="relative mx-auto w-full max-w-[1600px] px-5 pt-32 pb-14 md:px-10 md:pt-40 md:pb-20">
          <p className="eyebrow anim-track-in">{t.about.eyebrow}</p>
          <h1 className="display anim-fade-up mt-5 text-[clamp(2.6rem,8vw,6.5rem)] leading-[0.88] text-parchment">
            {tr(PROFILE.displayName, lang)}
          </h1>
          <p
            className="anim-fade-up mt-6 max-w-2xl text-lg leading-relaxed text-bone"
            style={{ animationDelay: "0.15s" }}
          >
            {tr(PROFILE.bio, lang)}
          </p>
        </div>
      </section>

      <section className="bg-void">
        <div className="mx-auto max-w-[1600px] px-5 py-16 md:px-10 md:py-24">
          <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <aside>
              <Reveal>
                {user && (
                  <div className="border border-iron bg-ink p-6">
                    <div className="flex items-center gap-4">
                      <img
                        src={user.avatarUrl}
                        alt={fill(t.about.avatarAlt, {
                          name: tr(PROFILE.displayName, lang),
                        })}
                        width={72}
                        height={72}
                        className="border border-steel grayscale transition-all duration-500 hover:grayscale-0"
                      />
                      <div>
                        <p className="display text-lg text-parchment">
                          @{user.login}
                        </p>
                        <p className="font-mono text-[11px] text-ash">
                          {fill(t.about.githubLine, {
                            followers: user.followers,
                            repos: user.publicRepos,
                          })}
                        </p>
                      </div>
                    </div>
                    <a
                      href={user.htmlUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn mt-6 w-full justify-center"
                      style={{ ["--section-accent" as string]: "#e9e9e4" }}
                    >
                      <GithubMark className="h-4 w-4" />
                      {t.about.follow}
                    </a>
                  </div>
                )}

                <dl className="mt-8 divide-y divide-iron border-t border-b border-iron">
                  <Row
                    label={t.about.rowRole}
                    value={tr(PROFILE.role, lang)}
                  />
                  <Row
                    label={t.about.rowLocation}
                    value={tr(PROFILE.location, lang)}
                  />
                  <Row
                    label={t.about.rowLanguages}
                    value={PROFILE.languages.join(" · ")}
                  />
                  <Row
                    label={t.about.rowProjects}
                    value={String(PROJECTS.length)}
                  />
                </dl>
              </Reveal>

              <Reveal delay={120}>
                <h2 className="eyebrow mt-12">{t.about.studiosEyebrow}</h2>
                <ul className="mt-5 space-y-3">
                  {PROFILE.orgs.map((org) => (
                    <li key={org.handle}>
                      <a
                        href={`https://github.com/${org.handle}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block border border-iron p-4 transition-colors duration-300 hover:border-steel"
                      >
                        <p className="display text-lg text-parchment">
                          {org.name}
                        </p>
                        <p className="mt-1 text-xs text-ash">
                          {tr(org.note, lang)}
                        </p>
                        <p className="mt-2 font-mono text-[11px] text-ash transition-colors group-hover:text-bone">
                          github.com/{org.handle} ↗
                        </p>
                      </a>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </aside>

            <div>
              <Reveal>
                <h2 className="display text-3xl text-parchment md:text-4xl">
                  {t.about.whatIDoTitle}
                </h2>
                <div className="mt-8 space-y-5 text-base leading-relaxed text-bone">
                  <p>{t.about.p1}</p>
                  <p>
                    {t.about.p2Before}
                    <Link
                      href={localeHref(lang, "/projeto/neverland")}
                      className="text-parchment underline underline-offset-4"
                    >
                      Neverland
                    </Link>
                    {t.about.p2After}
                  </p>
                  <p>{t.about.p3}</p>
                </div>
              </Reveal>

              <Reveal delay={100}>
                <h2 className="eyebrow mt-16">{t.about.toolsEyebrow}</h2>
                <div className="mt-6 grid gap-px border border-iron bg-iron sm:grid-cols-2">
                  {skills(t).map((skill) => (
                    <div key={skill.group} className="bg-void p-6">
                      <h3 className="display text-sm tracking-[0.18em] text-parchment">
                        {skill.group}
                      </h3>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {skill.items.map((item) => (
                          <li
                            key={item}
                            className="border border-iron px-2.5 py-1 font-mono text-[11px] text-bone"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={140}>
                <h2 className="eyebrow mt-16">{t.about.exploreEyebrow}</h2>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {CATEGORIES.map((category) => (
                    <Link
                      key={category.id}
                      href={localeHref(lang, `/works/${category.id}`)}
                      className="group flex items-center justify-between border border-iron p-5 transition-colors duration-300 hover:border-steel"
                      style={{
                        ["--section-accent" as string]: category.accent,
                      }}
                    >
                      <span className="display text-xl text-parchment">
                        {category.label}
                      </span>
                      <span
                        className="text-lg transition-transform duration-300 group-hover:translate-x-1"
                        style={{ color: category.accent }}
                      >
                        →
                      </span>
                    </Link>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-6 py-3">
      <dt className="font-mono text-[11px] tracking-wider text-ash">{label}</dt>
      <dd className="text-right text-sm text-bone">{value}</dd>
    </div>
  );
}
