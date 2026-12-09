import { getContent, type Locale } from "@/lib/i18n";
import PageHeader from "./PageHeader";

export default function ProjectHeader({ locale }: { locale: Locale }) {
  const { title, description } = getContent(locale).projects.header;
  return <PageHeader title={title} description={description} />;
}
