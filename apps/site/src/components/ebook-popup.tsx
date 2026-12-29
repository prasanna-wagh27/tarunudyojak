"use client";

import { ebook } from "@content/ebooks";
import { type Locale, rupees } from "@tarunudyojak/shared";
import { ArrowUpRight, X } from "lucide-react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { dict } from "@/lib/i18n";
import { currentPage } from "@/lib/pages";

const key = "ebook-popup-closed";
const quietDays = 7;

/**
 * One book in a small corner card, once a reader is halfway down a page. It never takes focus and stays
 * away for a week after being closed or tapped. Idea articles and the preparation page don't get it:
 * they offer a book in the text, and nothing should cover what someone is reading.
 */
export function EbookPopup({ locale }: { locale: Locale }) {
  const d = dict(locale).ebooks;
  const path = usePathname();
  const reading = /\/ideas\/.|\/prepare/.test(path);
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === path && !reading;

  useEffect(() => {
    if (reading) return;
    try {
      if (Date.now() - Number(localStorage.getItem(key) ?? 0) < quietDays * 86_400_000) return;
    } catch {
      // Storage is blocked: show it, at most once per page.
    }
    function check() {
      const page = document.documentElement;
      if (scrollY < (page.scrollHeight - innerHeight) / 2 || scrollY < 300) return;
      const offered = [...document.querySelectorAll("[data-ebook]")].some((el) => {
        const r = el.getBoundingClientRect();
        return r.top < innerHeight && r.bottom > 0;
      });
      if (offered) return;
      setOpenOn(path);
      removeEventListener("scroll", check);
    }
    addEventListener("scroll", check, { passive: true });
    return () => removeEventListener("scroll", check);
  }, [path, reading]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  });

  function close() {
    setOpenOn(null);
    try {
      localStorage.setItem(key, String(Date.now()));
    } catch {
      // It stays closed until the next page.
    }
  }

  if (!open) return null;
  const forSchemes = currentPage(path) === "schemes";
  const b = ebook(forSchemes ? "start" : "ideas");
  return (
    <aside
      aria-label={d.title}
      className="popup fixed inset-x-3 bottom-[calc(5.25rem+env(safe-area-inset-bottom))] z-30 rounded-tile border border-ink bg-white p-4 shadow-[0_12px_40px_rgb(18_0_0/0.22)] md:right-6 md:bottom-6 md:left-auto md:w-96"
    >
      <a href={b.url} target="_blank" rel="noreferrer" onClick={close} className="flex gap-4">
        <Image
          src={b.cover.src}
          width={b.cover.width}
          height={b.cover.height}
          alt={b.title[locale]}
          unoptimized
          className="h-auto w-24 shrink-0 self-start rounded-[4px] border border-line md:w-28"
        />
        <span className="flex min-w-0 flex-1 flex-col items-start">
          <span className="display block pr-8 text-[1.375rem]">{forSchemes ? d.startAsk : d.ideasAsk}</span>
          <span className="btn btn-dark mt-auto h-10 px-3.5">
            {d.buyFor(rupees(b.price, locale))}
            <ArrowUpRight aria-hidden />
          </span>
        </span>
      </a>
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
