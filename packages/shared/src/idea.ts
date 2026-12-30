import { z } from "zod";

export const locales = ["mr", "en"] as const;
export type Locale = (typeof locales)[number];

/** Every piece of public copy exists in both languages, or the build fails. */
export const localized = z.object({ en: z.string().min(1), mr: z.string().min(1) });
export type Localized = z.infer<typeof localized>;

export const schemeKeys = ["pmegp", "cmegp", "pmfme", "mudra", "nlm", "smam"] as const;
export type SchemeKey = (typeof schemeKeys)[number];

export const schemeSchema = z.object({
  key: z.enum(schemeKeys),
  name: localized,
  summary: localized,
  limit: localized,
  url: z.url(),
});
export type Scheme = z.infer<typeof schemeSchema>;

export const ideaSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  category: z.enum(["food", "farm", "service"]),
  title: localized,
  tagline: localized,
  facts: z.object({ space: localized, people: localized, firstSale: localized }),
  overview: z.array(localized).min(2),
  /** Optional brand plan: the decisions that make this idea different, one short card each. */
  plan: z.array(z.object({ title: localized, body: localized })).default([]),
  /** Optional brand kit, for ideas sold as a ready brand: menu, counter layout, loyalty card, first month. */
  kit: z
    .object({
      menu: z.array(z.object({ name: localized, note: localized, price: z.number().int().positive() })),
      menuNote: localized,
      sides: z.array(localized),
      /** What each number on the floor plan in brand-kit.tsx stands for. */
      counter: z.array(localized).length(6),
      /** Plates to buy before the next one is free. */
      loyalty: z.number().int().positive(),
      /** Paid in the first month on top of `costs`. */
      firstMonth: z.array(z.object({ item: localized, amount: z.number().int().positive() })),
      firstMonthNote: localized,
    })
    .optional(),
  /** One-time cost of starting small. The total is what the home page budget filter uses. */
  costs: z.array(z.object({ item: localized, amount: z.number().int().positive() })).min(3),
  /** Starting values for the earnings calculator. */
  earnings: z.object({
    period: z.enum(["month", "year"]),
    unit: localized,
    units: z.number().positive(),
    maxUnits: z.number().positive(),
    price: z.number().positive(),
    unitCost: z.number().nonnegative(),
    fixedCost: z.number().nonnegative(),
    note: localized,
  }),
  customers: z.array(localized).min(2),
  steps: z.array(z.object({ title: localized, body: localized })).min(4),
  licences: z.array(localized).min(1),
  risks: z.array(localized).min(2),
  schemes: z.array(z.enum(schemeKeys)),
  videos: z
    .array(
      z.object({
        youtubeId: z.string().regex(/^[\w-]{11}$/),
        title: localized,
        language: z.enum(["mr", "hi", "en"]),
      }),
    )
    .default([]),
  /** Files live in apps/site/public/ideas/<slug>/ */
  photos: z
    .array(
      z.object({
        src: z.string().startsWith("/"),
        width: z.number().int().positive(),
        height: z.number().int().positive(),
        caption: localized,
      }),
    )
    .default([]),
  /** Extra downloads. The project report and cost sheet are generated and need no entry. */
  attachments: z.array(z.object({ href: z.string().startsWith("/"), label: localized })).default([]),
});
export type Idea = z.infer<typeof ideaSchema>;
export type IdeaInput = z.input<typeof ideaSchema>;
