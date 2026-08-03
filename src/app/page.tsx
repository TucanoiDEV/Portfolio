import Link from "next/link";
import { CategoryPreview } from "@/components/CategoryPreview";
import { HeroPanels } from "@/components/HeroPanels";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import {
  CATEGORIES,
  GITHUB_USER,
  PROFILE,
  PROJECTS,
  categoryCount,
  projectsByCategory,
  type CategoryId,
} from "@/lib/content";
import { getRepo, getUser, type RepoMeta } from "@/lib/github";
import { listAvailableBuilds } from "@/lib/builds";

export const revalidate = 3600;

export default async function HomePage() {
  const featured = PROJECTS.filter((project) => project.featured);
  const builds = listAvailableBuilds();

  // Every project's metadata, once: the hero blades now unfold into the full
  // section listings, so the featured strip is no longer the only consumer.
  // Fetches are deduplicated and revalidated by `github.ts`.
  const [user, allMetas] = await Promise.all([
    getUser(GITHUB_USER),
    Promise.all(
      PROJECTS.map((project) =>
        project.repo && !project.private ? getRepo(project.repo) : null,
      ),
    ),
  ]);

  const metaOf = new Map<string, RepoMeta | null>(
    PROJECTS.map((project, index) => [project.slug, allMetas[index]]),
  );
  const isPlayable = (webgl?: string) => !!webgl && builds.has(webgl);

  const metas = featured.map((project) => metaOf.get(project.slug) ?? null);

  /* Server-rendered body for each blade. Passing elements (not data) into the
     client rail keeps ProjectCard on the server, GitHub token and all. */
  const heroPanels = Object.fromEntries(
    CATEGORIES.map((category) => {
      const projects = projectsByCategory(category.id);
      return [
        category.id,
        <CategoryPreview
          key={category.id}
          category={category}
          projects={projects}
          metas={projects.map((project) => metaOf.get(project.slug) ?? null)}
          playable={projects.map((project) => isPlayable(project.webgl))}
        />,
      ];
    }),
  ) as Partial<Record<CategoryId, React.ReactNode>>;

  const publicRepos = PROJECTS.filter((p) => p.repo && !p.private).length;

  return (
    <>
      {/* ---------------------------------------------------------- HERO */}
      <section className="relative min-h-[100svh] w-full overflow-hidden md:h-[100svh] md:min-h-[640px]">
        {/* On phones the blades stack, leaving no safe band to float a title
            over — so the intro becomes a normal block above them instead. */}
        <div
          className="relative z-20 px-5 pb-9 md:hidden"
          style={{ paddingTop: "calc(var(--header-h) + 1.5rem)" }}
        >
          <p className="eyebrow anim-track-in">Portfólio</p>
          <h1 className="display anim-fade-up mt-3 max-w-[15ch] text-[1.7rem] leading-[0.98] text-parchment">
            {PROFILE.role}
          </h1>
          <p className="anim-fade-in mt-2 text-[11px] tracking-[0.18em] text-bone/60 uppercase">
            Quatro caminhos · Um arquivo de trabalho
          </p>
        </div>

        <HeroPanels panels={heroPanels} />

        {/* Intro line, sitting above the blades. `hero-overlay` fades it out
            while a blade is open — the open panel owns the screen then. */}
        <div
          className="hero-overlay pointer-events-none absolute inset-x-0 z-20 hidden flex-col items-center px-6 text-center md:flex"
          style={{ top: "calc(var(--header-h) + 4vh)" }}
        >
          <p className="eyebrow anim-track-in" style={{ animationDelay: "0.7s" }}>
            Portfólio
          </p>
          <h1
            className="display anim-fade-up mt-4 text-[clamp(1.6rem,4.4vw,3.4rem)] leading-[0.95] text-parchment"
            style={{ animationDelay: "0.85s" }}
          >
            {PROFILE.role}
          </h1>
          <p
            className="anim-fade-in mt-3 max-w-md text-[12px] tracking-[0.2em] text-bone/60 uppercase md:max-w-xl"
            style={{ animationDelay: "1.1s" }}
          >
            Quatro caminhos · Um arquivo de trabalho
          </p>
        </div>

        {/* Scroll cue, pinned to the right edge at mid-height — every blade
            bottom-aligns its own label, so that band is the only clear space. */}
        <div
          className="hero-overlay anim-fade-in pointer-events-none absolute top-1/2 right-5 z-20 hidden -translate-y-1/2 flex-col items-center gap-3 md:flex"
          style={{ animationDelay: "1.6s" }}
        >
          <span
            className="font-mono text-[10px] tracking-[0.35em] text-bone/55"
            style={{ writingMode: "vertical-rl" }}
          >
            SCROLL
          </span>
          <span className="block h-16 w-px bg-gradient-to-b from-bone/50 to-transparent" />
        </div>
      </section>

      {/* -------------------------------------------------------- MANIFESTO */}
      <section className="relative z-10 border-t border-iron bg-void">
        <div className="mx-auto max-w-[1600px] px-5 py-20 md:px-10 md:py-28">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <Reveal>
              <p className="eyebrow">Sobre</p>
              <h2 className="display mt-5 text-[clamp(2rem,4vw,3.4rem)] leading-[0.98] text-parchment">
                Construo mundos
                <br />
                e ferramentas
              </h2>
              <div
                className="rule mt-7 w-28"
                style={{ ["--section-accent" as string]: "#d4462f" }}
              />
            </Reveal>

            <Reveal delay={120}>
              <p className="text-lg leading-relaxed text-bone md:text-xl">
                {PROFILE.bio}
              </p>

              <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-4">
                <Stat label="Projetos" value={String(PROJECTS.length)} />
                <Stat label="Repositórios" value={String(publicRepos)} />
                <Stat
                  label="Seguidores"
                  value={user ? String(user.followers) : "—"}
                />
                <Stat label="Estúdios" value={String(PROFILE.orgs.length)} />
              </dl>

              <div className="mt-12 flex flex-wrap gap-4">
                <Link
                  href="/sobre"
                  className="btn"
                  style={{ ["--section-accent" as string]: "#e9e9e4" }}
                >
                  Quem sou eu
                </Link>
                <a
                  href={`https://github.com/${GITHUB_USER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                  style={{ ["--section-accent" as string]: "#e9e9e4" }}
                >
                  Ver GitHub ↗
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- FEATURED */}
      <section className="relative z-10 border-t border-iron bg-ink">
        <div className="mx-auto max-w-[1600px] px-5 py-20 md:px-10 md:py-28">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Selecionados</p>
              <h2 className="display mt-4 text-[clamp(1.9rem,3.4vw,3rem)] text-parchment">
                Trabalhos em destaque
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ash">
              O recorte que melhor representa o que faço agora — dois jogos e
              dois sistemas.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {featured.map((project, index) => (
              <Reveal key={project.slug} delay={index * 90}>
                <ProjectCard
                  project={project}
                  meta={metas[index]}
                  playable={!!project.webgl && builds.has(project.webgl)}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------- CATEGORIES */}
      <section className="relative z-10 border-t border-iron bg-void">
        <div className="mx-auto max-w-[1600px] px-5 py-20 md:px-10 md:py-28">
          <Reveal>
            <p className="eyebrow">Arquivo</p>
            <h2 className="display mt-4 text-[clamp(1.9rem,3.4vw,3rem)] text-parchment">
              Quatro frentes
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-px border border-iron bg-iron md:grid-cols-2">
            {CATEGORIES.map((category, index) => (
              <Reveal key={category.id} delay={index * 80}>
                <Link
                  href={`/works/${category.id}`}
                  className="group relative flex h-full flex-col justify-between overflow-hidden bg-void p-8 transition-colors duration-500 hover:bg-carbon md:p-12"
                  style={{
                    ["--section-accent" as string]: category.accent,
                  }}
                >
                  <div
                    className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-25"
                    style={{
                      backgroundImage: `url(${category.art})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  />
                  <div
                    className="absolute top-0 left-0 h-full w-[2px] origin-top scale-y-0 transition-transform duration-700 group-hover:scale-y-100"
                    style={{ background: category.accent }}
                  />

                  <div className="relative">
                    <div className="flex items-center gap-4">
                      <span
                        className="display text-[13px] tracking-[0.3em]"
                        style={{ color: category.accent }}
                      >
                        {category.index}
                      </span>
                      <span className="font-mono text-[11px] text-ash">
                        {category.labelJp}
                      </span>
                    </div>
                    <h3 className="display mt-4 text-[clamp(2rem,4vw,3.4rem)] leading-none text-parchment">
                      {category.label}
                    </h3>
                    <p className="mt-4 max-w-md text-sm leading-relaxed text-bone/80">
                      {category.description}
                    </p>
                  </div>

                  <div className="relative mt-10 flex items-center justify-between">
                    <span className="font-mono text-[11px] text-ash">
                      {String(categoryCount(category.id)).padStart(2, "0")}{" "}
                      PROJETOS
                    </span>
                    <span
                      className="display flex items-center gap-3 text-[12px] tracking-[0.24em] transition-transform duration-500 group-hover:translate-x-2"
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
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-mono text-[10px] tracking-[0.2em] text-ash uppercase">
        {label}
      </dt>
      <dd className="display mt-2 text-4xl text-parchment">{value}</dd>
    </div>
  );
}
