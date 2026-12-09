"use client";

import { useMemo, useState } from "react";
import { getContent, type Locale } from "@/lib/i18n";
import FilterTabs from "./FilterTabs";
import Section from "./Section";
import TrainingItem from "./TrainingItem";
import TrainingModal, { type TrainingItemData } from "./TrainingModal";

interface TrainingListProps {
  locale: Locale;
  includeOnly?: string[];
  excludeCategories?: string[];
  excludeSlugs?: string[];
  sectionTitle?: string;
}

export default function TrainingList({
  locale,
  includeOnly,
  excludeCategories,
  excludeSlugs,
  sectionTitle,
}: TrainingListProps) {
  const training = getContent(locale).about.training;

  const allItems = training.items as TrainingItemData[];
  const visibleItems = useMemo(() => {
    let items = allItems;
    if (includeOnly?.length) {
      items = items.filter((it) => includeOnly.includes(it.category));
    } else if (excludeCategories?.length) {
      items = items.filter((it) => !excludeCategories.includes(it.category));
    }
    if (excludeSlugs?.length) {
      items = items.filter((it) => !excludeSlugs.includes(it.slug));
    }
    return items;
  }, [allItems, includeOnly, excludeCategories, excludeSlugs]);

  const visibleCategories = useMemo(() => {
    return training.categories.filter((c) => {
      if (c.key === "All") return true;
      if (includeOnly?.length) return includeOnly.includes(c.key);
      if (excludeCategories?.length) return !excludeCategories.includes(c.key);
      return true;
    });
  }, [training.categories, includeOnly, excludeCategories]);

  const showFilterRow = visibleCategories.length > 2;

  const [activeCategory, setActiveCategory] = useState<string>(
    visibleCategories[0]?.key ?? "All"
  );
  const [selected, setSelected] = useState<TrainingItemData | null>(null);

  const filteredItems = useMemo(() => {
    if (!showFilterRow || activeCategory === "All") return visibleItems;
    return visibleItems.filter((it) => it.category === activeCategory);
  }, [visibleItems, activeCategory, showFilterRow]);

  if (visibleItems.length === 0) return null;

  const title = sectionTitle ?? training.sectionTitle;

  return (
    <Section
      title={title}
      aside={
        showFilterRow && (
          <FilterTabs
            categories={visibleCategories}
            active={activeCategory}
            onChange={setActiveCategory}
            label={title}
          />
        )
      }
    >
      <ul className="rows">
        {filteredItems.map((item) => (
          <li key={item.slug}>
            <TrainingItem item={item} onSelect={setSelected} />
          </li>
        ))}
      </ul>

      <TrainingModal item={selected} onClose={() => setSelected(null)} />
    </Section>
  );
}
