import { digits, type Locale } from "@tarunudyojak/shared";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { dict } from "@/lib/i18n";
import { Art } from "./art";

type Slug = keyof ReturnType<typeof dict>["featured"];

/** Each story is told through its one clever object: a tagged glass of tarri, a printed bottle cap. */
const scenes = {
  "misal-brand": { tone: "tone-chilli", Scene: TarriGlass },
  "dairy-brand": { tone: "tone-haldi", Scene: BottleCap },
};

/** A large home page story for one idea. */
export function FeaturedIdea({ slug, locale, className }: { slug: Slug; locale: Locale; className: string }) {
  const f = dict(locale).featured[slug];
  const { tone, Scene } = scenes[slug];
  return (
    <section className={`mx-auto max-w-7xl px-4 sm:px-6 ${className}`}>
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
            href={`/${locale}/ideas/${slug}`}
            className="btn mt-7 border-haldi bg-haldi text-ink hover:border-white hover:bg-white max-sm:w-full lg:mt-10"
          >
            {f.cta}
            <ArrowRight aria-hidden />
          </Link>
        </div>
        <div className={`${tone} order-first grid items-center p-5 sm:p-10 lg:order-none`}>
          <Scene text={f.scene.map((line) => digits(line, locale))} />
        </div>
      </div>
    </section>
  );
}

const lettering = { fontFamily: "var(--font-display)", fontWeight: 750 };

/** A small steel glass of extra tarri, with the tag friends photograph. */
function TarriGlass({ text }: { text: string[] }) {
  return (
    <svg
      viewBox="0 0 400 290"
      className="mx-auto w-full max-w-md lg:max-w-none"
      role="img"
      aria-label={text.join(" ")}
    >
      <g fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round">
        <path d="M58 62q-12-14 0-28t0-28M86 62q-12-14 0-28t0-28M114 62q-12-14 0-28t0-28" />
      </g>
      <path d="M14 96h144l-14 174q-1 12-13 12H41q-12 0-13-12z" fill="var(--color-sky)" />
      <path d="M36 128h18l9 138H47z" fill="#fff" />
      <path d="M17 132h138M19 146h134M24 222h124M25 236h122" stroke="var(--color-ink)" strokeWidth="4" />
      <ellipse cx="86" cy="96" rx="74" ry="21" fill="#fff" />
      <ellipse cx="86" cy="97" rx="64" ry="15" fill="var(--color-ink)" />
      <ellipse cx="86" cy="99" rx="60" ry="12" fill="var(--color-chilli)" />
      <g fill="var(--color-haldi)">
        <ellipse cx="62" cy="98" rx="11" ry="3.5" />
        <ellipse cx="98" cy="103" rx="15" ry="4" />
        <ellipse cx="112" cy="94" rx="8" ry="2.5" />
      </g>
      <path
        d="M150 108Q176 92 190 128"
        fill="none"
        stroke="var(--color-ink)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <g transform="rotate(-4 280 170)">
        <path
          d="M196 84h186q12 0 12 12v164q0 12-12 12H196q-5 0-9-4l-17-18q-4-4-4-10V120q0-6 4-10l17-22q4-4 9-4z"
          fill="var(--color-haldi)"
        />
        <circle cx="188" cy="128" r="7" fill="var(--color-chilli)" />
        <g fill="var(--color-ink)" style={lettering}>
          <text x="208" y="128" fontSize="41">
            {text[0]}
          </text>
          <text x="208" y="172" fontSize="41">
            {text[1]}
          </text>
          <text x="208" y="214" fontSize="30">
            {text[2]}
          </text>
          <text x="208" y="246" fontSize="30">
            {text[3]}
          </text>
        </g>
      </g>
    </svg>
  );
}

/** The dairy's bottle cap: when the milk was drawn, and where. */
function BottleCap({ text }: { text: string[] }) {
  return (
    <div className="grid grid-cols-[1.1fr_1fr] items-center gap-2 lg:grid-cols-1 lg:justify-items-center lg:gap-6">
      <svg viewBox="0 0 240 240" className="w-full max-w-64" role="img" aria-label={text.join(", ")}>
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
        <g textAnchor="middle" fill="#fff" style={lettering}>
          <text x="120" y="82" fontSize="21">
            {text[0]}
          </text>
          <text x="120" y="138" fontSize="54" fill="var(--color-haldi)">
            {text[1]}
          </text>
          <text x="120" y="176" fontSize="24">
            {text[2]}
          </text>
        </g>
      </svg>
      <Art slug="dairy-brand" className="w-full lg:max-w-80" />
    </div>
  );
}
