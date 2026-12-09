import Link from "next/link";
import Icon from "./Icon";

interface ProjectItemProps {
  title: string;
  tag: string;
  description: string;
  stack: string[];
  link: {
    label: string;
    href: string;
  };
  /** Heading level: h2 when the list sits right under the page's h1. */
  as?: "h2" | "h3";
}

// One row of a project list: the whole row is the link.
export default function ProjectItem({
  title,
  tag,
  description,
  stack,
  link,
  as: Heading = "h3",
}: ProjectItemProps) {
  return (
    <Link
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className="row-link block"
    >
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <Heading className="row-title font-sans text-h3 font-medium text-primary">{title}</Heading>
        <p className="label">{tag}</p>
      </div>
      <div className="mt-2">
        <p className="text-on-surface-variant max-w-[62ch]">{description}</p>
        {stack.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 label">
            {stack.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        )}
      </div>
      <span className="label flex items-center gap-1.5 mt-4">
        {link.label}
        <Icon name="arrowUpRight" size={16} className="arrow" />
      </span>
    </Link>
  );
}
