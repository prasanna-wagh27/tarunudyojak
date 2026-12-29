import { type EbookId, ebook } from "@content/ebooks";
import { type Locale, rupees } from "@tarunudyojak/shared";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { dict } from "@/lib/i18n";

/** One book, offered where the reader has the question it answers. `ask` is that question. */
export function EbookOffer({
  id,
  ask,
  why,
  locale,
}: {
  id: EbookId;
  ask: string;
  why: string;
  locale: Locale;
}) {
  const d = dict(locale).ebooks;
  const b = ebook(id);
  return (
    <aside data-ebook className="tone-sky rounded-tile p-5 sm:p-8">
      <a href={b.url} target="_blank" rel="noreferrer" className="flex gap-4 sm:gap-8">
        <Image
          src={b.cover.src}
          width={b.cover.width}
          height={b.cover.height}
          alt={`${d.cover}: ${b.title[locale]}`}
          unoptimized
          className="h-auto w-[34%] max-w-44 shrink-0 self-start rounded-[4px] shadow-[0_6px_18px_rgb(18_0_0/0.18)]"
        />
        <span className="flex min-w-0 flex-1 flex-col items-start">
          <span className="display block text-2xl lg:text-3xl">{ask}</span>
          <span className="mt-2 mb-4 block text-base">{why}</span>
          <span className="btn btn-dark mt-auto px-3.5">
            {d.buyFor(rupees(b.price, locale))}
            <ArrowUpRight aria-hidden />
          </span>
        </span>
      </a>
    </aside>
  );
}
