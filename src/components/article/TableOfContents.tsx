"use client";

import { useEffect, useState } from "react";
import type { Heading } from "@/lib/article";

// Sticky "On this page" list; highlights the section currently in view.
export default function TableOfContents({ headings }: { headings: Heading[] }) {
  const [active, setActive] = useState<string | null>(headings[0]?.id ?? null);

  useEffect(() => {
    const els = headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => el !== null);
    if (els.length === 0) return;

    // Active = the last heading that has scrolled past the top third.
    const update = () => {
      const line = window.innerHeight / 3;
      let current = els[0].id;
      for (const el of els) {
        if (el.getBoundingClientRect().top <= line) current = el.id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [headings]);

  if (headings.length < 2) return null;

  return (
    <nav aria-label="On this page">
      <p className="label mb-4">
        On this page
      </p>
      <ol className="space-y-1 border-s border-outline-variant/60">
        {headings.map((h) => {
          const isActive = h.id === active;
          return (
            <li key={h.id}>
              <a
                href={`#${h.id}`}
                className={`block -ms-px border-s ps-4 py-1.5 text-sm leading-snug transition-colors duration-150 ${
                  isActive
                    ? "border-accent text-primary"
                    : "border-transparent text-on-surface-variant hover:text-primary"
                }`}
              >
                {h.text}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
