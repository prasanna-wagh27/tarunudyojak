import { digits } from "@tarunudyojak/shared";
import { notFound } from "next/navigation";
import { DocumentList } from "@/components/document-list";
import { EbookOffer } from "@/components/ebook-offer";
import { PageHead } from "@/components/page-head";
import { dict, isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ lang: string }> };
export const generateMetadata = ({ params }: Props) => pageMetadata(params, "prepare");

export default async function PreparePage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = dict(lang);
  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24">
      <PageHead title={d.checklistTitle} intro={d.prepareIntro} />
      <ol className="grid gap-3 md:grid-cols-2">
        {d.checklist.map(([title, body], i) => (
          <li
            key={title}
            className="grid grid-cols-[auto_1fr] items-center gap-x-4 rounded-tile border border-line p-5 sm:gap-x-5 sm:p-8"
          >
            <span
              aria-hidden
              className="display grid size-11 shrink-0 place-items-center rounded-btn bg-haldi text-2xl"
            >
              {digits(String(i + 1), lang)}
            </span>
            <h2 className="text-2xl">{title}</h2>
            <p className="col-span-2 mt-3 max-w-[46ch] sm:col-span-1 sm:col-start-2 sm:mt-1">{body}</p>
          </li>
        ))}
      </ol>
      <div className="mt-3">
        <EbookOffer id="start" ask={d.ebooks.readAsk} why={d.ebooks.readWhy} locale={lang} />
      </div>
      <DocumentList locale={lang} />
    </div>
  );
}
