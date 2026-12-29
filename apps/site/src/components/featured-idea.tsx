import { digits, type Locale } from "@tarunudyojak/shared";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { dict } from "@/lib/i18n";
import { Art } from "./art";

/** The home page's lead story: the dairy brand, told through what is printed on its bottle cap. */
export function FeaturedIdea({ locale }: { locale: Locale }) {
  const f = dict(locale).featured;
  return (
    <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:pt-24">
      <div className="grid grid-cols-1 overflow-hidden rounded-tile lg:grid-cols-[1.15fr_1fr]">
        <div className="tone-ink min-w-0 p-6 sm:p-10 lg:p-14">
          <h2 className="text-[2.6rem] sm:text-6xl lg:text-7xl">
            {f.title.map((line) => (
              <span key={line} className="block last:text-haldi [html[lang=mr]_&]:leading-[1.36]">
                {line}
              </span>
            ))}
          </h2>
          <p className="mt-4 max-w-[46ch] lg:mt-6 lg:text-xl lg:leading-relaxed">{f.body}</p>
          <dl className="mt-7 grid grid-cols-[auto_auto_auto] justify-between gap-3 border-t border-white/25 pt-5 sm:gap-8 lg:mt-10">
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
            href={`/${locale}/ideas/dairy-brand`}
            className="btn mt-7 border-haldi bg-haldi text-ink hover:border-white hover:bg-white max-sm:w-full lg:mt-10"
          >
            {f.cta}
            <ArrowRight aria-hidden />
          </Link>
        </div>
        <div className="tone-haldi order-first grid grid-cols-[1.1fr_1fr] items-center gap-2 p-5 sm:p-10 lg:order-none lg:grid-cols-1 lg:content-center lg:justify-items-center lg:gap-6">
          <svg viewBox="0 0 240 240" className="w-full max-w-64" role="img" aria-label={f.cap.join(", ")}>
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
                {f.cap[0]}
              </text>
              <text x="120" y="138" fontSize="54" fill="var(--color-haldi)">
                {digits(f.cap[1] ?? "", locale)}
              </text>
              <text x="120" y="176" fontSize="24">
                {f.cap[2]}
              </text>
            </g>
          </svg>
          <Art slug="dairy-brand" className="w-full lg:max-w-80" />
        </div>
      </div>
    </section>
  );
}
