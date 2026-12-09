import type { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  description?: ReactNode;
  /** A short line above the heading (a category, a date). */
  eyebrow?: ReactNode;
  children?: ReactNode;
}

// The head of every inner page: the heading, then its lead right under it.
// It enters once on load, then stands.
export default function PageHeader({ title, description, eyebrow, children }: PageHeaderProps) {
  return (
    <header className="page-head relative isolate pt-[calc(var(--nav)+72px)] pb-4">
      <div aria-hidden="true" className="ground" />
      <div className="wrap">
        {eyebrow && <p className="label mb-5 enter-item" style={{ animationDelay: "0ms" }}>{eyebrow}</p>}
        <h1 className="text-h1 text-primary max-w-[20ch]">
          <span className="enter-mask">
            <span>{title}</span>
          </span>
        </h1>
        {description && (
          <p className="mt-8 text-lead text-on-surface max-w-[62ch] enter-item">{description}</p>
        )}
        {children && (
          <div className="enter-item" style={{ ["--i" as string]: 1 }}>
            {children}
          </div>
        )}
      </div>
    </header>
  );
}
