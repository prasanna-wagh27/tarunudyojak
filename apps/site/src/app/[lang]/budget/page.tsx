import { ideas } from "@content/index";
import { notFound } from "next/navigation";
import { toCard } from "@/components/idea-card";
import { IdeaExplorer } from "@/components/idea-explorer";
import { isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ lang: string }> };
export const generateMetadata = ({ params }: Props) => pageMetadata(params, "budget");

export default async function BudgetPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <IdeaExplorer ideas={ideas.map(toCard)} locale={lang} />;
}
