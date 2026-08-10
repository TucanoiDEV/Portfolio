import Link from "next/link";
import { CATEGORIES, GITHUB_USER, PROFILE } from "@/lib/content";
import { dict } from "@/lib/dictionary";
import { localeHref, tr, type Lang } from "@/lib/i18n";
import { GithubMark } from "./SiteHeader";

export function SiteFooter({ lang }: { lang: Lang }) {
  const t = dict(lang);

  return (
    <footer className="relative z-10 border-t border-iron bg-ink">
      <div className="mx-auto max-w-[1600px] px-5 py-16 md:px-10 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="block h-6 w-[3px] bg-parchment" />
              <span className="display text-xl tracking-[0.14em]">
                {tr(PROFILE.displayName, lang)}
              </span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ash">
              {tr(PROFILE.role, lang)} · {tr(PROFILE.location, lang)}
            </p>
            <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2">
              {PROFILE.languages.map((language) => (
                <span
                  key={language}
                  className="font-mono text-[11px] tracking-wider text-ash"
                >
                  {language}
                </span>
              ))}
            </div>
          </div>

          <nav>
            <h2 className="eyebrow">{t.footer.works}</h2>
            <ul className="mt-5 space-y-3">
              {CATEGORIES.map((category) => (
                <li key={category.id}>
                  <Link
                    href={localeHref(lang, `/works/${category.id}`)}
                    className="group flex items-center gap-3 text-sm text-bone transition-colors duration-300 hover:text-parchment"
                  >
                    <span
                      className="h-px w-4 transition-all duration-300 group-hover:w-7"
                      style={{ background: category.accent }}
                    />
                    {category.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav>
            <h2 className="eyebrow">{t.footer.links}</h2>
            <ul className="mt-5 space-y-3">
              <li>
                <Link
                  href={localeHref(lang, "/sobre")}
                  className="text-sm text-bone transition-colors duration-300 hover:text-parchment"
                >
                  {t.footer.aboutMe}
                </Link>
              </li>
              {PROFILE.orgs.map((org) => (
                <li key={org.handle}>
                  <a
                    href={`https://github.com/${org.handle}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-bone transition-colors duration-300 hover:text-parchment"
                  >
                    {org.name}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`https://github.com/${GITHUB_USER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-bone transition-colors duration-300 hover:text-parchment"
                >
                  <GithubMark className="h-4 w-4" />
                  {GITHUB_USER}
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="slash-divider mt-14" />

        <div className="mt-8 flex flex-col gap-3 text-[11px] tracking-wider text-ash md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {tr(PROFILE.displayName, lang)}.{" "}
            {t.footer.rights}
          </p>
          <p className="font-mono">{t.footer.colophon}</p>
        </div>
      </div>
    </footer>
  );
}
