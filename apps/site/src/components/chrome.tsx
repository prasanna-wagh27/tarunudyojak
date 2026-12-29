import type { Locale } from "@tarunudyojak/shared";
import Link from "next/link";
import { dict } from "@/lib/i18n";
import { pageHref, pageKeys, pageLabels } from "@/lib/pages";
import { LangSwitch } from "./lang-switch";
import { NavLinks } from "./nav-links";

export function Header({ locale }: { locale: Locale }) {
  return (
    <header className="z-40 md:sticky md:top-0 border-b border-line bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href={`/${locale}`} className="display text-[1.625rem] whitespace-nowrap lg:text-3xl">
          {dict(locale).brand}
        </Link>
        <NavLinks locale={locale} />
        <LangSwitch locale={locale} />
      </div>
    </header>
  );
}

export function Footer({ locale }: { locale: Locale }) {
  const d = dict(locale);
  const labels = pageLabels(locale);
  return (
    <footer className="tone-ink pb-[calc(4.5rem+env(safe-area-inset-bottom))] md:pb-0">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1fr_auto] md:gap-20 md:py-16">
        <div>
          <p className="display text-4xl text-haldi lg:text-5xl">{d.brand}</p>
          <p className="mt-3 max-w-[52ch] text-base">{d.footerNote}</p>
        </div>
        <ul className="grid grid-cols-2 gap-x-12 md:grid-flow-col md:grid-rows-3">
          {pageKeys.map((key) => (
            <li key={key}>
              <Link
                href={pageHref(locale, key)}
                className="inline-block py-2 font-semibold underline-offset-4 hover:underline"
              >
                {labels[key]}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
