"use client";

import type { Locale } from "@tarunudyojak/shared";
import { House, IndianRupee, Landmark, Lightbulb, ListChecks } from "lucide-react";
import Link from "next/link";
import { dict } from "@/lib/i18n";
import { homeSections, useSection } from "@/lib/use-section";
import { navLabels } from "./nav-links";

const icons = { home: House, good: Lightbulb, finder: IndianRupee, schemes: Landmark, checklist: ListChecks };

/** Phone navigation, within reach of a thumb. The top navbar carries these links on wider screens. */
export function BottomBar({ locale }: { locale: Locale }) {
  const section = useSection();
  const labels = navLabels(locale);
  return (
    <nav
      aria-label={dict(locale).navLabel}
      className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-haldi bg-ink pb-[env(safe-area-inset-bottom)] text-white md:hidden"
    >
      <ul className="grid grid-cols-5">
        {homeSections.map((id) => {
          const Icon = icons[id];
          return (
            <li key={id}>
              <Link
                href={`/${locale}#${id}`}
                aria-current={section === id ? "location" : undefined}
                className="group flex flex-col items-center gap-0.5 pt-2 pb-1.5 text-sm leading-normal -outline-offset-4 aria-[current]:font-semibold aria-[current]:text-haldi"
              >
                <span className="grid h-8 w-14 place-items-center rounded-full transition-colors group-aria-[current]:bg-haldi group-aria-[current]:text-ink">
                  <Icon aria-hidden className="size-6" />
                </span>
                {labels[id]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
