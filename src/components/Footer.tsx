import { getContent, type Locale } from "@/lib/i18n";
import LocaleSwitcher from "./LocaleSwitcher";

export default function Footer({ locale }: { locale: Locale }) {
  const { copyright, tagline } = getContent(locale).common.footer;
  return (
    <footer className="border-t border-outline-variant/40">
      <div className="wrap flex flex-col sm:flex-row sm:items-center justify-between gap-x-8 gap-y-4 py-8">
        <p className="label">{copyright}</p>
        <div className="flex items-center justify-between gap-8">
          <p className="label">{tagline}</p>
          <LocaleSwitcher locale={locale} />
        </div>
      </div>
    </footer>
  );
}
