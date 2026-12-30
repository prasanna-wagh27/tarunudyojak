import { ideas, schemes } from "@content/index";
import {
  digits,
  type Localized,
  locales,
  rupees,
  rupeesShort,
  startCost,
  surplus,
} from "@tarunudyojak/shared";
import { ArrowLeft, Download, Share2 } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment, type ReactNode } from "react";
import { Art } from "@/components/art";
import { CounterPlan, FirstMonth, LoyaltyCard, MenuBoard } from "@/components/brand-kit";
import { Calculator } from "@/components/calculator";
import { EbookOffer } from "@/components/ebook-offer";
import { IdeaCard, toCard } from "@/components/idea-card";
import { JumpBar } from "@/components/jump-bar";
import { Photos, Videos } from "@/components/media";
import { SchemeList } from "@/components/scheme-list";
import { dict, isLocale, siteUrl } from "@/lib/i18n";
import { categoryTone } from "@/lib/tones";

type Props = { params: Promise<{ lang: string; slug: string }> };

export const generateStaticParams = () =>
  locales.flatMap((lang) => ideas.map(({ slug }) => ({ lang, slug })));

async function load(params: Props["params"]) {
  const { lang, slug } = await params;
  const idea = ideas.find((i) => i.slug === slug);
  if (!isLocale(lang) || !idea) notFound();
  return { lang, idea };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, idea } = await load(params);
  const path = `/ideas/${idea.slug}`;
  const title = idea.title[lang];
  const description = idea.tagline[lang];
  return {
    title,
    description,
    alternates: {
      canonical: `/${lang}${path}`,
      languages: { mr: `/mr${path}`, en: `/en${path}`, "x-default": `/mr${path}` },
    },
    openGraph: {
      type: "article",
      title,
      description,
      images: [{ url: `/og/${idea.slug}-${lang}.png`, width: 1200, height: 630 }],
    },
  };
}

