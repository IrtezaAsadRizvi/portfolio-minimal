import Link from "next/link";
import { getContent, type Locale } from "@/lib/i18n";
import Button from "./Button";
import Aura from "./Aura";
import Icon from "./Icon";
import Panel from "./Panel";

const REPO = "https://github.com/IrtezaAsadRizvi/ai-megalist";
const GUIDE = "/writing/how-to-choose-the-right-ai-tool";

// Promo for the AI Megalist repo. The rows are real lookups from its
// Quick find table, so the section shows the product instead of describing it.
export default function AiMegalistBanner({ locale }: { locale: Locale }) {
  const b = getContent(locale).common.aiMegalist;
  return (
    <section aria-labelledby="ai-megalist-heading" className="section relative isolate">
      <Aura />
      <div className="wrap">
        {/* One card: the pitch, the lookups, then the actions. */}
        <Panel>
          <div className="px-6 sm:px-8 pt-7 pb-6">
            <p className="label flex items-baseline justify-between gap-4 mb-4">
              <span className="text-on-surface">{b.label}</span>
              <span className="hidden sm:inline">{b.meta}</span>
            </p>
            <h2 id="ai-megalist-heading" className="text-h2 text-primary">
              {b.heading}
            </h2>
            <p className="mt-4 text-on-surface-variant max-w-[62ch]">{b.description}</p>
          </div>

          <ul className="rows">
            {b.rows.map((row) => (
              <li key={row.anchor}>
                <a
                  href={`${REPO}#${row.anchor}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="row-link py-4! px-6 sm:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-x-6 gap-y-1 hover:bg-surface-container/60 focus-visible:bg-surface-container/60 focus-visible:-outline-offset-2 transition-colors duration-150"
                >
                  <span className="text-primary row-title">
                    <span className="text-on-surface-variant">{b.prefix} </span>
                    {row.job}
                  </span>
                  <span className="flex items-center gap-2 text-sm font-medium text-accent shrink-0">
                    {row.picks}
                    <Icon name="arrowUpRight" size={16} className="arrow" />
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 px-6 sm:px-8 py-5">
            <Button href={`${REPO}#quick-find`}>{b.cta}</Button>
            <Link href={GUIDE} className="link inline-flex items-center h-11 text-on-surface">
              {b.guide}
            </Link>
          </div>
        </Panel>
      </div>
    </section>
  );
}
