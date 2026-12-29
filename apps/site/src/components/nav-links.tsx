"use client";

import type { Locale } from "@tarunudyojak/shared";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { dict } from "@/lib/i18n";
import { currentPage, pageHref, pageKeys, pageLabels } from "@/lib/pages";

export function NavLinks({ locale }: { locale: Locale }) {
  const current = currentPage(usePathname());
  const labels = pageLabels(locale);
  return (
    <nav aria-label={dict(locale).navLabel} className="hidden h-full md:block">
      <ul className="flex h-full gap-1 lg:gap-3">
        {pageKeys.map((key) => (
          <li key={key}>
            <Link
              href={pageHref(locale, key)}
              aria-current={current === key ? "page" : undefined}
              className="flex h-full items-center border-y-[3px] border-transparent px-3 font-semibold hover:border-b-line aria-[current]:border-b-haldi"
            >
              {labels[key]}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
