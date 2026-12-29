import type { Locale } from "@tarunudyojak/shared";
import { dict } from "./i18n";

export const pageKeys = ["home", "ideas", "budget", "schemes", "prepare"] as const;
export type PageKey = (typeof pageKeys)[number];

export const pageHref = (locale: Locale, key: PageKey) => `/${locale}${key === "home" ? "" : `/${key}`}`;

export function pageLabels(locale: Locale): Record<PageKey, string> {
  const d = dict(locale);
  return {
    home: d.navHome,
    ideas: d.navGood,
    budget: d.navFinder,
    schemes: d.navSchemes,
    prepare: d.navChecklist,
  };
}

/** The page a path belongs to; an idea's own page belongs to "ideas". */
export function currentPage(path: string): PageKey {
  const part = path.split("/")[2];
  return pageKeys.find((k) => k === part) ?? "home";
}
