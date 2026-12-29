import { ideas } from "@content/index";
import { type Locale, rupeesShort, startCost } from "@tarunudyojak/shared";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { dict } from "@/lib/i18n";
import { pageHref } from "@/lib/pages";
import { Art } from "./art";

const tones = ["tone-haldi", "tone-leaf", "tone-ink", "tone-sky"];

/** Editor's picks, each led by the reason it suits a beginner. Reasons live in the dictionary. */
export function GoodIdeas({ locale }: { locale: Locale }) {
  const d = dict(locale);
  const picks = Object.entries(d.good).flatMap(([slug, reason]) => {
    const idea = ideas.find((i) => i.slug === slug);
    return idea ? [{ idea, reason }] : [];
  });
  return (
    <section className="mx-auto max-w-7xl py-16 lg:px-6 lg:py-24">
      <div className="flex flex-wrap items-end justify-between gap-4 px-4 sm:px-6 lg:px-0">
        <h2 className="text-4xl lg:text-5xl">{d.goodTitle}</h2>
        <Link href={pageHref(locale, "ideas")} className="btn btn-ghost">
          {d.allIdeas}
          <ArrowRight aria-hidden className="size-[1.125rem]" />
        </Link>
      </div>
      <ul className="mt-6 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-4 sm:scroll-px-6 sm:px-6 lg:mt-8 lg:grid lg:grid-cols-4 lg:overflow-visible lg:p-0">
        {picks.map(({ idea, reason }, i) => (
          <li key={idea.slug} className="w-[78vw] max-w-80 shrink-0 snap-start lg:w-auto lg:max-w-none">
            <Link
              href={`/${locale}/ideas/${idea.slug}`}
              className={`${tones[i % tones.length]} flex h-full min-h-[26rem] flex-col overflow-hidden rounded-tile p-6 -outline-offset-8`}
            >
              <h3 className="text-3xl xl:text-4xl">{reason}</h3>
              <Art slug={idea.slug} className="card-art my-auto w-full py-4" />
              <p className="flex items-end justify-between gap-3">
                <span className="leading-snug">
                  <span className="block font-semibold">{idea.title[locale]}</span>
                  <span className="display text-2xl">{rupeesShort(startCost(idea), locale)}</span>
                </span>
                <span className="grid size-9 shrink-0 place-items-center rounded-btn bg-white text-ink">
                  <ArrowUpRight aria-hidden className="size-5" />
                </span>
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
