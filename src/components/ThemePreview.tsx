"use client";

import { useEffect, useState } from "react";

// Local-only switcher for comparing theme candidates. Not rendered in production builds.
const THEMES = [
  { id: "original", label: "Current gold", swatch: "#C9A84C", bg: "#0A0A0A" },
  { id: "brass", label: "Warm night + brass", swatch: "#D6B160", bg: "#12110F" },
  { id: "cobalt", label: "Ink + cobalt", swatch: "#8AB4FF", bg: "#0B0D14" },
  { id: "teal", label: "Graphite + teal", swatch: "#5CC8B4", bg: "#141415" },
] as const;

type ThemeId = (typeof THEMES)[number]["id"];

function apply(id: ThemeId) {
  const root = document.documentElement;
  if (id === "original") delete root.dataset.theme;
  else root.dataset.theme = id;
}

export default function ThemePreview() {
  const [theme, setTheme] = useState<ThemeId>("original");

  // Restore the last pick, or take ?theme= from the URL.
  useEffect(() => {
    let initial: string | null = new URLSearchParams(location.search).get("theme");
    if (!initial) {
      try {
        initial = localStorage.getItem("preview-theme");
      } catch {}
    }
    const match = THEMES.find((t) => t.id === initial);
    if (match) {
      setTheme(match.id);
      apply(match.id);
    }
  }, []);

  const choose = (id: ThemeId) => {
    setTheme(id);
    apply(id);
    try {
      localStorage.setItem("preview-theme", id);
    } catch {}
  };

  return (
    <div
      role="radiogroup"
      aria-label="Theme preview"
      className="fixed bottom-4 end-4 z-[60] flex flex-col gap-1 p-1 rounded-xl border border-outline-variant/60 bg-surface-container-low/95 backdrop-blur text-xs shadow-lg"
    >
      <p className="px-3 pt-2 pb-1 font-mono text-on-surface-variant">Theme preview</p>
      {THEMES.map((t) => {
        const active = theme === t.id;
        return (
          <button
            key={t.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => choose(t.id)}
            className={`flex items-center gap-2 h-8 px-3 rounded-lg text-start transition-colors duration-150 ${
              active
                ? "bg-surface-container-high text-primary"
                : "text-on-surface-variant hover:text-primary hover:bg-surface-container"
            }`}
          >
            <span
              aria-hidden="true"
              className="w-3.5 h-3.5 rounded-full border border-white/15"
              style={{ background: `linear-gradient(90deg, ${t.bg} 50%, ${t.swatch} 50%)` }}
            />
            {t.label}
          </button>
        );
      })}
    </div>
  );
}
