import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import Button from "@/components/Button";
import Panel from "@/components/Panel";
import { nativePosts, nativePostSlugs } from "@/data/en/posts";
import { buildMetadata, OG_IMAGE } from "@/lib/metadata";
import { getHeadings, getPostMarkdown, getReadingMinutes } from "@/lib/article";
import ArticleBody from "@/components/article/ArticleBody";
import ReadingProgress from "@/components/article/ReadingProgress";
import TableOfContents from "@/components/article/TableOfContents";

const SITE_URL = "https://irtezaasadrizvi.github.io";
const AUTHOR = "Irteza Asad";

export function generateStaticParams() {
  return nativePostSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = nativePosts[slug];
  if (!post) return {};
  const path = `/writing/${slug}`;
  const base = buildMetadata(
    "en",
    path,
    { title: post.metaTitle, description: post.metaDescription },
    { englishOnly: true },
  );
  const published = new Date(post.date).toISOString();
  // Posts with a cover use it as the share image instead of the site default.
  const shareImage = post.cover
    ? { url: post.cover.og, width: post.cover.width, height: post.cover.height, alt: post.cover.alt }
    : undefined;
  return {
    ...base,
    keywords: post.keywords,
    authors: [{ name: AUTHOR, url: SITE_URL }],
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: published,
      modifiedTime: published,
      authors: [AUTHOR],
      section: post.category,
      tags: post.keywords,
      ...(shareImage && { images: [shareImage] }),
    },
    ...(shareImage && {
      twitter: { ...base.twitter, images: [shareImage.url] },
    }),
  };
}

export default async function NativePostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = nativePosts[slug];
  if (!post) notFound();

  const markdown = getPostMarkdown(post);
  const headings = getHeadings(markdown);
  const minutes = getReadingMinutes(markdown);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    url: `${SITE_URL}/writing/${slug}`,
    datePublished: new Date(post.date).toISOString(),
    dateModified: new Date(post.date).toISOString(),
    articleSection: post.category,
    keywords: post.keywords?.join(", "),
    wordCount: markdown.split(/\s+/).filter(Boolean).length,
    timeRequired: `PT${minutes}M`,
    image: `${SITE_URL}${post.cover?.og ?? OG_IMAGE.url}`,
    inLanguage: "en",
    isAccessibleForFree: true,
    author: {
      "@type": "Person",
      name: AUTHOR,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Person",
      name: AUTHOR,
      url: SITE_URL,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/writing/${slug}`,
    },
  };


  return (
    <>
      <Breadcrumb
        items={[
          { name: "Home", href: "/" },
          { name: "Writing", href: "/writing" },
          { name: post.title, href: `/writing/${slug}` },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <Navigation locale="en" />
      <ReadingProgress />
      <main className="relative isolate pt-[calc(var(--nav)+72px)] pb-[var(--padt)]">
        <div aria-hidden="true" className="ground" />
        <div className="wrap xl:grid xl:grid-cols-[minmax(0,1fr)_15rem] xl:gap-16">
          <article className="max-w-[42rem] mx-auto xl:mx-0 xl:ms-auto w-full">
            <header className="mb-14">
              <p className="label flex flex-wrap items-center gap-x-3 gap-y-1 mb-6 enter-item" style={{ animationDelay: "0ms" }}>
                <span className="text-accent">{post.category}</span>
                <span aria-hidden>·</span>
                <time dateTime={post.date}>{post.dateLabel}</time>
                <span aria-hidden>·</span>
                <span>{minutes} min read</span>
              </p>
              <h1 className="text-h1 text-primary mb-8">
                <span className="enter-mask">
                  <span>{post.title}</span>
                </span>
              </h1>
              {/* Markdown posts render exactly as written, so no extra summary here. */}
              {!post.bodyFile && (
                <p className="text-lead text-on-surface text-pretty enter-item">{post.excerpt}</p>
              )}
              <p
                className="mt-8 pt-6 border-t border-outline-variant/60 text-sm text-on-surface-variant enter-item"
                style={{ ["--i" as string]: 1 }}
              >
                By <span className="text-on-surface">{AUTHOR}</span>
              </p>
            </header>

            {post.cover && (
              <figure className="mb-14 -mx-6 sm:mx-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={post.cover.src}
                  alt={post.cover.alt}
                  width={post.cover.width}
                  height={post.cover.height}
                  fetchPriority="high"
                  className="w-full h-auto sm:rounded-(--r-md) border-y sm:border border-outline-variant/40"
                />
              </figure>
            )}

            {post.tldr.length > 0 && (
              <Panel className="mb-14">
              <aside className="p-6 sm:p-7">
                <p className="label text-accent! mb-4">TL;DR</p>
                <ul className="space-y-3 text-on-surface">
                  {post.tldr.map((line, i) => (
                    <li key={i} className="flex gap-3">
                      <span aria-hidden className="mt-[0.7em] h-1 w-1 shrink-0 rounded-full bg-accent" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </aside>
              </Panel>
            )}

            <ArticleBody markdown={markdown} />

            <div className="mt-20 pt-8 border-t border-outline-variant/60 flex flex-wrap items-center gap-x-8 gap-y-3">
              <Link href="/writing" className="link inline-flex items-center h-11">
                ← All writing
              </Link>
              <Link href="/projects" className="link inline-flex items-center h-11">
                See the projects →
              </Link>
              <Button href="/contact" className="ms-auto">
                Hire me →
              </Button>
            </div>
          </article>

          <aside className="hidden xl:block">
            <div className="sticky top-[calc(var(--nav)+32px)]">
              <TableOfContents headings={headings} />
            </div>
          </aside>
        </div>
      </main>
      <Footer locale="en" />
    </>
  );
}
