import { ideas } from "@content/index";
import { notFound } from "next/navigation";
import { EbookOffer } from "@/components/ebook-offer";
import { toCard } from "@/components/idea-card";
import { IdeaLibrary } from "@/components/idea-library";
import { PageHead } from "@/components/page-head";
import { dict, isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ lang: string }> };
export const generateMetadata = ({ params }: Props) => pageMetadata(params, "ideas");

export default async function IdeasPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = dict(lang);
  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24">
      <PageHead title={d.ideasTitle} intro={d.ideasIntro} />
      <IdeaLibrary ideas={ideas.map(toCard)} locale={lang} />
      <div className="mt-3">
        <EbookOffer id="ideas" ask={d.ebooks.ideasAsk} why={d.ebooks.ideasWhy} locale={lang} />
      </div>
    </div>
  );
}
