import { ideas } from "@content/index";
import { type Locale, rupeesShort, startCost } from "@tarunudyojak/shared";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { dict } from "@/lib/i18n";
import { Art } from "./art";

/** Editor's picks, each led by the reason it suits a beginner. Reasons live in the dictionary. */
export function GoodIdeas({ locale }: { locale: Locale }) {
  const d = dict(locale);
  const picks = Object.entries(d.good).flatMap(([slug, reason]) => {
    const idea = ideas.find((i) => i.slug === slug);
    return idea ? [{ idea, reason }] : [];
  });
  return (
    <section id="good" className="tone-ink">
      <div className="mx-auto max-w-7xl py-16 lg:px-6 lg:py-24">
        <h2 className="px-4 text-4xl text-haldi sm:px-6 lg:px-0 lg:text-6xl">{d.goodTitle}</h2>
        <ul className="mt-8 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-4 sm:scroll-px-6 sm:px-6 lg:mt-12 lg:grid lg:grid-cols-4 lg:gap-4 lg:overflow-visible lg:p-0">
          {picks.map(({ idea, reason }, i) => (
            <li key={idea.slug} className="w-[78vw] max-w-80 shrink-0 snap-start lg:w-auto lg:max-w-none">
              <Link
                href={`/${locale}/ideas/${idea.slug}`}
                className={`${i % 2 ? "tone-white" : "tone-haldi"} flex h-full min-h-[27rem] flex-col overflow-hidden rounded-3xl p-6 -outline-offset-8 focus-visible:outline-ink`}
              >
                <h3 className="text-4xl">{reason}</h3>
                <Art slug={idea.slug} className="card-art my-auto w-full py-4" />
                <p className="flex items-end justify-between gap-3">
                  <span className="leading-snug">
                    <span className="block font-semibold">{idea.title[locale]}</span>
                    <span className="display text-2xl">{rupeesShort(startCost(idea), locale)}</span>
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="size-11 shrink-0 rounded-full bg-ink p-2.5 text-haldi"
                  />
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
