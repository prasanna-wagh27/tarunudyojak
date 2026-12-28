"use client";

import type { Locale } from "@tarunudyojak/shared";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { dict } from "@/lib/i18n";

/** Stays on the same page and only changes the language. */
export function LangSwitch({ locale }: { locale: Locale }) {
  const other = locale === "mr" ? "en" : "mr";
  const path = usePathname().replace(/^\/(mr|en)(?=\/|$)/, `/${other}`);
  return (
    <Link
      href={path}
      hrefLang={other}
      lang={other}
      className="rounded-full bg-ink px-5 py-2 font-semibold text-haldi hover:bg-white hover:text-ink"
    >
      {dict(locale).switchTo}
    </Link>
  );
}
