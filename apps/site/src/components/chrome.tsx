import type { Locale } from "@tarunudyojak/shared";
import Link from "next/link";
import { dict } from "@/lib/i18n";
import { LangSwitch } from "./lang-switch";

export function Header({ locale }: { locale: Locale }) {
  const d = dict(locale);
  return (
    <header className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
      <Link href={`/${locale}`} className="display text-2xl whitespace-nowrap sm:text-3xl">
        {d.brand}
      </Link>
      <nav className="flex items-center gap-6 font-semibold">
        <Link href={`/${locale}#ideas`} className="hidden underline-offset-8 hover:underline md:block">
          {d.navIdeas}
        </Link>
        <Link href={`/${locale}#schemes`} className="hidden underline-offset-8 hover:underline md:block">
          {d.navSchemes}
        </Link>
        <Link href={`/${locale}#checklist`} className="hidden underline-offset-8 hover:underline md:block">
          {d.navChecklist}
        </Link>
        <LangSwitch locale={locale} />
      </nav>
    </header>
  );
}

export function Footer({ locale }: { locale: Locale }) {
  const d = dict(locale);
  return (
    <footer className="tone-ink">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-14 sm:px-6 md:grid-cols-2 md:items-end">
        <p className="display text-5xl text-haldi sm:text-6xl">{d.brand}</p>
        <p className="max-w-[56ch] text-base">{d.footerNote}</p>
      </div>
    </footer>
  );
}
