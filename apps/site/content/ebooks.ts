import type { Localized } from "@tarunudyojak/shared";
import { t } from "./define";

type Ebook = {
  url: string;
  /** Rupees, as shown on Topmate. Change it here when it changes there. */
  price: number;
  title: Localized;
  blurb: Localized;
  /** The real cover, in public/ebooks. A book stays off the site until its cover is here. */
  cover?: { src: string; width: number; height: number };
};

const all: Ebook[] = [
  {
    url: "https://topmate.io/tarunudyojak/1477707",
    price: 179,
    cover: { src: "/ebooks/25-business-ideas.webp", width: 570, height: 820 },
    title: t(
      "25 business ideas in farming and food processing",
      "शेती व अन्न प्रक्रिया उद्योगातील २५ बिझनेस आयडिया",
    ),
    blurb: t(
      "Indoor saffron, banana wafers, spraying drones and more: how to start each one, what it costs, what it earns and where to sell. In Marathi.",
      "इनडोअर केसर शेती, केळीचे वेफर्स, फवारणीचे ड्रोन आणि बरंच काही. सुरुवात, खर्च, नफा आणि विक्री, सगळं सविस्तर.",
    ),
  },
  {
    url: "https://topmate.io/tarunudyojak/783470",
    price: 199,
    cover: { src: "/ebooks/olakh-udyogachi.webp", width: 557, height: 808 },
    title: t("An introduction to business", "ओळख उद्योगाची"),
    blurb: t(
      "A practical guide, from choosing a business idea to making that business succeed. In Marathi.",
      "बिझनेस आयडिया निवडण्यापासून तो बिझनेस यशस्वी करेपर्यंतचं प्रॅक्टिकल गाईड.",
    ),
  },
];

export const ebooks = all.flatMap((b) => (b.cover ? [{ ...b, cover: b.cover }] : []));
