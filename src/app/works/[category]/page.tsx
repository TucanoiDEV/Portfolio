import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import {
  CATEGORIES,
  projectsByCategory,
  type CategoryId,
} from "@/lib/content";
import { getRepo } from "@/lib/github";
import { listAvailableBuilds } from "@/lib/builds";

export const revalidate = 3600;

type PageProps = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return CATEGORIES.map((category) => ({ category: category.id }));
}

function resolve(id: string) {
  return CATEGORIES.find((category) => category.id === id) ?? null;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { category: id } = await params;
  const category = resolve(id);
  if (!category) return { title: "Não encontrado" };
  return {
    title: category.label,
    description: category.description,
    openGraph: {
      title: `${category.label} — ${category.tagline}`,
      description: category.description,
    },
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { category: id } = await params;
  const category = resolve(id);
  if (!category) notFound();

  const projects = projectsByCategory(category.id as CategoryId);
  const builds = listAvailableBuilds();

  const metas = await Promise.all(
    projects.map((project) =>
      project.repo && !project.private ? getRepo(project.repo) : null,
    ),
  );

  const siblings = CATEGORIES.filter((c) => c.id !== category.id);

  return (
    <div style={{ ["--section-accent" as string]: category.accent }}>
      {/* ---------------------------------------------------------- BANNER */}
      <section className="relative flex min-h-[62svh] items-end overflow-hidden border-b border-iron">
        <div
          className="absolute inset-0 scale-105 opacity-100"
          style={{
            backgroundImage: `url(${category.art})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            animation: "kenburns 26s ease-in-out infinite alternate",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-void via-void/18 to-void/5" />
        <div
          className="absolute inset-x-0 bottom-0 h-px"
          style={{
            background: `linear-gradient(90deg, ${category.accent}, transparent 70%)`,
          }}
        />

        <div className="relative mx-auto w-full max-w-[1600px] px-5 pt-32 pb-16 md:px-10 md:pt-40 md:pb-20">
          <nav className="anim-fade-in flex items-center gap-3 font-mono text-[11px] text-ash">
            <Link href="/" className="transition-colors hover:text-parchment">
              INÍCIO
            </Link>
            <span>/</span>
            <span className="text-bone">{category.label.toUpperCase()}</span>
          </nav>

          <div className="mt-8 flex items-center gap-5">
            <span
              className="display anim-fade-up text-[13px] tracking-[0.34em]"
              style={{ color: category.accent, animationDelay: "0.1s" }}
            >
              {category.index}
            </span>
            <span
              className="anim-line block h-px w-16"
              style={{ background: category.accent, animationDelay: "0.2s" }}
            />
            <span
              className="anim-fade-in font-mono text-[11px] text-ash"
              style={{ animationDelay: "0.3s" }}
            >
              {category.labelJp}
            </span>
          </div>

          <h1
            className="display anim-fade-up mt-5 text-[clamp(3rem,10vw,8rem)] leading-[0.86] text-parchment"
            style={{ animationDelay: "0.2s" }}
          >
            {category.label}
          </h1>

          <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <p
              className="anim-fade-up max-w-xl text-base leading-relaxed text-bone md:text-lg"
              style={{ animationDelay: "0.35s" }}
            >
              {category.description}
            </p>
            <p
              className="anim-fade-in font-mono text-[11px] tracking-[0.2em] text-ash"
              style={{ animationDelay: "0.5s" }}
            >
              {String(projects.length).padStart(2, "0")} PROJETOS
            </p>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------- GRID */}
      <section className="bg-void">
        <div className="mx-auto max-w-[1600px] px-5 py-16 md:px-10 md:py-24">
          {projects.length === 0 ? (
            <div className="border border-iron bg-ink p-8 md:p-12">
              <p className="eyebrow">Em curadoria</p>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-bone">
                Esta frente ainda não tem projeto publicado. O trabalho existe —
                falta escolher o que entra aqui.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {projects.map((project, index) => (
                <Reveal
                  key={project.slug}
                  delay={(index % 3) * 90}
                  // A lone project would sit as one small card beside two empty
                  // columns; let it run the full width of the grid instead.
                  className={
                    projects.length === 1 ? "sm:col-span-2 xl:col-span-3" : ""
                  }
                >
                  <ProjectCard
                    project={project}
                    meta={metas[index]}
                    category={category.id as CategoryId}
                    playable={!!project.webgl && builds.has(project.webgl)}
                    large={projects.length === 1}
                  />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* -------------------------------------------------------- NEXT RAIL */}
      <section className="border-t border-iron bg-ink">
        <div className="mx-auto max-w-[1600px] px-5 py-16 md:px-10 md:py-20">
          <p className="eyebrow">Continuar</p>
          <div className="mt-8 grid gap-px border border-iron bg-iron sm:grid-cols-3">
            {siblings.map((sibling) => (
              <Link
                key={sibling.id}
                href={`/works/${sibling.id}`}
                className="group relative overflow-hidden bg-ink p-8 transition-colors duration-500 hover:bg-carbon"
              >
                <div
                  className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-20"
                  style={{
                    backgroundImage: `url(${sibling.art})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                />
                <div className="relative flex items-center gap-3">
                  <span
                    className="display text-[12px] tracking-[0.3em]"
                    style={{ color: sibling.accent }}
                  >
                    {sibling.index}
                  </span>
                  <span className="font-mono text-[10px] text-ash">
                    {sibling.labelJp}
                  </span>
                </div>
                <h2 className="display relative mt-3 text-3xl text-parchment transition-transform duration-500 group-hover:translate-x-2">
                  {sibling.label}
                </h2>
                <p className="relative mt-2 text-xs tracking-[0.14em] text-ash uppercase">
                  {sibling.tagline}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
