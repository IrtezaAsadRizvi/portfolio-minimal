import Link from "next/link";
import { getContent, type Locale } from "@/lib/i18n";
import Reveal from "./Reveal";

const REPO = "https://github.com/IrtezaAsadRizvi/ai-megalist";
const GUIDE = "/writing/how-to-choose-the-right-ai-tool";

// Promo for the AI Megalist repo. The rows are real lookups from its
// Quick find table, so the banner shows the product instead of describing it.
export default function AiMegalistBanner({
  locale,
  className = "",
}: {
  locale: Locale;
  className?: string;
}) {
  const b = getContent(locale).common.aiMegalist;
  return (
    <Reveal className={className}>
      <aside
        aria-labelledby="ai-megalist-heading"
        className="relative border border-outline-variant/50 bg-surface-container-low/60 hover:border-outline-variant transition-colors duration-500"
      >
        {/* Thin gold edge ties the banner to the site's accent rule. */}
        <div aria-hidden className="absolute inset-y-0 start-0 w-[2px] bg-accent/70" />

        <div className="px-6 sm:px-8 pt-7 pb-6">
          <div className="flex items-baseline justify-between gap-4 mb-5 text-[10px] font-mono uppercase tracking-[0.25em]">
            <span className="text-on-surface">{b.label}</span>
            <span className="text-on-surface-variant/70 hidden sm:inline">{b.meta}</span>
          </div>

          <h2
            id="ai-megalist-heading"
            className="font-display text-[1.9rem] sm:text-[2.25rem] leading-[1.1] tracking-tight text-primary text-balance mb-3"
          >
            {b.heading}
          </h2>
          <p className="text-on-surface-variant text-[15px] leading-relaxed max-w-xl text-pretty">
            {b.description}
          </p>
        </div>

        <ul className="border-y border-outline-variant/40 divide-y divide-outline-variant/30">
          {b.rows.map((row) => (
            <li key={row.anchor}>
              <a
                href={`${REPO}#${row.anchor}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-6 px-6 sm:px-8 py-3 hover:bg-surface-container/60 focus-visible:bg-surface-container/60 focus-visible:outline focus-visible:outline-1 focus-visible:outline-accent focus-visible:-outline-offset-1 transition-colors duration-300"
              >
                <span className="text-sm text-on-surface">
                  <span className="text-on-surface-variant/60">{b.prefix} </span>
                  {row.job}
                </span>
                <span className="font-mono text-xs text-accent/90 group-hover:text-accent shrink-0">
                  {row.picks}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 px-6 sm:px-8 py-5">
          <a
            href={`${REPO}#quick-find`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-accent text-background px-5 py-2.5 text-xs font-mono font-bold uppercase tracking-widest hover:bg-accent/80 hover-lift transition-colors duration-300 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {b.cta}
          </a>
          <Link
            href={GUIDE}
            className="text-sm text-on-surface-variant hover:text-accent transition-colors duration-300 nav-link"
          >
            {b.guide}
          </Link>
        </div>
      </aside>
    </Reveal>
  );
}
