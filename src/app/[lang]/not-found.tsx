import Link from "next/link";
import { headers } from "next/headers";
import { CATEGORIES } from "@/lib/content";
import { dict } from "@/lib/dictionary";
import { DEFAULT_LANG, isLang, localeHref, type Lang } from "@/lib/i18n";
import { LANG_HEADER } from "@/proxy";

/**
 * A not-found page is rendered for a URL that matched no route, so Next has no
 * `[lang]` param to hand it. The language comes off the request header the
 * proxy set instead — which keeps this a server component, so the page still
 * arrives rendered rather than waiting on the client to draw it.
 */
export default async function NotFound() {
  const requested = (await headers()).get(LANG_HEADER) ?? "";
  const lang: Lang = isLang(requested) ? requested : DEFAULT_LANG;
  const t = dict(lang);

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
        <p className="eyebrow anim-track-in">{t.notFound.eyebrow}</p>
        <h1 className="display anim-fade-up mt-5 text-[clamp(3rem,11vw,9rem)] leading-[0.85] whitespace-pre-line text-parchment">
          {t.notFound.title}
        </h1>
        <p
          className="anim-fade-up mt-6 max-w-lg text-base leading-relaxed text-bone"
          style={{ animationDelay: "0.15s" }}
        >
          {t.notFound.body}
        </p>

        <div className="mt-12 flex flex-wrap gap-3">
          <Link
            href={localeHref(lang, "/")}
            className="btn btn--solid"
            style={{ ["--section-accent" as string]: "#d4462f" }}
          >
            {t.notFound.back}
          </Link>
          {CATEGORIES.map((category) => (
            <Link
              key={category.id}
              href={localeHref(lang, `/works/${category.id}`)}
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
