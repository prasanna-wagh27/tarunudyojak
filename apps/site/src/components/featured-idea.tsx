import { digits, type Locale } from "@tarunudyojak/shared";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { dict } from "@/lib/i18n";
import { Art } from "./art";
import { VaafLogo } from "./vaaf-logo";

type Story = {
  title: string[];
  body: string;
  sums: { value: string; label: string }[];
  cta: string;
};

/** The home page's lead stories, newest first. The colours swap so the two read as a pair. */
export function FeaturedIdeas({ locale }: { locale: Locale }) {
  const d = dict(locale);
  return (
    <section className="mx-auto max-w-7xl space-y-3 px-4 pt-14 sm:px-6 lg:pt-24">
      <Feature slug="momo-brand" story={d.featuredMomo} locale={locale}>
        <VaafLogo className="w-full max-w-64 text-haldi" />
      </Feature>
      <Feature slug="dairy-brand" story={d.featured} locale={locale} dark>
        <BottleCap cap={d.featured.cap} locale={locale} />
      </Feature>
    </section>
  );
}

function Feature({
  slug,
  story: f,
  locale,
  dark = false,
  children,
}: {
  slug: string;
  story: Story;
  locale: Locale;
  dark?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 overflow-hidden rounded-tile lg:grid-cols-[1.15fr_1fr]">
      <div className={`${dark ? "tone-ink" : "tone-haldi"} min-w-0 p-6 sm:p-10 lg:p-14`}>
        <h2 className="text-[2.6rem] sm:text-6xl lg:text-7xl">
          {f.title.map((line) => (
            <span
              key={line}
              className={`block [html[lang=mr]_&]:leading-[1.36] ${dark ? "last:text-haldi" : ""}`}
            >
              {line}
            </span>
          ))}
        </h2>
        <p className="mt-4 max-w-[46ch] lg:mt-6 lg:text-xl lg:leading-relaxed">{f.body}</p>
        <dl className="mt-7 grid grid-cols-[auto_auto_auto] justify-between gap-3 border-t border-current/25 pt-5 sm:gap-8 lg:mt-10">
          {f.sums.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-base leading-snug">{label}</dt>
              <dd className="display text-[1.375rem] whitespace-nowrap min-[375px]:text-[1.625rem] sm:text-4xl">
                {digits(value, locale)}
              </dd>
            </div>
          ))}
        </dl>
        <Link
          href={`/${locale}/ideas/${slug}`}
          className={`btn mt-7 max-sm:w-full lg:mt-10 ${dark ? "border-haldi bg-haldi text-ink hover:border-white hover:bg-white" : "btn-dark"}`}
        >
          {f.cta}
          <ArrowRight aria-hidden />
        </Link>
      </div>
      <div
        className={`${dark ? "tone-haldi" : "tone-ink"} order-first grid grid-cols-[1.1fr_1fr] items-center gap-2 p-5 sm:p-10 lg:order-none lg:grid-cols-1 lg:content-center lg:justify-items-center lg:gap-6`}
      >
        {children}
        <Art slug={slug} className="w-full lg:max-w-80" />
      </div>
    </div>
  );
}

/** What the dairy brand prints on every bottle. */
function BottleCap({ cap, locale }: { cap: string[]; locale: Locale }) {
  return (
    <svg viewBox="0 0 240 240" className="w-full max-w-64" role="img" aria-label={cap.join(", ")}>
      <circle
        cx="120"
        cy="120"
        r="110"
        fill="none"
        stroke="var(--color-ink)"
        strokeWidth="14"
        strokeDasharray="9 5.4"
      />
      <circle cx="120" cy="120" r="105" fill="var(--color-ink)" />
      <circle cx="120" cy="120" r="92" fill="none" stroke="var(--color-haldi)" strokeWidth="2.5" />
      <g textAnchor="middle" fill="#fff" style={{ fontFamily: "var(--font-display)", fontWeight: 750 }}>
        <text x="120" y="82" fontSize="21">
          {cap[0]}
        </text>
        <text x="120" y="138" fontSize="54" fill="var(--color-haldi)">
          {digits(cap[1] ?? "", locale)}
        </text>
        <text x="120" y="176" fontSize="24">
          {cap[2]}
        </text>
      </g>
    </svg>
  );
}
