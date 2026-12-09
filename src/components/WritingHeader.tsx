import { getContent, type Locale } from "@/lib/i18n";
import PageHeader from "./PageHeader";

export default function WritingHeader({ locale }: { locale: Locale }) {
  const { title, description } = getContent(locale).writing.header;
  return <PageHeader title={title} description={description} />;
}
