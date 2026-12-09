import Link from "next/link";
import Icon from "./Icon";

interface PostRowProps {
  title: string;
  excerpt: string;
  date: string;
  href: string;
  category?: string;
  /** Heading level: h2 when the list sits right under the page's h1. */
  as?: "h2" | "h3";
}

// One row of a writing list: the whole row is the link.
export default function PostRow({ title, excerpt, date, href, category, as: Heading = "h3" }: PostRowProps) {
  const external = href.startsWith("http");
  return (
    <Link
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className="row-link block"
    >
      <Heading className="row-title font-sans text-h3 font-medium text-primary">
        {title}
      </Heading>
      <p className="mt-2 text-on-surface-variant max-w-[68ch]">{excerpt}</p>
      <span className="label flex items-center gap-2 mt-3 tabular-nums">
        {category && (
          <>
            <span>{category}</span>
            <span aria-hidden="true">·</span>
          </>
        )}
        {date}
        <Icon name={external ? "arrowUpRight" : "arrowRight"} size={16} className="arrow rtl:-scale-x-100" />
      </span>
    </Link>
  );
}
