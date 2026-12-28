import { ideas, schemes } from "@content/index";
import { digits, type Localized, locales, rupees, rupeesShort, startCost } from "@tarunudyojak/shared";
import { ArrowLeft, Download, Share2 } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Art } from "@/components/art";
import { Calculator } from "@/components/calculator";
import { IdeaCard, toCard } from "@/components/idea-card";
import { Photos, Videos } from "@/components/media";
import { SchemeList } from "@/components/scheme-list";
import { dict, isLocale, siteUrl } from "@/lib/i18n";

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
      <div key="o" className="max-w-[62ch] space-y-4 text-xl leading-relaxed">
        {idea.overview.map((p) => (
          <p key={p.en}>{p[lang]}</p>
        ))}
      </div>,
    ],
  ];
  if (idea.photos.length)
    sections.push(["photos", d.photos, <Photos key="p" photos={idea.photos} locale={lang} />]);
  if (idea.videos.length)
    sections.push([
      "videos",
      d.watch,
      <div key="v">
        <Videos idea={{ slug: idea.slug, videos: idea.videos }} locale={lang} />
        <p className="mt-5 text-base">{d.watchNote}</p>
      </div>,
    ]);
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
                    className="mt-1 block h-2.5 rounded-full bg-haldi"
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
      <ol key="s" className="space-y-7">
        {idea.steps.map((s, i) => (
          <li key={s.title.en} className="flex gap-5">
            <span
              aria-hidden
              className="display grid size-12 shrink-0 place-items-center rounded-full bg-haldi pt-1 text-2xl"
            >
              {digits(String(i + 1), lang)}
            </span>
            <div>
              <h3 className="pt-1.5 text-2xl">{s.title[lang]}</h3>
              <p className="mt-1 max-w-[58ch]">{digits(s.body[lang], lang)}</p>
            </div>
          </li>
        ))}
      </ol>,
    ],
    ["customers", d.customers, <Points key="cu" items={idea.customers} lang={lang} />],
    ["risks", d.risks, <Points key="r" items={idea.risks} lang={lang} />],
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
      <header className="tone-haldi mx-auto max-w-7xl px-4 pt-2 pb-10 sm:px-6 lg:pb-14">
        <Link
          href={`/${lang}#ideas`}
          className="inline-flex items-center gap-2 py-2 font-semibold underline-offset-4 hover:underline"
        >
          <ArrowLeft aria-hidden className="size-5" />
          {d.back}
        </Link>
        <div className="grid items-center gap-6 md:grid-cols-[1.15fr_1fr]">
          <div>
            <h1 className="mt-2 text-[clamp(2.75rem,7.5vw,6rem)]">{idea.title[lang]}</h1>
            <p className="mt-4 max-w-[44ch] text-xl leading-relaxed">{idea.tagline[lang]}</p>
          </div>
          <Art slug={idea.slug} className="order-first max-h-52 w-full md:order-none md:max-h-none" />
        </div>
      </header>

      <div className="tone-ink">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-6 px-4 py-8 sm:px-6 lg:grid-cols-4">
          {facts.map(([k, v]) => (
            <div key={k}>
              <dt className="text-base">{k}</dt>
              <dd className="display text-2xl text-haldi lg:text-3xl">{digits(v ?? "", lang)}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="tone-white">
        <div className="mx-auto grid max-w-7xl gap-14 px-4 py-14 sm:px-6 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-20 lg:py-20">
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
          <div className="max-w-4xl space-y-16 lg:space-y-20">
            {sections.map(([id, title, body]) => (
              <section key={id} id={id}>
                <h2 className="mb-6 text-3xl lg:text-4xl">{title}</h2>
                {body}
              </section>
            ))}
            <div className="lg:hidden">
              <ShareLink label={d.share} text={`${idea.title[lang]}\n${url}`} />
            </div>
          </div>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <h2 className="mb-6 text-3xl lg:text-4xl">{d.next}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {similar.map((s, i) => (
            <IdeaCard
              key={s.slug}
              idea={s}
              locale={lang}
              tile={i === 2 ? "wide" : "small"}
              tone={i === 1 ? "white" : "ink"}
            />
          ))}
        </div>
      </section>
    </article>
  );
}

function Points({ items, lang }: { items: Localized[]; lang: keyof Localized }) {
  return (
    <ul className="max-w-[64ch] space-y-3">
      {items.map((p) => (
        <li
          key={p.en}
          className="relative pl-8 before:absolute before:top-[0.45em] before:left-0 before:size-3.5 before:rounded-full before:bg-haldi before:ring-2 before:ring-ink"
        >
          {digits(p[lang], lang)}
        </li>
      ))}
    </ul>
  );
}

function FileLink({ href, title, note }: { href: string; title: string; note?: string }) {
  return (
    <a
      href={href}
      download
      className="group flex items-center gap-5 rounded-2xl bg-haldi p-5 hover:bg-ink hover:text-white focus-visible:outline-ink"
    >
      <Download
        aria-hidden
        className="size-12 shrink-0 rounded-full bg-ink p-3 text-haldi group-hover:bg-haldi group-hover:text-ink"
      />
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
      className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 font-semibold text-haldi hover:bg-haldi hover:text-ink"
    >
      <Share2 aria-hidden className="size-5" />
      {label}
    </a>
  );
}
