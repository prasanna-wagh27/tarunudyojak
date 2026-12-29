import { ideas, schemes } from "@content/index";
import { notFound } from "next/navigation";
import { PageHead } from "@/components/page-head";
import { SchemeList } from "@/components/scheme-list";
import { dict, isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ lang: string }> };
export const generateMetadata = ({ params }: Props) => pageMetadata(params, "schemes");

export default async function SchemesPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = dict(lang);
  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24">
      <PageHead title={d.schemesTitle} intro={d.schemesIntro} />
      <SchemeList schemes={schemes} locale={lang} ideas={ideas} />
    </div>
  );
}
