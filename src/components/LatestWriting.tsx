import Link from "next/link";
import { getContent, type Locale } from "@/lib/i18n";
import Icon from "./Icon";
import Section from "./Section";

export default function LatestWriting({ locale }: { locale: Locale }) {
  const { sectionTitle, posts } = getContent(locale).common.latestWriting;
  return (
    <Section title={sectionTitle}>
      <ul className="rows">
        {posts.map((post) => {
          const external = post.href.startsWith("http");
          return (
            <li key={post.title}>
              <Link
                href={post.href}
                {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                className="row-link py-5! flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-x-8 gap-y-1"
              >
                <h3 className="row-title text-h3 font-medium text-primary">{post.title}</h3>
                <span className="label flex items-center gap-2 shrink-0 tabular-nums">
                  {post.date}
                  <Icon name={external ? "arrowUpRight" : "arrowRight"} size={16} className="arrow" />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
