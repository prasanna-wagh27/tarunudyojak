import { ideas } from "@content/index";
import { locales } from "@tarunudyojak/shared";
import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/i18n";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/ideas", "/budget", "/schemes", "/prepare", ...ideas.map((i) => `/ideas/${i.slug}`)].flatMap(
    (path) =>
      locales.map((l) => ({
        url: `${siteUrl}/${l}${path}`,
        alternates: { languages: { mr: `${siteUrl}/mr${path}`, en: `${siteUrl}/en${path}` } },
      })),
  );
}
