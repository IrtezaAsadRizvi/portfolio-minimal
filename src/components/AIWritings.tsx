import { getContent, type Locale } from "@/lib/i18n";
import PostRow from "./PostRow";
import Section from "./Section";

export default function AIWritings({ locale }: { locale: Locale }) {
  const dict = getContent(locale);
  const { sectionTitle } = dict.ai.writings;
  const posts = dict.writing.posts.filter((p) => p.category === "AI");
  return (
    <Section title={sectionTitle}>
      <ul className="rows">
        {posts.map((post) => (
          <li key={post.title}>
            <PostRow title={post.title} excerpt={post.excerpt} date={post.date} href={post.href} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
