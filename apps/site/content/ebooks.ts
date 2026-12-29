import type { Localized } from "@tarunudyojak/shared";
import { t } from "./define";

export type EbookId = "ideas" | "start";

type Ebook = {
  url: string;
  /** Rupees, as shown on Topmate. Change it here when it changes there. */
  price: number;
  title: Localized;
  /** The real cover, in public/ebooks. */
  cover: { src: string; width: number; height: number };
};

const ebooks: Record<EbookId, Ebook> = {
  ideas: {
    url: "https://topmate.io/tarunudyojak/1477707",
    price: 179,
    cover: { src: "/ebooks/25-business-ideas.webp", width: 570, height: 820 },
    title: t(
      "25 business ideas in farming and food processing",
      "शेती व अन्न प्रक्रिया उद्योगातील २५ बिझनेस आयडिया",
    ),
  },
  start: {
    url: "https://topmate.io/tarunudyojak/783470",
    price: 199,
    cover: { src: "/ebooks/olakh-udyogachi.webp", width: 557, height: 808 },
    title: t("An introduction to business", "ओळख उद्योगाची"),
  },
};

export const ebook = (id: EbookId) => ebooks[id];
