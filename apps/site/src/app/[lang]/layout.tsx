import { locales } from "@tarunudyojak/shared";
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { BottomBar } from "@/components/bottom-bar";
import { Footer, Header } from "@/components/chrome";
import { EbookPopup } from "@/components/ebook-popup";
import { dict, isLocale, siteUrl } from "@/lib/i18n";
import "../globals.css";

type Props = { children: ReactNode; params: Promise<{ lang: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => locales.map((lang) => ({ lang }));
export const viewport: Viewport = { themeColor: "#ffffff", viewportFit: "cover" };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = dict(lang);
  return {
    metadataBase: new URL(siteUrl),
    title: { default: d.metaTitle, template: `%s | ${d.brand}` },
    description: d.metaDescription,
    alternates: { canonical: `/${lang}`, languages: { mr: "/mr", en: "/en", "x-default": "/mr" } },
    openGraph: {
      type: "website",
      siteName: d.brand,
      locale: lang === "mr" ? "mr_IN" : "en_IN",
      title: d.metaTitle,
      description: d.metaDescription,
      images: [{ url: `/og/home-${lang}.png`, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function Layout({ children, params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={lang}>
      <head>
        {[
          lang === "mr" ? "anek-devanagari" : "anek-latin",
          lang === "mr" ? "hind-devanagari-400" : "hind-latin-400",
        ].map((font) => (
          <link
            key={font}
            rel="preload"
            as="font"
            type="font/woff2"
            href={`/fonts/${font}.v2.woff2`}
            crossOrigin="anonymous"
          />
        ))}
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-btn focus:bg-ink focus:px-5 focus:py-2 focus:text-haldi"
        >
          {dict(lang).skip}
        </a>
        <Header locale={lang} />
        <main id="main">{children}</main>
        <Footer locale={lang} />
        <BottomBar locale={lang} />
        <EbookPopup locale={lang} />
      </body>
    </html>
  );
}
