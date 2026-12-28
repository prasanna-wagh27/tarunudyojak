"use client";

import { type Locale, locales } from "@tarunudyojak/shared";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { dict } from "@/lib/i18n";

const names = { mr: "मराठी", en: "English" };

/** Stays on the same page and only changes the language. */
export function LangSwitch({ locale }: { locale: Locale }) {
  const path = usePathname();
  return (
    <nav aria-label={dict(locale).language} className="flex rounded-full bg-ink p-1 text-base font-semibold">
      {locales.map((l) => (
        <Link
          key={l}
          href={path.replace(/^\/(mr|en)(?=\/|$)/, `/${l}`)}
          hrefLang={l}
          lang={l}
          aria-current={l === locale ? "true" : undefined}
          className="rounded-full px-3 py-1 text-white hover:text-haldi aria-[current]:bg-haldi aria-[current]:text-ink sm:px-4"
        >
          {names[l]}
        </Link>
      ))}
    </nav>
  );
}
