import { getContent, type Locale } from "@/lib/i18n";
import Section from "./Section";

export default function WebdevCurrentFocus({ locale }: { locale: Locale }) {
  const { sectionTitle, items } = getContent(locale).webdev.currentFocus;
  return (
    <Section title={sectionTitle}>
      <ul className="grid grid-cols-1 lg:grid-cols-2 gap-x-6 border-t border-outline-variant/60">
        {items.map((item) => (
          <li key={item} className="py-5 text-lead text-on-surface border-b border-outline-variant/60">
            {item}
          </li>
        ))}
      </ul>
    </Section>
  );
}
