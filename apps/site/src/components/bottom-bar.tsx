"use client";

import type { Locale } from "@tarunudyojak/shared";
import { House, IndianRupee, Landmark, Lightbulb, ListChecks } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { dict } from "@/lib/i18n";
import { currentPage, pageHref, pageKeys, pageLabels } from "@/lib/pages";

const icons = { home: House, ideas: Lightbulb, budget: IndianRupee, schemes: Landmark, prepare: ListChecks };

/** Phone navigation, within reach of a thumb. The top navbar carries these links on wider screens. */
export function BottomBar({ locale }: { locale: Locale }) {
  const current = currentPage(usePathname());
  const labels = pageLabels(locale);
  return (
    <nav
      aria-label={dict(locale).navLabel}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <ul className="grid grid-cols-5">
        {pageKeys.map((key) => {
          const Icon = icons[key];
          return (
            <li key={key}>
              <Link
                href={pageHref(locale, key)}
                aria-current={current === key ? "page" : undefined}
                className="group flex flex-col items-center gap-0.5 pt-2 pb-1.5 text-sm leading-normal -outline-offset-4 aria-[current]:font-semibold"
              >
                <span className="grid h-8 w-12 place-items-center rounded-btn transition-colors group-aria-[current]:bg-haldi">
                  <Icon aria-hidden className="size-6" />
                </span>
                {labels[key]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
