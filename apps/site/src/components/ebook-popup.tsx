"use client";

import { ebooks } from "@content/ebooks";
import { type Locale, rupees } from "@tarunudyojak/shared";
import { ArrowUpRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { dict } from "@/lib/i18n";

const key = "ebook-popup-closed";
const quietDays = 7;

/**
 * A small card in the corner, shown once a reader is halfway down any page. It never covers the page
 * or takes focus, and stays away for a week after being closed or tapped.
 */
export function EbookPopup({ locale }: { locale: Locale }) {
  const d = dict(locale).ebooks;
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (Date.now() - Number(localStorage.getItem(key) ?? 0) < quietDays * 86_400_000) return;
    } catch {
      // Storage is blocked: show it, at most once per page load.
    }
    function check() {
      const page = document.documentElement;
      const ebooksInView = document.getElementById("ebooks")?.getBoundingClientRect();
      const seen = ebooksInView && ebooksInView.top < innerHeight && ebooksInView.bottom > 0;
      if (seen || scrollY < (page.scrollHeight - innerHeight) / 2 || scrollY < 300) return;
      setOpen(true);
      removeEventListener("scroll", check);
    }
    addEventListener("scroll", check, { passive: true });
    return () => removeEventListener("scroll", check);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  });

  function close() {
    setOpen(false);
    try {
      localStorage.setItem(key, String(Date.now()));
    } catch {
      // It stays closed until the next page load.
    }
  }

  if (!open || !ebooks.length) return null;
  return (
    <aside
      aria-label={d.title}
      className="popup fixed inset-x-3 bottom-[calc(5.25rem+env(safe-area-inset-bottom))] z-30 rounded-tile border border-ink bg-white p-4 shadow-[0_12px_40px_rgb(18_0_0/0.22)] md:right-6 md:bottom-6 md:left-auto md:w-96"
    >
      <p className="display pr-10 text-2xl">{d.popup}</p>
      <ul className="mt-3 grid grid-cols-2 gap-3">
        {ebooks.map((b) => (
          <li key={b.url}>
            <a href={b.url} target="_blank" rel="noreferrer" onClick={close} className="flex h-full flex-col">
              <Image
                src={b.cover.src}
                width={b.cover.width}
                height={b.cover.height}
                alt={b.title[locale]}
                unoptimized
                className="h-32 w-full rounded-[4px] bg-ink/5 object-contain md:h-40"
              />
              <span className="btn btn-dark mt-2.5 h-10 w-full px-2">
                {d.buyFor(rupees(b.price, locale))}
                <ArrowUpRight aria-hidden />
              </span>
            </a>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={close}
        aria-label={dict(locale).close}
        className="absolute top-1.5 right-1.5 grid size-11 place-items-center rounded-btn hover:bg-ink/5"
      >
        <X aria-hidden className="size-5" />
      </button>
    </aside>
  );
}
