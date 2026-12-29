import { ideas } from "@content/index";
import type { Locale } from "@tarunudyojak/shared";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import { dict } from "@/lib/i18n";
import { pageHref } from "@/lib/pages";
import { Art } from "./art";

const ink = "var(--color-ink)";
const haldi = "var(--color-haldi)";
const leaf = "var(--color-leaf)";
const chilli = "var(--color-chilli)";
const white = "#fff";

/**
 * Left to right. `view` crops each drawing to the part that stands on the ground, so all of them share
 * one ground line. Widths are % of the street on phones and on wide screens; no phone width hides it there.
 */
const street: { slug: string; view: string; phone?: number; wide: number; inks: Record<string, string> }[] = [
  {
    slug: "tiffin-service",
    view: "112 20 176 248",
    phone: 17,
    wide: 9,
    inks: { "--a": haldi, "--b": ink, "--c": ink },
  },
  {
    slug: "solar-service",
    view: "28 78 308 188",
    wide: 19,
    inks: { "--a": ink, "--b": white, "--sun": "transparent" },
  },
  {
    slug: "agri-tourism",
    view: "0 34 400 226",
    phone: 47,
    wide: 26,
    inks: { "--a": leaf, "--b": white, "--d": chilli },
  },
  {
    slug: "cold-pressed-oil",
    view: "26 8 348 272",
    phone: 24,
    wide: 14,
    inks: { "--a": ink, "--b": white },
  },
  {
    slug: "drone-spraying",
    view: "12 26 376 274",
    wide: 17,
    inks: { "--a": ink, "--b": white, "--crop": leaf },
  },
];

export function Landing({ locale }: { locale: Locale }) {
  const d = dict(locale);
  // The longest line fills a phone's width: it is about this many times the font size.
  const fit = locale === "mr" ? 5.5 : 7.65;
  return (
    <section id="home" className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:pt-16">
      <div className="grid gap-5 lg:grid-cols-[auto_minmax(0,27rem)] lg:items-end lg:justify-between lg:gap-12">
        <h1
          className="text-[length:min(calc((100vw-2rem)/var(--fit)),6rem)] lg:text-[length:clamp(4.5rem,min(8.4vw,15svh),7.5rem)]"
          style={{ "--fit": fit } as CSSProperties}
        >
          {d.landingTitle.map((line) => (
            <span key={line} className="block whitespace-nowrap">
              {line}
            </span>
          ))}
        </h1>
        <div className="lg:pb-3">
          <p className="max-w-[54ch] lg:text-xl lg:leading-relaxed">{d.landingIntro}</p>
          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:flex">
            <Link href={pageHref(locale, "budget")} className="btn btn-dark">
              {d.landingCta}
              <ArrowRight aria-hidden />
            </Link>
            <Link href={pageHref(locale, "ideas")} className="btn btn-ghost">
              {d.landingSecond}
            </Link>
          </div>
        </div>
      </div>
      <div className="tone-sky relative mt-8 aspect-[358/146] overflow-hidden rounded-tile md:aspect-[1232/250] lg:mt-12">
        <div className="absolute inset-x-0 bottom-[8%] flex items-end justify-evenly">
          {street.map(({ slug, view, phone, wide, inks }, i) => (
            <Link
              key={slug}
              href={`/${locale}/ideas/${slug}`}
              aria-label={ideas.find((x) => x.slug === slug)?.title[locale]}
              className={`scene-item w-(--w) md:w-(--w-lg) ${phone ? "" : "hidden md:block"}`}
              style={
                {
                  ...inks,
                  "--w": `${phone}%`,
                  "--w-lg": `${wide}%`,
                  "--delay": `${i * 80}ms`,
                } as CSSProperties
              }
            >
              <Art slug={slug} view={view} />
            </Link>
          ))}
        </div>
        <div className="absolute inset-x-0 bottom-0 h-[8.4%] bg-leaf" />
      </div>
    </section>
  );
}
