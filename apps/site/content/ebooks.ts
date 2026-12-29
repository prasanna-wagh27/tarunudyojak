import type { Localized } from "@tarunudyojak/shared";
import { t } from "./define";

type Ebook = {
  url: string;
  title: Localized;
  blurb: Localized;
  /** The real cover, in public/ebooks. A book stays off the site until its cover is here. */
  cover?: { src: string; width: number; height: number };
};

const all: Ebook[] = [
  {
    url: "https://topmate.io/tarunudyojak/1477707",
    title: t(
      "25 business ideas in farming and food processing",
      "शेती व अन्न प्रक्रिया उद्योगातील २५ बिझनेस आयडिया",
    ),
    blurb: t(
      "From indoor saffron to banana chips and drone spraying, with registration, licences and government schemes. In Marathi.",
      "घरातली केशर शेती, केळी चिप्स ते ड्रोन फवारणी. सोबत नोंदणी, परवाने आणि सरकारी योजना.",
    ),
  },
  {
    url: "https://topmate.io/tarunudyojak/783470",
    title: t("An introduction to business", "ओळख उद्योगाची"),
    blurb: t(
      "How to find an idea, raise money, register the business and price what you sell. In Marathi.",
      "आयडिया कशी शोधायची, भांडवल कसं उभं करायचं, नोंदणी आणि किंमत कशी ठरवायची.",
    ),
  },
];

export const ebooks = all.flatMap((b) => (b.cover ? [{ ...b, cover: b.cover }] : []));
