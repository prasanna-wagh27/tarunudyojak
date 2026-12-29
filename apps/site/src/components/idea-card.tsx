import { type Idea, type Locale, rupeesShort, startCost, type Tile } from "@tarunudyojak/shared";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { dict } from "@/lib/i18n";
import { categoryTone } from "@/lib/tones";
import { Art } from "./art";

/** Only what a card shows, so list pages don't ship every detail page's copy. */
export type CardIdea = Pick<Idea, "slug" | "category" | "title" | "tagline"> & { cost: number };
export const toCard = (i: Idea): CardIdea => ({
  slug: i.slug,
  category: i.category,
  title: i.title,
  tagline: i.tagline,
  cost: startCost(i),
});

const span: Record<Tile, string> = {
  hero: "sm:col-span-2 lg:row-span-2",
  wide: "sm:col-span-2",
  small: "",
  full: "sm:col-span-2 lg:col-span-4",
};

export function IdeaCard({ idea, locale, tile }: { idea: CardIdea; locale: Locale; tile: Tile }) {
  const d = dict(locale);
  const side = tile === "wide" || tile === "full";
  return (
    <Link
      href={`/${locale}/ideas/${idea.slug}`}
      className={`tile flex overflow-hidden ${span[tile]} ${tile === "hero" ? "flex-col" : side ? "sm:flex-row-reverse" : "sm:flex-col"}`}
      style={{ viewTransitionName: `idea-${idea.slug}` }}
    >
      <div
        className={`${categoryTone[idea.category]} flex items-center justify-center overflow-hidden p-5 ${
          side
            ? "w-2/5 shrink-0 max-sm:p-3 sm:w-1/2"
            : tile === "hero"
              ? "h-52 lg:h-auto lg:min-h-0 lg:flex-1"
              : "w-2/5 shrink-0 max-sm:p-3 sm:h-44 sm:w-auto"
        }`}
      >
        <Art slug={idea.slug} className="card-art size-full max-h-80" />
      </div>
      <div className={`flex min-w-0 flex-col p-4 sm:p-5 ${tile === "hero" ? "" : "min-h-34 flex-1"}`}>
        <h3 className={tile === "hero" ? "text-3xl lg:text-4xl" : side ? "text-2xl lg:text-3xl" : "text-2xl"}>
          {idea.title[locale]}
        </h3>
        {tile !== "small" && (
          <p className={`mt-2 max-w-[42ch] text-base ${side ? "max-sm:hidden" : ""}`}>
            {idea.tagline[locale]}
          </p>
        )}
        <p className="mt-auto flex items-end justify-between gap-3 pt-4">
          <span className="leading-none">
            <span className="mb-1 block text-sm leading-none">{d.startsAt}</span>
            <span className="display text-2xl">{rupeesShort(idea.cost, locale)}</span>
          </span>
          <ArrowUpRight aria-hidden className="go" />
        </p>
      </div>
    </Link>
  );
}
