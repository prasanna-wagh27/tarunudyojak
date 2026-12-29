import { ebooks } from "@content/ebooks";
import { type Locale, rupees } from "@tarunudyojak/shared";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { dict } from "@/lib/i18n";

/** Both ebooks with their real covers. Buying happens on Topmate, in a new tab. */
export function Ebooks({ locale }: { locale: Locale }) {
  const d = dict(locale).ebooks;
  if (!ebooks.length) return null;
  return (
    <section id="ebooks" className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:pb-24">
      <div className="tone-sky rounded-tile p-5 sm:p-10 lg:p-12">
        <h2 className="text-[2rem] lg:text-5xl">{d.title}</h2>
        <p className="mt-2 max-w-[52ch] lg:mt-4 lg:text-xl">{d.intro}</p>
        <ul className="mt-6 grid gap-3 lg:mt-10 lg:grid-cols-2">
          {ebooks.map((b) => (
            <li key={b.url}>
              <a
                href={b.url}
                target="_blank"
                rel="noreferrer"
                className="flex h-full gap-4 rounded-tile bg-white p-4 sm:gap-6 sm:p-6"
              >
                <Image
                  src={b.cover.src}
                  width={b.cover.width}
                  height={b.cover.height}
                  alt={`${d.cover}: ${b.title[locale]}`}
                  unoptimized
                  className="card-art h-auto w-2/5 max-w-52 shrink-0 self-start rounded-[4px] border border-line"
                />
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="display block text-2xl lg:text-3xl">{b.title[locale]}</span>
                  <span className="mt-2 block text-base">{b.blurb[locale]}</span>
                  <span className="display mt-auto block pt-4 pb-3 text-2xl">{rupees(b.price, locale)}</span>
                  <span className="btn btn-dark w-full px-3 sm:w-fit sm:px-[1.125rem]">
                    {d.buy}
                    <ArrowUpRight aria-hidden />
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
