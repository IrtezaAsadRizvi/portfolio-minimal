import { getContent, type Locale } from "@/lib/i18n";
import Section from "./Section";

export default function ExperienceList({ locale }: { locale: Locale }) {
  const { sectionTitle, positions } = getContent(locale).about.experience;
  return (
    <Section title={sectionTitle}>
      <ul className="rows">
        {positions.map((pos) => (
          <li key={pos.role} className="py-8">
            <article>
              <div>
                <h3 className="text-h3 font-medium text-primary">{pos.role}</h3>
                <p className="mt-1 text-on-surface-variant">
                  {pos.website ? (
                    <a href={pos.website} target="_blank" rel="noreferrer" className="link">
                      {pos.company}
                    </a>
                  ) : (
                    pos.company
                  )}
                  {pos.location && (
                    <span>
                      {" · "}
                      {pos.location}
                    </span>
                  )}
                </p>
                <p className="label mt-2 tabular-nums">{pos.period}</p>
              </div>
              {pos.bullets && pos.bullets.length > 0 && (
                <ul className="mt-5 space-y-2 text-on-surface">
                  {pos.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span aria-hidden="true" className="mt-[0.7em] h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          </li>
        ))}
      </ul>
    </Section>
  );
}
