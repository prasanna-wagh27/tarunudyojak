import { ideas, schemes } from "@content/index";
import { digits } from "@tarunudyojak/shared";
import { notFound } from "next/navigation";
import { GoodIdeas } from "@/components/good-ideas";
import { toCard } from "@/components/idea-card";
import { IdeaExplorer } from "@/components/idea-explorer";
import { Landing } from "@/components/landing";
import { SchemeList } from "@/components/scheme-list";
import { dict, isLocale } from "@/lib/i18n";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = dict(lang);
  return (
    <>
      <Landing locale={lang} />
      <GoodIdeas locale={lang} />
      <IdeaExplorer ideas={ideas.map(toCard)} locale={lang} />

      <section id="schemes" className="tone-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.6fr] lg:gap-16 lg:py-24">
          <div className="lg:sticky lg:top-10 lg:self-start">
            <h2 className="text-4xl lg:text-5xl">{d.schemesTitle}</h2>
            <p className="mt-5 max-w-[48ch]">{d.schemesIntro}</p>
          </div>
          <SchemeList schemes={schemes} locale={lang} />
        </div>
      </section>

      <section id="checklist" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <h2 className="text-4xl lg:text-6xl">{d.checklistTitle}</h2>
        <ol className="mt-10 grid gap-x-16 gap-y-10 md:grid-cols-2">
          {d.checklist.map(([title, body], i) => (
            <li key={title} className="flex gap-5">
              <span aria-hidden className="display w-14 shrink-0 text-7xl leading-none!">
                {digits(String(i + 1), lang)}
              </span>
              <div>
                <h3 className="text-2xl">{title}</h3>
                <p className="mt-1.5 max-w-[46ch]">{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
