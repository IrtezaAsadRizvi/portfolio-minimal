import { getContent, type Locale } from "@/lib/i18n";
import PostRow from "./PostRow";
import Section from "./Section";

export default function WebdevWritings({ locale }: { locale: Locale }) {
  const dict = getContent(locale);
  const { sectionTitle, filterCategories } = dict.webdev.writings;
  const allowed = new Set<string>(filterCategories);
  const posts = dict.writing.posts.filter((p) => allowed.has(p.category));
  if (posts.length === 0) return null;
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
