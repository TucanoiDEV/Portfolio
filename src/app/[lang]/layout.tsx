import type { Metadata, Viewport } from "next";
import { Inter, Oswald } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteIntro } from "@/components/SiteIntro";
import { PROFILE } from "@/lib/content";
import { dict } from "@/lib/dictionary";
import {
  DEFAULT_LANG,
  LANGS,
  LANG_META,
  alternatesFor,
  isLang,
  tr,
  type Lang,
} from "@/lib/i18n";
import "../globals.css";

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  display: "swap",
  // Only the three the stylesheet actually asks for: 400 (.eyebrow), 600
  // (.display) and 700 (the header wordmark). The other two were two more font
  // files fetched on first paint and never used.
  weight: ["400", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://tucanoi.vercel.app";

type LayoutProps = {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
};

/** One static build per language. Child segments inherit this param. */
export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: raw } = await params;
  const lang: Lang = isLang(raw) ? raw : "pt";
  const t = dict(lang);
  const role = tr(PROFILE.role, lang);
  const bio = tr(PROFILE.bio, lang);
  const name = tr(PROFILE.displayName, lang);

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: `${name} — ${role}`,
      template: `%s — ${name}`,
    },
    description: bio,
    // Both spellings: someone searching either one should land here.
    keywords: [...new Set([...t.meta.keywords, name, PROFILE.name])],
    // Authorship is the latin name in every language — it is what signs the
    // repositories these pages are built from.
    authors: [
      { name: PROFILE.name, url: `https://github.com/${PROFILE.handle}` },
    ],
    creator: PROFILE.name,
    alternates: alternatesFor(lang, "/", SITE_URL),
    openGraph: {
      type: "website",
      locale: LANG_META[lang].ogLocale,
      url: `${SITE_URL}${lang === "pt" ? "" : `/${lang}`}`,
      siteName: name,
      title: `${name} — ${role}`,
      description: bio,
    },
    twitter: {
      card: "summary_large_image",
      title: `${name} — ${role}`,
      description: bio,
    },
    robots: { index: true, follow: true },
  };
}

export const viewport: Viewport = {
  themeColor: "#050506",
  colorScheme: "dark",
};

export default async function RootLayout({ children, params }: LayoutProps) {
  // Middleware guarantees a real language here, and this layout is also the
  // shell the 404 page renders inside — where the segment may not resolve at
  // all. So it falls back rather than calling notFound(), which from a layout
  // would only send Next looking for the very page it is already rendering.
  const { lang: raw } = await params;
  const lang: Lang = isLang(raw) ? raw : DEFAULT_LANG;
  const t = dict(lang);

  return (
    <html
      lang={LANG_META[lang].htmlLang}
      className={`${oswald.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-void text-parchment">
        {/* Scroll reveals start transparent and are turned on by an observer.
            Without scripting there is no observer, so the whole page would stay
            blank — this hands the content back. */}
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-parchment focus:px-4 focus:py-2 focus:text-void"
        >
          {t.common.skipToContent}
        </a>
        <SiteHeader lang={lang} />
        <main id="conteudo">{children}</main>
        <SiteFooter lang={lang} />
        <div className="grain" aria-hidden="true" />
        <div className="vignette" aria-hidden="true" />
        {/* Last in the body and above every other layer — it is what the page
            is seen through for the first second and a half. */}
        <SiteIntro />
      </body>
    </html>
  );
}
