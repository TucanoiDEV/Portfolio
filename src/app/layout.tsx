import type { Metadata, Viewport } from "next";
import { Inter, Oswald } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteIntro } from "@/components/SiteIntro";
import { PROFILE } from "@/lib/content";
import "./globals.css";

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

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${PROFILE.name} — ${PROFILE.role}`,
    template: `%s — ${PROFILE.name}`,
  },
  description: PROFILE.bio,
  keywords: [
    "game developer",
    "Unity",
    "C#",
    "C++",
    "GameMaker",
    "portfólio",
    PROFILE.name,
  ],
  authors: [{ name: PROFILE.name, url: `https://github.com/${PROFILE.handle}` }],
  creator: PROFILE.name,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: PROFILE.name,
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description: PROFILE.bio,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description: PROFILE.bio,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#050506",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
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
          Pular para o conteúdo
        </a>
        <SiteHeader />
        <main id="conteudo">{children}</main>
        <SiteFooter />
        <div className="grain" aria-hidden="true" />
        <div className="vignette" aria-hidden="true" />
        {/* Last in the body and above every other layer — it is what the page
            is seen through for the first second and a half. */}
        <SiteIntro />
      </body>
    </html>
  );
}
