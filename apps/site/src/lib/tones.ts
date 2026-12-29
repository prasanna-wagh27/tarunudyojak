import type { Idea } from "@tarunudyojak/shared";

/** One colour per kind of business, used wherever an idea appears. */
export const categoryTone: Record<Idea["category"], string> = {
  food: "tone-haldi",
  farm: "tone-leaf",
  service: "tone-sky",
};
