import { rupeesShort } from "@tarunudyojak/shared";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Ebooks } from "@/components/ebooks";
import { FeaturedIdea } from "@/components/featured-idea";
import { GoodIdeas } from "@/components/good-ideas";
import { Landing } from "@/components/landing";
import { budgets } from "@/lib/budgets";
import { dict, isLocale } from "@/lib/i18n";
import { pageHref } from "@/lib/pages";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = dict(lang);
  return (
    <>
      <Landing locale={lang} />
      <FeaturedIdea slug="misal-brand" locale={lang} className="pt-14 lg:pt-24" />
      <GoodIdeas locale={lang} />
      <FeaturedIdea slug="dairy-brand" locale={lang} className="pb-14 lg:pb-24" />

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:pb-24">
        <div className="tone-haldi rounded-tile p-5 sm:p-10 lg:p-12">
          <h2 className="text-[2rem] lg:text-6xl">{d.amountTitle}</h2>
          <p className="mt-2 lg:mt-4 lg:text-xl">{d.amountIntro}</p>
          <ul className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
            {budgets
              .filter((amount) => amount !== 150_000)
              .map((amount) => (
                <li key={amount}>
                  <Link
                    href={`${pageHref(lang, "budget")}?amount=${amount}`}
                    className="display flex h-14 items-center justify-center rounded-btn bg-white text-xl transition-colors hover:bg-ink hover:text-white"
                  >
                    {rupeesShort(amount, lang)}
                  </Link>
                </li>
              ))}
          </ul>
        </div>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          {(
            [
              ["schemes", d.schemesTeaser],
              ["prepare", d.prepareTeaser],
            ] as const
          ).map(([key, title]) => (
            <Link
              key={key}
              href={pageHref(lang, key)}
              className="tile flex h-full items-center justify-between gap-6 p-5 sm:p-8"
            >
              <h2 className="max-w-[16em] text-2xl lg:text-3xl">{title}</h2>
              <ArrowUpRight aria-hidden className="go" />
            </Link>
          ))}
        </div>
      </section>

      <Ebooks locale={lang} />
    </>
  );
}
