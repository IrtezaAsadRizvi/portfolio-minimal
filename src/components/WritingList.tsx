"use client";

import { useState } from "react";
import { getContent, type Locale } from "@/lib/i18n";
import FilterTabs from "./FilterTabs";
import PostRow from "./PostRow";
import Section from "./Section";

export default function WritingList({ locale }: { locale: Locale }) {
  const { header, categories, posts } = getContent(locale).writing;
  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? posts
      : posts.filter((p) => p.category === active);

  return (
    <Section
      aside={
        <FilterTabs categories={categories} active={active} onChange={setActive} label={header.title} />
      }
    >
      <ul className="rows">
        {filtered.map((post) => (
          <li key={post.title}>
            <PostRow {...post} as="h2" />
          </li>
        ))}
      </ul>
    </Section>
  );
}
