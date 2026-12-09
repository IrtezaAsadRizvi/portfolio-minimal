import { getContent, type Locale } from "@/lib/i18n";
import ProjectItem from "./ProjectItem";
import Section from "./Section";

export default function RecentWork({ locale }: { locale: Locale }) {
  const dict = getContent(locale);
  const { sectionTitle } = dict.common.recentWork;
  const projects = dict.projects.projects.filter((p) => p.showOnHomePage);
  return (
    <Section title={sectionTitle}>
      <ul className="rows">
        {projects.map((project) => (
          <li key={project.title}>
            <ProjectItem {...project} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
