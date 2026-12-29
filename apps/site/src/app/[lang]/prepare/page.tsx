import { digits } from "@tarunudyojak/shared";
import { notFound } from "next/navigation";
import { DocumentList } from "@/components/document-list";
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
          <li key={title} className="flex gap-4 rounded-tile border border-line p-5 sm:gap-5 sm:p-8">
            <span
              aria-hidden
              className="display grid size-11 shrink-0 place-items-center rounded-btn bg-haldi text-2xl"
            >
              {digits(String(i + 1), lang)}
            </span>
            <div>
              <h2 className="flex min-h-11 items-center text-2xl">{title}</h2>
              <p className="mt-1 max-w-[46ch]">{body}</p>
            </div>
          </li>
        ))}
      </ol>
      <DocumentList locale={lang} />
    </div>
  );
}
