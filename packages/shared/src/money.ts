import type { Idea, Locale } from "./idea";

const devanagari = "०१२३४५६७८९";

export function digits(text: string, locale: Locale): string {
  return locale === "mr" ? text.replace(/\d/g, (d) => devanagari[Number(d)] ?? d) : text;
}

/** 1250000 → 12,50,000. Written by hand so server and browser output always match. */
export function groupIndian(value: number): string {
  const n = Math.abs(Math.round(value)).toString();
  const head = n.slice(0, -3).replace(/\B(?=(\d{2})+$)/g, ",");
  return (value < 0 ? "−" : "") + (head ? `${head},${n.slice(-3)}` : n);
}

export function rupees(value: number, locale: Locale): string {
  const text = groupIndian(value);
  return digits(text.startsWith("−") ? `−₹${text.slice(1)}` : `₹${text}`, locale);
}

/** 480000 → ₹4.8 lakh / ₹४.८ लाख */
export function rupeesShort(value: number, locale: Locale): string {
  const lakh = value >= 100_000;
  const n = Number((value / (lakh ? 100_000 : 1000)).toFixed(2));
  const word = lakh ? { en: "lakh", mr: "लाख" }[locale] : { en: "thousand", mr: "हजार" }[locale];
  return digits(`₹${n} ${word}`, locale);
}

export const startCost = (idea: Pick<Idea, "costs">): number =>
  idea.costs.reduce((sum, c) => sum + c.amount, 0);

export function surplus(units: number, price: number, unitCost: number, fixedCost: number): number {
  return units * (price - unitCost) - fixedCost;
}

/** Units needed to cover fixed cost, or null when each sale loses money. */
export function breakEvenUnits(price: number, unitCost: number, fixedCost: number): number | null {
  return price > unitCost ? Math.ceil(fixedCost / (price - unitCost)) : null;
}
