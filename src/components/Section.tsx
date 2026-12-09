import type { ReactNode } from "react";
import Aura from "./Aura";

interface SectionProps {
  /** The section's heading. */
  title?: ReactNode;
  /** Anything that sits beside the heading (filters). */
  aside?: ReactNode;
  children: ReactNode;
  id?: string;
  className?: string;
  /** A slow glow behind the whole section (for sections that hold glass cards). */
  aura?: boolean;
}

// The page's one block template: the heading on top, the content across the full width under it.
export default function Section({ title, aside, children, id, className = "", aura = false }: SectionProps) {
  return (
    <section id={id} className={`section ${aura ? "relative isolate" : ""} ${className}`}>
      {aura && <Aura />}
      <div className="wrap">
        {(title || aside) && (
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-6 mb-10 lg:mb-12">
            {title && <h2 className="text-h2 text-primary">{title}</h2>}
            {aside}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
