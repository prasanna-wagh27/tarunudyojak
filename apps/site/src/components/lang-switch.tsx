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
    <nav
      aria-label={dict(locale).language}
      className="flex rounded-btn border border-line p-[3px] text-base font-semibold"
    >
      {locales.map((l) => (
        <Link
          key={l}
          href={path.replace(/^\/(mr|en)(?=\/|$)/, `/${l}`)}
          hrefLang={l}
          lang={l}
          aria-current={l === locale ? "true" : undefined}
          className="rounded-[4px] px-3 py-0.5 hover:underline underline-offset-4 aria-[current]:bg-ink aria-[current]:text-white aria-[current]:no-underline"
        >
          {names[l]}
        </Link>
      ))}
    </nav>
  );
}
