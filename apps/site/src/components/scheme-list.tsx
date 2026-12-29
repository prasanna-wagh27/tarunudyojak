import { digits, type Idea, type Locale, type Scheme } from "@tarunudyojak/shared";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { dict } from "@/lib/i18n";

/** Pass `ideas` to also show which businesses each scheme suits. */
export function SchemeList({
  schemes,
  locale,
  ideas = [],
}: {
  schemes: Scheme[];
  locale: Locale;
  ideas?: Idea[];
}) {
  const d = dict(locale);
  const Heading = ideas.length ? "h2" : "h3";
  return (
    <ul className="divide-y divide-line border-y border-line">
      {schemes.map((s) => {
        const suits = ideas.filter((i) => i.schemes.includes(s.key));
        return (
          <li key={s.key} className="grid gap-x-10 gap-y-3 py-6 sm:grid-cols-[1fr_auto]">
            <div>
              <Heading className="text-2xl lg:text-3xl">{s.name[locale]}</Heading>
              <p className="mt-2 max-w-[62ch]">{s.summary[locale]}</p>
              {suits.length > 0 && suits.length === ideas.length && (
                <p className="mt-3 text-base">
                  <span className="font-semibold">{d.usefulFor}:</span>{" "}
                  <Link href={`/${locale}/ideas`} className="underline underline-offset-4 hover:decoration-2">
                    {d.back}
                  </Link>
                </p>
              )}
              {suits.length > 0 && suits.length < ideas.length && (
                <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-base">
                  <span className="font-semibold">{d.usefulFor}:</span>
                  {suits.map((i) => (
                    <Link
                      key={i.slug}
                      href={`/${locale}/ideas/${i.slug}`}
                      className="underline underline-offset-4 hover:decoration-2"
                    >
                      {i.title[locale]}
                    </Link>
                  ))}
                </p>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-3 sm:flex-col sm:items-end">
              <p className="display rounded-btn bg-haldi px-3 py-1 text-lg">
                {digits(s.limit[locale], locale)}
              </p>
              <a
                href={s.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`${d.officialSite}: ${s.name[locale]}`}
                className="btn btn-ghost"
              >
                {d.officialSite}
                <ArrowUpRight aria-hidden />
              </a>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
