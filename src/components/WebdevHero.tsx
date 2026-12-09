import { getContent, type Locale } from "@/lib/i18n";
import PageHeader from "./PageHeader";

export default function WebdevHero({ locale }: { locale: Locale }) {
  const { title, description } = getContent(locale).webdev.hero;
  return <PageHeader title={title} description={description} />;
}
