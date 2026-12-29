import type { Locale } from "@tarunudyojak/shared";
import { dict } from "@/lib/i18n";
import { EbookOffer } from "./ebook-offer";

/** Home page: readers pick the book by where they are, still looking for an idea or ready to start. */
export function Ebooks({ locale }: { locale: Locale }) {
  const d = dict(locale).ebooks;
  return (
    <section id="ebooks" className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24">
      <h2 className="mb-5 text-[2rem] lg:mb-8 lg:text-5xl">{d.title}</h2>
      <div className="grid gap-3 lg:grid-cols-2">
        <EbookOffer id="ideas" ask={d.ideasAsk} why={d.ideasWhy} locale={locale} />
        <EbookOffer id="start" ask={d.startAsk} why={d.startWhy} locale={locale} />
      </div>
    </section>
  );
}
