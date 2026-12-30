import { digits, type Idea, type Locale, rupees, startCost } from "@tarunudyojak/shared";
import { Fragment } from "react";
import { dict } from "@/lib/i18n";
import { VaafLogo } from "./vaaf-logo";

type Kit = NonNullable<Idea["kit"]>;

export function MenuBoard({ kit, locale }: { kit: Kit; locale: Locale }) {
  const d = dict(locale).kit;
  return (
    <div>
      <div className="tone-ink rounded-tile p-5 sm:p-8">
        <ul className="divide-y divide-white/25">
          {kit.menu.map((m) => (
            <li key={m.name.en} className="flex items-baseline justify-between gap-5 py-4 first:pt-0">
              <span>
                <span className="display block text-2xl lg:text-3xl">{m.name[locale]}</span>
                <span className="mt-1 block text-base">{digits(m.note[locale], locale)}</span>
              </span>
              <span className="display text-2xl whitespace-nowrap text-haldi lg:text-3xl">
                {rupees(m.price, locale)}
              </span>
            </li>
          ))}
        </ul>
        <p className="border-t border-white/25 pt-4">
          <span className="font-semibold text-haldi">{d.sides}: </span>
          {kit.sides.map((s) => s[locale]).join(", ")}
        </p>
      </div>
      <p className="mt-4 text-base">{digits(kit.menuNote[locale], locale)}</p>
    </div>
  );
}

/** Floor plan at 40 units a foot: 10 ft along the street, 8 ft deep. Numbers match `kit.counter`. */
const zones: [x: number, y: number, w: number, h: number, fill: string][] = [
  [0, 240, 220, 80, "var(--color-haldi)"],
  [220, 240, 180, 80, "var(--color-haldi)"],
  [0, 0, 130, 80, "#fff"],
  [138, 0, 166, 80, "#fff"],
  [312, 0, 88, 88, "#fff"],
  [0, 96, 64, 72, "#fff"],
];

export function CounterPlan({ kit, locale }: { kit: Kit; locale: Locale }) {
  const d = dict(locale).kit;
  const label = { textAnchor: "middle", fontSize: 22, fill: "var(--color-ink)" } as const;
  return (
    <div className="tone-sky grid items-center gap-6 rounded-tile p-5 sm:p-8 md:grid-cols-[1.25fr_1fr] md:gap-10">
      <svg viewBox="-46 -34 470 424" className="w-full" role="img" aria-label={d.planLabel}>
        <text x="200" y="-14" {...label}>
          {digits(d.width, locale)}
        </text>
        <text transform="translate(-22 160) rotate(-90)" {...label}>
          {digits(d.depth, locale)}
        </text>
        {zones.map(([x, y, w, h, fill], i) => (
          <g key={`${x}-${y}`}>
            <rect x={x} y={y} width={w} height={h} fill={fill} stroke="var(--color-ink)" strokeWidth="3" />
            <circle cx={x + w / 2} cy={y + h / 2} r="19" fill="var(--color-ink)" />
            <text
              x={x + w / 2}
              y={y + h / 2 + 8}
              textAnchor="middle"
              fontSize="23"
              fill="#fff"
              style={{ fontFamily: "var(--font-display)", fontWeight: 750 }}
            >
              {digits(String(i + 1), locale)}
            </text>
          </g>
        ))}
        <path
          d="M400 120V0H0v320h400V200"
          fill="none"
          stroke="var(--color-ink)"
          strokeWidth="8"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <path d="M400 200h-72a80 80 0 0 1 72-80" fill="none" stroke="var(--color-ink)" strokeWidth="2.5" />
        <text x="176" y="196" {...label}>
          {d.stand}
        </text>
        <text x="294" y="160" {...label}>
          {d.door}
        </text>
        <path d="M4 320h212" stroke="#fff" strokeWidth="4" strokeDasharray="14 8" />
        <text x="200" y="364" {...label} fontWeight="600">
          {d.street}
        </text>
      </svg>
      <ol className="space-y-3">
        {kit.counter.map((c, i) => (
          <li key={c.en} className="flex items-start gap-3 leading-snug">
            <span
              aria-hidden
              className="display grid size-7 shrink-0 place-items-center rounded-full bg-ink text-lg text-white"
            >
              {digits(String(i + 1), locale)}
            </span>
            <span className="pt-0.5">{c[locale]}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function LoyaltyCard({ kit, locale }: { kit: Kit; locale: Locale }) {
  const d = dict(locale).kit;
  return (
    <div>
      <div className="tone-haldi max-w-xl rounded-tile p-5 sm:p-8">
        <div className="flex items-center justify-between gap-4">
          <p className="display text-2xl sm:text-4xl">
            {d.cardLine.map((line) => (
              <span key={line} className="block">
                {digits(line, locale)}
              </span>
            ))}
          </p>
          <VaafLogo className="w-24 shrink-0 sm:w-36" />
        </div>
        <ul aria-hidden className="mt-6 grid grid-cols-4 gap-2.5 sm:gap-4">
          {Array.from({ length: kit.loyalty }, (_, i) => String(i + 1)).map((n) => (
            <li
              key={n}
              className="display grid aspect-square place-items-center rounded-full border-2 border-dashed border-ink text-2xl sm:text-3xl"
            >
              {digits(n, locale)}
            </li>
          ))}
          <li className="display grid aspect-square place-items-center rounded-full bg-ink text-xl text-haldi sm:text-3xl">
            {d.free}
          </li>
        </ul>
      </div>
      <p className="mt-4 max-w-[62ch]">{digits(d.cardNote, locale)}</p>
    </div>
  );
}

export function FirstMonth({ idea, kit, locale }: { idea: Idea; kit: Kit; locale: Locale }) {
  const d = dict(locale);
  const setup = startCost(idea);
  const rows = [{ name: d.kit.setup, amount: setup }].concat(
    kit.firstMonth.map((r) => ({ name: r.item[locale], amount: r.amount })),
  );
  return (
    <div>
      <dl className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-3">
        {rows.map((r) => (
          <Fragment key={r.name}>
            <dt>{r.name}</dt>
            <dd className="text-right font-semibold tabular-nums">{rupees(r.amount, locale)}</dd>
          </Fragment>
        ))}
        <dt className="display border-t-2 border-ink pt-4 text-2xl">{d.total}</dt>
        <dd className="display -ml-6 border-t-2 border-ink pt-4 pl-6 text-right text-2xl">
          {rupees(
            rows.reduce((sum, r) => sum + r.amount, 0),
            locale,
          )}
        </dd>
      </dl>
      <p className="mt-4 text-base">{digits(kit.firstMonthNote[locale], locale)}</p>
    </div>
  );
}
