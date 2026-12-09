"use client";

import { useState } from "react";
import { getContent, type Locale } from "@/lib/i18n";
import FilterTabs from "./FilterTabs";
import ProjectItem from "./ProjectItem";
import Section from "./Section";

export default function ProjectList({ locale }: { locale: Locale }) {
  const { header, categories, projects } = getContent(locale).projects;
  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? projects
      : projects.filter((p) => p.category === active);

  return (
    <Section
      aside={
        <FilterTabs categories={categories} active={active} onChange={setActive} label={header.title} />
      }
    >
      <ul className="rows">
        {filtered.map((project) => (
          <li key={project.title}>
            <ProjectItem {...project} as="h2" />
          </li>
        ))}
      </ul>
    </Section>
  );
}
