import { getContent, type Locale } from "@/lib/i18n";
import ProjectItem from "./ProjectItem";
import Section from "./Section";

export default function ToolsAndExperiments({ locale }: { locale: Locale }) {
  const { sectionTitle, tools } = getContent(locale).ai.toolsAndExperiments;
  return (
    <Section title={sectionTitle}>
      <ul className="rows">
        {tools.map((tool) => (
          <li key={tool.name}>
            <ProjectItem
              title={tool.name}
              tag={tool.status}
              description={tool.description}
              stack={[]}
              link={{ label: "GitHub", href: tool.github_url }}
            />
          </li>
        ))}
      </ul>
    </Section>
  );
}
