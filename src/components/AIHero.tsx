import { getContent, type Locale } from "@/lib/i18n";
import PageHeader from "./PageHeader";

export default function AIHero({ locale }: { locale: Locale }) {
  const { title, description } = getContent(locale).ai.hero;
  return <PageHeader title={title} description={description} />;
}
