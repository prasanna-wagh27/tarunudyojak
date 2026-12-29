import { rupeesShort } from "@tarunudyojak/shared";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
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
      <GoodIdeas locale={lang} />

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24">
        <div className="tone-haldi rounded-tile p-6 sm:p-10 lg:p-12">
          <h2 className="text-4xl lg:text-6xl">{d.amountTitle}</h2>
          <p className="mt-3 text-xl">{d.amountIntro}</p>
          <ul className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
            {budgets.map((amount) => (
              <li key={amount} className="last:col-span-2 sm:last:col-span-1">
                <Link
                  href={`${pageHref(lang, "budget")}?amount=${amount}`}
                  className="display flex min-h-16 items-center justify-center rounded-btn bg-white px-2 pt-1 text-center text-xl transition-colors hover:bg-ink hover:text-white"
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
              className="flex items-start justify-between gap-6 rounded-tile border border-line p-6 transition-colors hover:border-ink sm:p-8"
            >
              <h2 className="max-w-[16em] text-2xl lg:text-3xl">{title}</h2>
              <span className="chip">
                <ArrowUpRight aria-hidden className="size-5" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
