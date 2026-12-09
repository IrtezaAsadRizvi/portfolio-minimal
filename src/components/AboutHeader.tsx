import { getContent, type Locale } from "@/lib/i18n";
import PageHeader from "./PageHeader";

export default function AboutHeader({ locale }: { locale: Locale }) {
  const { title, description } = getContent(locale).about.header;
  return <PageHeader title={title} description={description} />;
}
