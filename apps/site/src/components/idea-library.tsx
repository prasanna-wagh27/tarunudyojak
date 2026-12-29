"use client";

import { bento, type Idea, type Locale } from "@tarunudyojak/shared";
import { useState } from "react";
import { dict } from "@/lib/i18n";
import { type CardIdea, IdeaCard } from "./idea-card";

const kinds = ["all", "food", "farm", "service"] as const;

export function IdeaLibrary({ ideas, locale }: { ideas: CardIdea[]; locale: Locale }) {
  const d = dict(locale);
  const [kind, setKind] = useState<"all" | Idea["category"]>("all");
  const shown = ideas.filter((i) => kind === "all" || i.category === kind);
  const tiles = bento(shown.length);
  return (
    <>
      <fieldset className="mb-6 flex flex-wrap gap-1.5 sm:gap-2">
        <legend className="sr-only">{d.filter}</legend>
        {kinds.map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={kind === k}
            onClick={() => setKind(k)}
            className={`btn max-sm:px-3.5 ${kind === k ? "btn-dark" : "btn-ghost"}`}
          >
            {k !== "all" && (
              <span
                aria-hidden
                className={`size-3 rounded-[3px] border border-ink/20 ${{ food: "bg-haldi", farm: "bg-leaf", service: "bg-sky" }[k]}`}
              />
            )}
            {k === "all" ? d.all : d.category[k]}
          </button>
        ))}
      </fieldset>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:auto-rows-[minmax(20rem,auto)] lg:grid-cols-4">
        {shown.map((idea, i) => (
          <IdeaCard key={idea.slug} idea={idea} locale={locale} tile={tiles[i] ?? "small"} />
        ))}
      </div>
    </>
  );
}
