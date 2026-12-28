"use client";

import { bento, digits, type Locale, rupeesShort } from "@tarunudyojak/shared";
import { type CSSProperties, useState } from "react";
import { flushSync } from "react-dom";
import { budgets, defaultBudgetIndex } from "@/lib/budgets";
import { dict } from "@/lib/i18n";
import { type CardIdea, IdeaCard } from "./idea-card";

export function IdeaExplorer({ ideas, locale }: { ideas: CardIdea[]; locale: Locale }) {
  const d = dict(locale);
  const [index, setIndex] = useState(defaultBudgetIndex);
  const budget = budgets[index] ?? 0;
  // The most ambitious idea you can afford leads the grid.
  const fits = ideas.filter((i) => i.cost <= budget).reverse();
  const more = ideas.filter((i) => i.cost > budget);

  function change(next: number) {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm || !document.startViewTransition) return setIndex(next);
    document.startViewTransition(() => flushSync(() => setIndex(next)));
  }

  const grid = "grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4";

  return (
    <>
      <section id="finder" className="mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-6 lg:pt-24 lg:pb-14">
        <h2 className="text-[clamp(2.75rem,7.4vw,7rem)]">
          <span className="block">
            {d.heroBefore}{" "}
            <span className="inline-block rounded-[0.18em] bg-ink px-[0.18em] pt-[0.27em] pb-[0.03em] leading-none whitespace-nowrap text-haldi">
              {rupeesShort(budget, locale)}
            </span>{" "}
            {d.heroAfter}
          </span>
          <span className="block">{d.heroQuestion}</span>
        </h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:gap-16">
          <div>
            <label htmlFor="budget" className="font-semibold">
              {d.sliderLabel}
            </label>
            <input
              id="budget"
              type="range"
              className="range block"
              min={0}
              max={budgets.length - 1}
              step={1}
              value={index}
              aria-valuetext={rupeesShort(budget, locale)}
              onChange={(e) => change(Number(e.target.value))}
              style={{ "--fill": `${(index / (budgets.length - 1)) * 100}%` } as CSSProperties}
            />
            <div aria-hidden className="flex justify-between text-base">
              <span>{rupeesShort(budgets[0] ?? 0, locale)}</span>
              <span>{rupeesShort(budgets.at(-1) ?? 0, locale)}</span>
            </div>
          </div>
          <p className="max-w-[46ch]">{d.heroIntro}</p>
        </div>
      </section>

      <section id="ideas" className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24">
        <h3 aria-live="polite" className="mb-4 text-2xl">
          {d.fits(digits(String(fits.length), locale))}
        </h3>
        <div className={`${grid} lg:auto-rows-[minmax(20rem,auto)]`}>
          {bento(fits.length).map((tile, i) => {
            const idea = fits[i];
            return idea ? (
              <IdeaCard
                key={idea.slug}
                idea={idea}
                locale={locale}
                tile={tile}
                tone={i % 3 === 0 ? "ink" : "white"}
              />
            ) : null;
          })}
        </div>
        {more.length > 0 && (
          <>
            <h3 className="mt-12 mb-4 text-2xl">{d.needsMore}</h3>
            <div className={grid}>
              {bento(more.length).map((tile, i) => {
                const idea = more[i];
                return idea ? (
                  <IdeaCard
                    key={idea.slug}
                    idea={idea}
                    locale={locale}
                    tile={tile}
                    tone={i % 3 === 0 ? "white" : "ink"}
                  />
                ) : null;
              })}
            </div>
          </>
        )}
      </section>
    </>
  );
}
