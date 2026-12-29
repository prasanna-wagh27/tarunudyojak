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
 * Left edge and width in % of the street, on phones and on wide screens. No phone position hides the
 * item there. `sink` is how far the drawing drops so that its base meets the ground.
 */
const street: {
  slug: string;
  phone?: [number, number];
  wide: [number, number];
  sink: number;
  inks: Record<string, string>;
}[] = [
  {
    slug: "masala-unit",
    phone: [25, 38],
    wide: [43.5, 20],
    sink: 32,
    inks: { "--a": chilli, "--b": white, "--c": haldi },
  },
  {
    slug: "tiffin-service",
    phone: [-1, 40],
    wide: [1, 19],
    sink: 10,
    inks: { "--a": haldi, "--b": ink, "--c": ink },
  },
  {
    slug: "solar-service",
    wide: [19, 19],
    sink: 7,
    inks: { "--a": ink, "--b": white },
  },
  { slug: "goat-farming", wide: [35, 11], sink: 12, inks: { "--a": ink, "--b": white } },
  {
    slug: "agri-tourism",
    phone: [59, 42],
    wide: [61, 21],
    sink: 0,
    inks: { "--a": leaf, "--b": white },
  },
  {
    slug: "drone-spraying",
    wide: [82, 18],
    sink: 0,
    inks: { "--a": ink, "--b": white, "--crop": leaf },
  },
];

export function Landing({ locale }: { locale: Locale }) {
  const d = dict(locale);
  return (
    <section id="home" className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:pt-14">
      <div className="grid gap-6 lg:grid-cols-[auto_minmax(0,26rem)] lg:items-end lg:justify-between lg:gap-12">
        <h1 className="text-[clamp(2.9rem,13.2vw,6rem)] lg:text-[clamp(4.5rem,min(8.4vw,15svh),7.5rem)]">
          {d.landingTitle.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>
        <div className="lg:pb-4">
          <p className="max-w-[54ch] text-lg leading-relaxed lg:text-xl lg:leading-relaxed">
            {d.landingIntro}
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <Link href={pageHref(locale, "budget")} className="btn btn-dark">
              {d.landingCta}
              <ArrowRight aria-hidden className="size-[1.125rem]" />
            </Link>
            <Link href={pageHref(locale, "ideas")} className="btn btn-ghost">
              {d.allIdeas}
            </Link>
          </div>
        </div>
      </div>
      <div className="tone-sky relative mt-8 aspect-[358/175] overflow-hidden rounded-tile md:aspect-[1232/270] lg:mt-10">
        <div className="absolute inset-x-0 top-0 bottom-[8%] overflow-hidden">
          {street.map(({ slug, phone, wide, sink, inks }, i) => (
            <Link
              key={slug}
              href={`/${locale}/ideas/${slug}`}
              aria-label={ideas.find((x) => x.slug === slug)?.title[locale]}
              className={`scene-item transition-[translate] duration-300 hover:-translate-y-2 ${phone ? "" : "hidden md:block"}`}
              style={
                {
                  ...inks,
                  "--x": `${phone?.[0]}%`,
                  "--w": `${phone?.[1]}%`,
                  "--x-lg": `${wide[0]}%`,
                  "--w-lg": `${wide[1]}%`,
                  "--sink": `${sink}%`,
                  "--delay": `${i * 90}ms`,
                } as CSSProperties
              }
            >
              <Art slug={slug} />
            </Link>
          ))}
        </div>
        <div className="absolute inset-x-0 bottom-0 h-[8.4%] bg-leaf" />
      </div>
    </section>
  );
}
