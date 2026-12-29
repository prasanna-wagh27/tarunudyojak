"use client";

import {
  breakEvenUnits,
  digits,
  groupIndian,
  type Idea,
  type Locale,
  rupees,
  surplus,
} from "@tarunudyojak/shared";
import { type CSSProperties, useId, useState } from "react";
import { dict } from "@/lib/i18n";

export function Calculator({ earnings: e, locale }: { earnings: Idea["earnings"]; locale: Locale }) {
  const d = dict(locale);
  const [units, setUnits] = useState(e.units);
  const [price, setPrice] = useState(e.price);
  const [unitCost, setUnitCost] = useState(e.unitCost);
  const [fixed, setFixed] = useState(e.fixedCost);
  const left = surplus(units, price, unitCost, fixed);
  const even = breakEvenUnits(price, unitCost, fixed);
  const count = (n: number) => digits(groupIndian(n), locale);

  return (
    <div className="tone-ink grid gap-6 rounded-tile p-5 sm:p-8 md:grid-cols-[1.2fr_1fr] md:gap-10">
      <div className="space-y-4 max-md:order-2">
        <Slider
          label={e.unit[locale]}
          value={units}
          text={count(units)}
          max={e.maxUnits}
          step={stepFor(e.maxUnits)}
          onChange={setUnits}
        />
        <Slider
          label={d.price}
          value={price}
          text={rupees(price, locale)}
          max={e.price * 2}
          step={stepFor(e.price * 2)}
          onChange={setPrice}
        />
        <Slider
          label={d.unitCost}
          value={unitCost}
          text={rupees(unitCost, locale)}
          max={e.price * 2}
          step={stepFor(e.price * 2)}
          onChange={setUnitCost}
        />
        <Slider
          label={d.fixedCost[e.period]}
          value={fixed}
          text={rupees(fixed, locale)}
          max={e.fixedCost * 3}
          step={500}
          onChange={setFixed}
        />
      </div>
      <div className="flex flex-col max-md:contents">
        <output aria-live="polite" className="block max-md:order-1">
          <span className="block">{left < 0 ? d.loss[e.period] : d.left[e.period]}</span>
          <span
            className={`display block text-5xl tabular-nums lg:text-6xl ${left < 0 ? "text-white" : "text-haldi"}`}
          >
            {rupees(Math.abs(left), locale)}
          </span>
        </output>
        <dl className="max-md:order-3 md:mt-6 space-y-2 border-t border-white/25 pt-4">
          <Row k={d.sales} v={rupees(units * price, locale)} />
          <Row k={d.running} v={rupees(units * unitCost + fixed, locale)} />
          <Row k={d.breakEven} v={even === null ? d.never : count(even)} />
        </dl>
        <p className="max-md:order-4 md:mt-auto md:pt-6 text-base leading-relaxed">
          {e.note[locale]} {d.beforeTax}
        </p>
      </div>
    </div>
  );
}

const stepFor = (max: number) => (max >= 2000 ? 50 : max >= 400 ? 10 : 1);

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt>{k}</dt>
      <dd className="text-right font-semibold tabular-nums">{v}</dd>
    </div>
  );
}

function Slider(p: {
  label: string;
  value: number;
  text: string;
  max: number;
  step: number;
  onChange: (n: number) => void;
}) {
  const id = useId();
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id}>{p.label}</label>
        <span className="font-semibold tabular-nums">{p.text}</span>
      </div>
      <input
        id={id}
        type="range"
        className="range block text-haldi"
        min={0}
        max={p.max}
        step={p.step}
        value={p.value}
        aria-valuetext={p.text}
        onChange={(e) => p.onChange(Number(e.target.value))}
        style={{ "--fill": `${(p.value / p.max) * 100}%`, "--thumb": "var(--color-ink)" } as CSSProperties}
      />
    </div>
  );
}
