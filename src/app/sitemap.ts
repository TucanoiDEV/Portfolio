import type { MetadataRoute } from "next";
import { CATEGORIES, PROJECTS } from "@/lib/content";
import { LANGS, LANG_META, localeHref } from "@/lib/i18n";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://tucanoi.vercel.app";

/** Every page, in every language, each one pointing at its own translations. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const pages: { path: string; changeFrequency: "monthly" | "yearly"; priority: number }[] = [
    { path: "/", changeFrequency: "monthly", priority: 1 },
    { path: "/sobre", changeFrequency: "yearly", priority: 0.6 },
    ...CATEGORIES.map((category) => ({
      path: `/works/${category.id}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...PROJECTS.map((project) => ({
      path: `/projeto/${project.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  return pages.flatMap((page) =>
    LANGS.map((lang) => ({
      url: `${SITE_URL}${localeHref(lang, page.path)}`,
      lastModified: now,
      changeFrequency: page.changeFrequency,
      priority: page.priority,
      alternates: {
        languages: Object.fromEntries(
          LANGS.map((other) => [
            LANG_META[other].htmlLang,
            `${SITE_URL}${localeHref(other, page.path)}`,
          ]),
        ),
      },
    })),
  );
}
