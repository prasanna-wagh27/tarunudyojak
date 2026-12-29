"use client";

import type { Locale } from "@tarunudyojak/shared";
import { Languages } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const names = { mr: "मराठी", en: "English" };

/** Offers the other language, for the same page. */
export function LangSwitch({ locale }: { locale: Locale }) {
  const path = usePathname();
  const other = locale === "mr" ? "en" : "mr";
  return (
    <Link
      href={path.replace(/^\/(mr|en)(?=\/|$)/, `/${other}`)}
      hrefLang={other}
      lang={other}
      className="btn btn-ghost h-9 px-3"
    >
      <Languages aria-hidden />
      {names[other]}
    </Link>
  );
}
