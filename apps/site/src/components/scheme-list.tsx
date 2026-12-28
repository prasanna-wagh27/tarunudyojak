import type { Locale, Scheme } from "@tarunudyojak/shared";
import { digits } from "@tarunudyojak/shared";
import { ArrowUpRight } from "lucide-react";
import { dict } from "@/lib/i18n";

export function SchemeList({ schemes, locale }: { schemes: Scheme[]; locale: Locale }) {
  return (
    <ul className="divide-y-2 divide-ink border-y-2 border-ink">
      {schemes.map((s) => (
        <li key={s.key} className="grid gap-x-8 gap-y-2 py-6 sm:grid-cols-[1fr_auto]">
          <h3 className="text-2xl">{s.name[locale]}</h3>
          <p className="display self-start justify-self-start rounded-lg bg-haldi px-3 pt-1 pb-0.5 text-lg sm:justify-self-end">
            {digits(s.limit[locale], locale)}
          </p>
          <p className="max-w-[58ch]">{s.summary[locale]}</p>
          <a
            href={s.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`${dict(locale).officialSite}: ${s.name[locale]}`}
            className="inline-flex items-center gap-1 self-end font-semibold underline underline-offset-4 hover:decoration-4 sm:justify-self-end"
          >
            {dict(locale).officialSite}
            <ArrowUpRight aria-hidden className="size-5" />
          </a>
        </li>
      ))}
    </ul>
  );
}