export default async function IdeaPage({ params }: Props) {
  const { lang, idea } = await load(params);
  const d = dict(lang);
  const cost = startCost(idea);
  const e = idea.earnings;
  const largest = Math.max(...idea.costs.map((c) => c.amount));
  const url = `${siteUrl}/${lang}/ideas/${idea.slug}`;
  const base = `/ideas/${idea.slug}`;
  const similar = ideas
    .filter((i) => i.slug !== idea.slug)
    .sort((a, b) => Math.abs(startCost(a) - cost) - Math.abs(startCost(b) - cost))
    .slice(0, 3)
    .map(toCard);
  const funding = schemes.filter((s) => idea.schemes.includes(s.key));

  const sections: [id: string, title: string, body: ReactNode][] = [
    [
      "overview",
      d.overview,
      <div key="o" className="max-w-[62ch] space-y-4 lg:text-xl lg:leading-relaxed">
        {idea.overview.map((p) => (
          <p key={p.en}>{p[lang]}</p>
        ))}
      </div>,
    ],
  ];
  if (idea.plan.length)
    sections.push([
      "plan",
      d.plan,
      <ul key="pl" className="grid gap-3 sm:grid-cols-2">
        {idea.plan.map((p) => (
          <li key={p.title.en} className="rounded-tile border border-line p-5 sm:p-6">
            <h3 className="text-2xl">{p.title[lang]}</h3>
            <p className="mt-2">{digits(p.body[lang], lang)}</p>
          </li>
        ))}
      </ul>,
    ]);
  const { kit } = idea;
  if (kit)
    sections.push(
      ["menu", d.kit.menu, <MenuBoard key="m" kit={kit} locale={lang} />],
      ["counter", d.kit.counter, <CounterPlan key="cp" kit={kit} locale={lang} />],
      ["card", d.kit.card, <LoyaltyCard key="lc" kit={kit} locale={lang} />],
    );
  if (idea.photos.length)
    sections.push(["photos", d.photos, <Photos key="p" photos={idea.photos} locale={lang} />]);
  sections.push(
    [
      "costs",
      d.costs,
      <div key="c">
        <table className="w-full">
          <tbody>
            {idea.costs.map((c) => (
              <tr key={c.item.en}>
                <th scope="row" className="w-full pb-4 text-left font-normal">
                  {c.item[lang]}
                  <span
                    aria-hidden
                    className="mt-1 block h-2.5 rounded-[3px] bg-haldi"
                    style={{ width: `${(c.amount / largest) * 100}%` }}
                  />
                </th>
                <td className="pb-4 pl-6 text-right align-top font-semibold whitespace-nowrap tabular-nums">
                  {rupees(c.amount, lang)}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot className="display border-t-2 border-ink text-2xl">
            <tr>
              <th scope="row" className="pt-4 text-left">
                {d.total}
              </th>
              <td className="pt-4 text-right whitespace-nowrap">{rupees(cost, lang)}</td>
            </tr>
          </tfoot>
        </table>
        <p className="mt-4 text-base">{d.costsNote}</p>
      </div>,
    ],
    ...(kit
      ? [
          ["firstMonth", d.kit.firstMonth, <FirstMonth key="fm" idea={idea} kit={kit} locale={lang} />] as [
            string,
            string,
            ReactNode,
          ],
        ]
      : []),
    [
      "earnings",
      d.earnings,
      <div key="e">
        <p className="mb-5">{d.earningsNote}</p>
        <Calculator earnings={idea.earnings} locale={lang} />
      </div>,
    ],
    [
      "steps",
      d.steps,
      <ol key="s" className="space-y-8">
        {idea.steps.map((s, i) => (
          <li key={s.title.en} className="grid grid-cols-[auto_1fr] items-center gap-x-4 sm:gap-x-5">
            <span
              aria-hidden
              className="display grid size-11 shrink-0 place-items-center rounded-btn bg-haldi text-2xl"
            >
              {digits(String(i + 1), lang)}
            </span>
            <h3 className="text-2xl">{s.title[lang]}</h3>
            <p className="col-span-2 mt-2.5 max-w-[58ch] sm:col-span-1 sm:col-start-2 sm:mt-1">
              {digits(s.body[lang], lang)}
            </p>
          </li>
        ))}
      </ol>,
    ],
  );
  if (idea.videos.length)
    sections.push([
      "videos",
      d.watch,
      <div key="v">
        <Videos idea={{ slug: idea.slug, category: idea.category, videos: idea.videos }} locale={lang} />
        <p className="mt-5 text-base">{d.watchNote}</p>
      </div>,
    ]);
  sections.push(
    ["customers", d.customers, <Points key="cu" items={idea.customers} lang={lang} />],
    ["risks", d.risks, <Points key="r" items={idea.risks} lang={lang} mark="before:bg-chilli" />],
    [
      "licences",
      d.licences,
      <div key="l">
        <Points items={idea.licences} lang={lang} />
        <p className="mt-4 text-base">{d.licencesNote}</p>
      </div>,
    ],
    ["funding", d.funding, <SchemeList key="f" schemes={funding} locale={lang} />],
    [
      "downloads",
      d.downloads,
      <div key="d" className="grid gap-4 sm:grid-cols-2">
        <FileLink href={`${base}/project-report-${lang}.pdf`} title={d.report} note={d.reportNote} />
        <FileLink href={`${base}/cost-sheet-${lang}.csv`} title={d.sheet} note={d.sheetNote} />
        {idea.attachments.map((a) => (
          <FileLink key={a.href} href={a.href} title={a.label[lang]} />
        ))}
      </div>,
    ],
  );

  const facts = [
    [d.toStart, rupeesShort(cost, lang)],
    [`${d.left[e.period]} (${d.estimate})`, rupees(surplus(e.units, e.price, e.unitCost, e.fixedCost), lang)],
    [d.space, idea.facts.space[lang]],
    [d.people, idea.facts.people[lang]],
    [d.firstSale, idea.facts.firstSale[lang]],
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: idea.title[lang],
    description: idea.tagline[lang],
    inLanguage: lang,
    image: `${siteUrl}/og/${idea.slug}-${lang}.png`,
    mainEntityOfPage: url,
    publisher: { "@type": "Organization", name: d.brand, url: siteUrl },
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <header className="mx-auto max-w-7xl px-4 pt-2 pb-10 sm:px-6 lg:pb-14">
        <Link
          href={`/${lang}/ideas`}
          className="inline-flex items-center gap-2 py-2 font-semibold underline-offset-4 hover:underline"
        >
          <ArrowLeft aria-hidden className="size-5" />
          {d.back}
        </Link>
        <div className="grid items-center gap-6 md:grid-cols-[1.15fr_1fr]">
          <div>
            <h1 className="mt-2 text-[clamp(2.6rem,7vw,5.5rem)]">{idea.title[lang]}</h1>
            <p className="mt-3 max-w-[44ch] lg:text-xl lg:leading-relaxed">{idea.tagline[lang]}</p>
          </div>
          <div
            className={`${categoryTone[idea.category]} order-first rounded-tile p-6 md:order-none md:p-10`}
          >
            <Art slug={idea.slug} className="max-h-44 w-full md:max-h-80" />
          </div>
        </div>
      </header>

      <JumpBar
        label={d.onThisPage}
        items={sections.map(([id, title]) => [id, d.jump[id] ?? title] as [string, string])}
      />

      <div className="lg:border-y lg:border-line">
        <dl className="mx-auto max-w-7xl divide-y divide-line px-4 pt-2 sm:px-6 lg:flex lg:justify-between lg:gap-8 lg:divide-y-0 lg:py-8">
          {facts.map(([k, v]) => (
            <div key={k} className="flex items-center justify-between gap-6 py-3 lg:block lg:py-0">
              <dt className="max-w-[55%] shrink-0 lg:max-w-none lg:mb-0.5 lg:text-base">{k}</dt>
              <dd className="display text-right text-[1.375rem] lg:text-left lg:text-2xl">
                {digits(v ?? "", lang)}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div>
        <div className="mx-auto grid max-w-7xl gap-14 px-4 py-12 sm:px-6 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-20 lg:py-20">
          <aside className="hidden lg:block">
            <nav aria-label={d.onThisPage} className="sticky top-10">
              <ul className="space-y-2 border-l-4 border-haldi pl-5">
                {sections.map(([id, title]) => (
                  <li key={id}>
                    <a href={`#${id}`} className="underline-offset-4 hover:underline">
                      {title}
                    </a>
                  </li>
                ))}
              </ul>
              <ShareLink label={d.share} text={`${idea.title[lang]}\n${url}`} />
            </nav>
          </aside>
          <div className="max-w-4xl space-y-14 lg:space-y-20">
            {sections.map(([id, title, body]) => (
              <Fragment key={id}>
                <section id={id}>
                  <h2 className="mb-4 text-3xl lg:mb-6 lg:text-4xl">{title}</h2>
                  {body}
                </section>
                {id === "steps" && (
                  <EbookOffer id="start" ask={d.ebooks.readAsk} why={d.ebooks.readWhy} locale={lang} />
                )}
              </Fragment>
            ))}
            <div className="lg:hidden">
              <ShareLink label={d.share} text={`${idea.title[lang]}\n${url}`} />
            </div>
          </div>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24">
        <h2 className="mb-6 text-3xl lg:text-4xl">{d.next}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {similar.map((s, i) => (
            <IdeaCard key={s.slug} idea={s} locale={lang} tile={i === 2 ? "wide" : "small"} />
          ))}
        </div>
        <div className="mt-4">
          <EbookOffer id="ideas" ask={d.ebooks.otherAsk} why={d.ebooks.otherWhy} locale={lang} />
        </div>
      </section>
    </article>
  );
}

function Points({
  items,
  lang,
  mark = "before:bg-haldi",
}: {
  items: Localized[];
  lang: keyof Localized;
  mark?: string;
}) {
  return (
    <ul className="max-w-[64ch] space-y-3">
      {items.map((p) => (
        <li
          key={p.en}
          className={`relative pl-8 before:absolute before:top-[0.8em] before:left-0 before:-translate-y-1/2 before:size-3 before:rounded-[3px] ${mark}`}
        >
          {digits(p[lang], lang)}
        </li>
      ))}
    </ul>
  );
}

function FileLink({ href, title, note }: { href: string; title: string; note?: string }) {
  return (
    <a href={href} download className="tile flex items-center gap-4 p-5">
      <span className="grid size-11 shrink-0 place-items-center rounded-btn bg-haldi">
        <Download aria-hidden className="size-5" />
      </span>
      <span className="leading-snug">
        <span className="display block text-xl">{title}</span>
        {note && <span className="text-base">{note}</span>}
      </span>
    </a>
  );
}

function ShareLink({ label, text }: { label: string; text: string }) {
  return (
    <a
      href={`https://wa.me/?text=${encodeURIComponent(text)}`}
      target="_blank"
      rel="noreferrer"
      className="btn btn-dark mt-8"
    >
      <Share2 aria-hidden />
      {label}
    </a>
  );
}
