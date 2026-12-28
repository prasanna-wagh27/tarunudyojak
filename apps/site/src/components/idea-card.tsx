import { type Idea, type Locale, rupeesShort, startCost, type Tile } from "@tarunudyojak/shared";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { dict } from "@/lib/i18n";
import { Art } from "./art";

/** Only what a card shows, so the home page doesn't ship every detail page's copy. */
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

export function IdeaCard({
  idea,
  locale,
  tile,
  tone,
}: {
  idea: CardIdea;
  locale: Locale;
  tile: Tile;
  tone: "ink" | "white";
}) {
  const d = dict(locale);
  const side = tile === "wide" || tile === "full";
  return (
    <Link
      href={`/${locale}/ideas/${idea.slug}`}
      className={`tone-${tone} group relative flex min-h-72 overflow-hidden rounded-3xl p-6 focus-visible:outline-ink ${span[tile]} ${
        side ? "flex-col sm:flex-row sm:items-stretch sm:gap-4" : "flex-col"
      }`}
      style={{ viewTransitionName: `idea-${idea.slug}` }}
    >
      <div
        className={
          side
            ? "order-first flex h-40 items-center justify-center sm:order-last sm:h-auto sm:w-1/2"
            : tile === "hero"
              ? "flex min-h-44 flex-1 items-center justify-center py-4"
              : "flex h-40 items-center justify-center"
        }
      >
        <Art
          slug={idea.slug}
          className={`card-art h-full w-full ${tile === "hero" ? "max-h-80" : "max-h-56"}`}
        />
      </div>
      <div
        className={`flex flex-1 flex-col ${tile === "hero" ? "flex-none" : "pt-4"} ${side ? "sm:pt-0" : ""}`}
      >
        <h3 className={tile === "hero" ? "text-4xl lg:text-5xl" : side ? "text-3xl" : "text-2xl"}>
          {idea.title[locale]}
        </h3>
        {tile !== "small" && (
          <p className="mt-2 max-w-[42ch] text-base leading-relaxed">{idea.tagline[locale]}</p>
        )}
        <p className="mt-auto flex items-end justify-between gap-3 pt-4">
          <span className="leading-tight">
            <span className="block text-sm">{d.startsAt}</span>
            <span className={`display text-2xl ${tone === "ink" ? "text-haldi" : ""}`}>
              {rupeesShort(idea.cost, locale)}
            </span>
          </span>
          <ArrowUpRight
            aria-hidden
            className={`size-11 shrink-0 rounded-full p-2.5 ${tone === "ink" ? "bg-haldi text-ink" : "bg-ink text-haldi"}`}
          />
        </p>
      </div>
    </Link>
  );
}
