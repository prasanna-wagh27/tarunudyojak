"use client";

import type { Idea, Locale } from "@tarunudyojak/shared";
import { ArrowUpRight, Play, X } from "lucide-react";
import { useRef, useState } from "react";
import { dict } from "@/lib/i18n";
import { categoryTone } from "@/lib/tones";
import { Art } from "./art";

/** YouTube loads only after a tap, which keeps the page light on mobile data. */
export function Videos({
  idea,
  locale,
}: {
  idea: Pick<Idea, "slug" | "category" | "videos">;
  locale: Locale;
}) {
  const d = dict(locale);
  const tone = categoryTone[idea.category];
  const [playing, setPlaying] = useState<string | null>(null);
  return (
    <div className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:p-0">
      {idea.videos.map((v) => (
        <figure key={v.youtubeId} className="w-[82%] shrink-0 snap-start only:w-full sm:w-auto">
          <div className={`${tone} relative aspect-video overflow-hidden rounded-tile`}>
            {playing === v.youtubeId ? (
              <iframe
                className="absolute inset-0 size-full"
                src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}?autoplay=1&rel=0`}
                title={v.title[locale]}
                allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <button
                type="button"
                onClick={() => setPlaying(v.youtubeId)}
                aria-label={`${d.play}: ${v.title[locale]}`}
                className="group absolute inset-0 -outline-offset-4"
              >
                <Art slug={idea.slug} className="absolute top-[8%] right-0 h-[84%] w-3/5" />
                <span
                  className={`absolute bottom-4 left-4 grid size-14 place-items-center rounded-btn transition-transform group-hover:scale-110 bg-ink text-white`}
                >
                  <Play aria-hidden className="ml-1 size-7 fill-current" />
                </span>
              </button>
            )}
          </div>
          <figcaption className="mt-2 leading-snug">
            <span className="block font-semibold">{v.title[locale]}</span>
            <span className="text-base">{d.videoLang[v.language]}</span>
            {" · "}
            <a
              className="inline-flex items-center text-base underline underline-offset-4"
              href={`https://www.youtube.com/watch?v=${v.youtubeId}`}
              target="_blank"
              rel="noreferrer"
            >
              {d.openYoutube}
              <ArrowUpRight aria-hidden className="size-4" />
            </a>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export function Photos({ photos, locale }: { photos: Idea["photos"]; locale: Locale }) {
  const d = dict(locale);
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(0);
  const current = photos[open];
  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {photos.map((p, i) => (
          <li key={p.src} className={i === 0 ? "col-span-2 row-span-2" : ""}>
            <button
              type="button"
              aria-label={`${d.openPhoto}: ${p.caption[locale]}`}
              className="block size-full overflow-hidden rounded-tile"
              onClick={() => {
                setOpen(i);
                dialog.current?.showModal();
              }}
            >
              <img
                src={p.src}
                width={p.width}
                height={p.height}
                alt={p.caption[locale]}
                loading="lazy"
                className="aspect-4/3 size-full object-cover"
              />
            </button>
          </li>
        ))}
      </ul>
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: Escape already closes a native dialog */}
      <dialog
        ref={dialog}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="m-auto max-h-[92dvh] max-w-[92vw] bg-transparent text-white backdrop:bg-ink/90"
      >
        {current && (
          <figure>
            <img
              src={current.src}
              width={current.width}
              height={current.height}
              alt={current.caption[locale]}
              className="max-h-[80dvh] w-auto rounded-tile object-contain"
            />
            <figcaption className="mt-3 flex items-center justify-between gap-4">
              {current.caption[locale]}
              <button
                type="button"
                onClick={() => dialog.current?.close()}
                aria-label={d.close}
                className="rounded-btn bg-haldi p-2.5 text-ink"
              >
                <X aria-hidden />
              </button>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
