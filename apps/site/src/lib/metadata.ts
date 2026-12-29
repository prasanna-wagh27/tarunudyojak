import type { Metadata } from "next";
import { dict, isLocale } from "./i18n";
import type { PageKey } from "./pages";

/** Title, description and language links for one of the main pages. */
export async function pageMetadata(
  params: Promise<{ lang: string }>,
  key: Exclude<PageKey, "home">,
): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = dict(lang);
  const [title, description] = {
    ideas: [d.ideasTitle, d.ideasIntro],
    budget: [d.amountTitle, d.heroIntro],
    schemes: [d.schemesTeaser, d.schemesIntro],
    prepare: [d.checklistTitle, d.prepareIntro],
  }[key] as [string, string];
  return {
    title,
    description,
    alternates: {
      canonical: `/${lang}/${key}`,
      languages: { mr: `/mr/${key}`, en: `/en/${key}`, "x-default": `/mr/${key}` },
    },
    openGraph: { title, description, images: [{ url: `/og/home-${lang}.png`, width: 1200, height: 630 }] },
  };
}
