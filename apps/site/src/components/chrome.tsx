import type { Locale } from "@tarunudyojak/shared";
import Link from "next/link";
import { dict } from "@/lib/i18n";
import { LangSwitch } from "./lang-switch";
import { NavLinks } from "./nav-links";

export function Header({ locale }: { locale: Locale }) {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink bg-haldi">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href={`/${locale}`} className="display pt-1 text-2xl whitespace-nowrap lg:text-3xl">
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
  return (
    <footer className="tone-ink pb-[calc(4.5rem+env(safe-area-inset-bottom))] md:pb-0">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-14 sm:px-6 md:grid-cols-2 md:items-end">
        <p className="display text-5xl text-haldi sm:text-6xl">{d.brand}</p>
        <p className="max-w-[56ch] text-base">{d.footerNote}</p>
      </div>
    </footer>
  );
}
