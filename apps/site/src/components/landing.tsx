import { ideas } from "@content/index";
import type { Locale } from "@tarunudyojak/shared";
import { ArrowDown } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import { dict } from "@/lib/i18n";
import { Art } from "./art";

/**
 * Left edge and width in % of the street, on phones and on wide screens. No phone position hides the
 * item there. `sink` is how far the drawing drops so that its base meets the horizon.
 */
const street: { slug: string; phone?: [number, number]; wide: [number, number]; sink: number }[] = [
  { slug: "masala-unit", phone: [23, 44], wide: [42, 23], sink: 32 },
  { slug: "tiffin-service", phone: [-3, 42], wide: [1, 18], sink: 10 },
  { slug: "solar-service", wide: [17, 19], sink: 7 },
  { slug: "goat-farming", wide: [34, 13], sink: 12 },
  { slug: "agri-tourism", phone: [60, 44], wide: [62, 21], sink: 0 },
  { slug: "drone-spraying", wide: [82, 18], sink: 0 },
];

export function Landing({ locale }: { locale: Locale }) {
  const d = dict(locale);
  return (
    <section id="home" className="tone-haldi overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:pt-14">
        <h1 className="text-[clamp(2.9rem,min(13.5vw,16.5svh),9.5rem)] lg:text-[clamp(2.9rem,min(10.5vw,16.5svh),9.5rem)]">
          {d.landingTitle.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16">
          <p className="max-w-[54ch] text-xl leading-relaxed">{d.landingIntro}</p>
          <div className="flex flex-wrap gap-3 font-semibold">
            <a
              href="#finder"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-haldi hover:bg-white hover:text-ink"
            >
              {d.landingCta}
              <ArrowDown aria-hidden className="size-5" />
            </a>
            <a
              href="#good"
              className="rounded-full border-2 border-ink px-6 py-3 hover:bg-ink hover:text-haldi"
            >
              {d.landingSecond}
            </a>
          </div>
        </div>
      </div>
      <div className="relative mx-auto mt-8 aspect-[390/165] max-w-[100rem] overflow-hidden md:mt-6 md:aspect-[1600/290]">
        {street.map(({ slug, phone, wide, sink }, i) => (
          <Link
            key={slug}
            href={`/${locale}/ideas/${slug}`}
            aria-label={ideas.find((x) => x.slug === slug)?.title[locale]}
            className={`scene-item transition-[translate] duration-300 hover:-translate-y-2 ${phone ? "" : "hidden md:block"}`}
            style={
              {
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
    </section>
  );
}
