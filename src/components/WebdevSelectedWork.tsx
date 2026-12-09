import { getContent, type Locale } from "@/lib/i18n";
import ProjectItem from "./ProjectItem";
import Section from "./Section";

export default function WebdevSelectedWork({ locale }: { locale: Locale }) {
  const { sectionTitle, tools } = getContent(locale).webdev.toolsAndExperiments;
  return (
    <Section title={sectionTitle}>
      <ul className="rows">
        {tools.map((tool) => {
          const isExternalSite = !tool.github_url.includes("github.com");
          return (
            <li key={tool.name}>
              <ProjectItem
                title={tool.name}
                tag={tool.status}
                description={tool.description}
                stack={[]}
                link={{
                  label: isExternalSite ? "Visit" : "GitHub",
                  href: tool.github_url,
                }}
              />
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
