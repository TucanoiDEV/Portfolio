import Link from "next/link";
import { CATEGORIES } from "@/lib/content";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden">
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage: "url(/art/games.svg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-void via-void/80 to-void/60" />

      <div className="relative mx-auto w-full max-w-[1600px] px-5 py-32 md:px-10">
        <p className="eyebrow anim-track-in">Erro 404</p>
        <h1 className="display anim-fade-up mt-5 text-[clamp(3rem,11vw,9rem)] leading-[0.85] text-parchment">
          Caminho
          <br />
          perdido
        </h1>
        <p
          className="anim-fade-up mt-6 max-w-lg text-base leading-relaxed text-bone"
          style={{ animationDelay: "0.15s" }}
        >
          A página que você procurou não existe — ou foi movida para outra
          frente do arquivo.
        </p>

        <div className="mt-12 flex flex-wrap gap-3">
          <Link
            href="/"
            className="btn btn--solid"
            style={{ ["--section-accent" as string]: "#d4462f" }}
          >
            Voltar ao início
          </Link>
          {CATEGORIES.map((category) => (
            <Link
              key={category.id}
              href={`/works/${category.id}`}
              className="btn"
              style={{ ["--section-accent" as string]: category.accent }}
            >
              {category.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
