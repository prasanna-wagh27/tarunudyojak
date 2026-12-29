"use client";

import { digits, type Locale } from "@tarunudyojak/shared";
import { useEffect, useState } from "react";
import { dict } from "@/lib/i18n";

const key = "documents-ready";

export function DocumentList({ locale }: { locale: Locale }) {
  const d = dict(locale);
  const [ready, setReady] = useState<number[]>([]);

  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
      if (Array.isArray(saved)) setReady(saved.filter((n) => Number.isInteger(n) && n >= 0 && n < 10));
    } catch {
      // Storage is blocked or unreadable: start with an empty list.
    }
  }, []);

  function toggle(i: number) {
    const next = ready.includes(i) ? ready.filter((n) => n !== i) : [...ready, i];
    setReady(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      // The list still works for this visit.
    }
  }

  const count = (n: number) => digits(String(n), locale);
  return (
    <section className="tone-leaf mt-3 grid gap-8 rounded-tile p-6 sm:p-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
      <div>
        <h2 className="text-4xl lg:text-5xl">{d.docsTitle}</h2>
        <p className="mt-4 max-w-[44ch]">{d.docsIntro}</p>
        <p aria-live="polite" className="display mt-6 text-3xl text-haldi">
          {d.docsDone(count(ready.length), count(d.docs.length))}
        </p>
      </div>
      <ul className="divide-y divide-white/25">
        {d.docs.map((doc, i) => (
          <li key={doc}>
            <label className="flex min-h-13 cursor-pointer items-center gap-4 py-2">
              <input
                type="checkbox"
                checked={ready.includes(i)}
                onChange={() => toggle(i)}
                className="size-6 shrink-0 accent-haldi"
              />
              {doc}
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}
