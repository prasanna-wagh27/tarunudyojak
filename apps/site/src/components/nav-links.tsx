"use client";

import type { Locale } from "@tarunudyojak/shared";
import Link from "next/link";
import { dict } from "@/lib/i18n";
import { homeSections, useSection } from "@/lib/use-section";

export const navLabels = (locale: Locale) => {
  const d = dict(locale);
  return {
    home: d.navHome,
    good: d.navGood,
    finder: d.navFinder,
    schemes: d.navSchemes,
    checklist: d.navChecklist,
  };
};

export function NavLinks({ locale }: { locale: Locale }) {
  const section = useSection();
  const labels = navLabels(locale);
  return (
    <nav aria-label={dict(locale).navLabel} className="hidden h-full md:block">
      <ul className="flex h-full gap-1 lg:gap-3">
        {homeSections.map((id) => (
          <li key={id}>
            <Link
              href={`/${locale}#${id}`}
              aria-current={section === id ? "location" : undefined}
              className="flex h-full items-center border-y-4 border-transparent px-3 font-semibold hover:border-b-ink/30 aria-[current]:border-b-ink"
            >
              {labels[id]}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
