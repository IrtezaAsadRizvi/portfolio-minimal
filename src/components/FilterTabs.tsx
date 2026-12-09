"use client";

import { useRef, type KeyboardEvent } from "react";
import { GlassLens } from "@/components/liquid-glass";

interface Category {
  key: string;
  label: string;
}

interface FilterTabsProps {
  categories: Category[];
  active: string;
  onChange: (category: string) => void;
  label: string;
  className?: string;
}

// One filter control for projects, writing and training.
// The selection travels between options as a liquid glass lens.
export default function FilterTabs({
  categories,
  active,
  onChange,
  label,
  className = "",
}: FilterTabsProps) {
  const ref = useRef<HTMLDivElement>(null);

  // Radio group keys: arrows move the selection, Home and End jump.
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = categories.findIndex((c) => c.key === active);
    const rtl = getComputedStyle(e.currentTarget).direction === "rtl";
    const forward = rtl ? "ArrowLeft" : "ArrowRight";
    const back = rtl ? "ArrowRight" : "ArrowLeft";
    let next = i;
    if (e.key === forward || e.key === "ArrowDown") next = (i + 1) % categories.length;
    else if (e.key === back || e.key === "ArrowUp") next = (i - 1 + categories.length) % categories.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = categories.length - 1;
    else return;
    e.preventDefault();
    onChange(categories[next].key);
    ref.current?.querySelectorAll<HTMLButtonElement>("[role=radio]")[next]?.focus();
  };

  return (
    <div
      ref={ref}
      role="radiogroup"
      aria-label={label}
      data-glass-host=""
      onKeyDown={onKeyDown}
      className={`relative isolate inline-flex flex-wrap gap-0.5 rounded-[26px] border border-outline-variant/50 bg-surface-container-low p-1 ${className}`}
    >
      <GlassLens value={active} />
      {categories.map((cat) => {
        const selected = cat.key === active;
        return (
          <button
            key={cat.key}
            type="button"
            role="radio"
            aria-checked={selected}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(cat.key)}
            className={`relative inline-flex h-11 lg:h-10 cursor-pointer items-center justify-center rounded-full px-3.5 text-sm font-medium whitespace-nowrap select-none ${
              selected
                ? "text-primary [[data-glass-traveling]_&]:text-on-surface-variant"
                : "text-on-surface-variant hover:text-primary"
            }`}
          >
            {selected && (
              <span
                aria-hidden="true"
                data-glass-highlight=""
                className="absolute inset-0 rounded-full bg-surface-bright [[data-glass-moving]_&]:opacity-0"
              />
            )}
            <span className="relative z-20">{cat.label}</span>
          </button>
        );
      })}
    </div>
  );
}
