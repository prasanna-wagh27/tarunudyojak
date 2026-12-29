"use client";

import { useEffect, useRef, useState } from "react";

/** Phones only: a strip of short section names that stays on top and follows the reader. */
export function JumpBar({ items, label }: { items: [id: string, name: string][]; label: string }) {
  const [current, setCurrent] = useState(items[0]?.[0]);
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const ids = [...(list.current?.querySelectorAll("a") ?? [])].map((a) => a.hash.slice(1));
    function check() {
      const passed = ids.filter(
        (id) => (document.getElementById(id)?.getBoundingClientRect().top ?? 1) < 120,
      );
      setCurrent(passed.at(-1) ?? ids[0]);
    }
    check();
    addEventListener("scroll", check, { passive: true });
    return () => removeEventListener("scroll", check);
  }, []);

  // Keep the current name in view by moving the strip only, never the page.
  useEffect(() => {
    const link = list.current?.querySelector<HTMLElement>(`a[href="#${current}"]`);
    if (link) list.current?.scrollTo({ left: link.offsetLeft - 16, behavior: "smooth" });
  }, [current]);

  return (
    <nav aria-label={label} className="jump sticky top-0 z-30 border-y border-line bg-white lg:hidden">
      <ul ref={list} className="relative flex overflow-x-auto px-2 [scrollbar-width:none]">
        {items.map(([id, name]) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={current === id ? "location" : undefined}
              className="flex h-12 items-center border-b-[3px] border-transparent px-2.5 text-base whitespace-nowrap -outline-offset-4 aria-[current]:border-haldi aria-[current]:font-semibold"
            >
              {name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
