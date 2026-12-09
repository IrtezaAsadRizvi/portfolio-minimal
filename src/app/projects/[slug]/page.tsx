import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import Button from "@/components/Button";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import { caseStudies, caseStudySlugs } from "@/data/en/case-studies";
import { buildMetadata } from "@/lib/metadata";
import enProjects from "@/data/en/projects.json";

const SITE_URL = "https://irtezaasadrizvi.github.io";

export function generateStaticParams() {
  return caseStudySlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies[slug];
  if (!study) return {};
  return buildMetadata("en", `/projects/${slug}`, {
    title: study.metaTitle,
    description: study.metaDescription,
  }, { englishOnly: true });
}

export default async function ProjectCaseStudy({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = caseStudies[slug];
  if (!study) notFound();

  const project = enProjects.projects.find(
    (p) => "slug" in p && (p as { slug?: string }).slug === slug,
  );

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: study.title,
    description: study.metaDescription,
    url: `${SITE_URL}/projects/${slug}`,
    author: {
      "@type": "Person",
      name: "Irteza Asad Rizvi",
      url: SITE_URL,
    },
    publisher: {
      "@type": "Person",
      name: "Irteza Asad Rizvi",
      url: SITE_URL,
    },
    inLanguage: "en",
    isAccessibleForFree: true,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/projects/${slug}`,
    },
  };

  return (
    <>
      <Breadcrumb
        items={[
          { name: "Home", href: "/" },
          { name: "Projects", href: "/projects" },
          { name: study.title, href: `/projects/${slug}` },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <Navigation locale="en" />
      <main>
        <article>
          <PageHeader title={study.title} description={study.intro} eyebrow={study.tagline}>
            {project?.stack && project.stack.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-1 label">
                {project.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={study.githubUrl}>View on GitHub</Button>
              <Button href="/contact" variant="secondary">
                Hire me for similar work
              </Button>
            </div>
          </PageHeader>

          {study.sections.map((section) => (
            <Section key={section.heading} title={section.heading}>
              <div className="space-y-5 max-w-[68ch]">
                {section.paragraphs.map((p, j) => (
                  <p key={j} className={j === 0 ? "text-lead text-on-surface" : "text-on-surface"}>
                    {p}
                  </p>
                ))}
              </div>
            </Section>
          ))}

          <Section className="pb-[var(--padt)]!">
            <div className="flex flex-wrap gap-x-8 gap-y-2 pt-8 border-t border-outline-variant/60">
              <Link href="/projects" className="link inline-flex items-center h-11">
                ← All projects
              </Link>
              <Link href="/ai" className="link inline-flex items-center h-11">
                More on AI engineering →
              </Link>
              <Link href="/writing" className="link inline-flex items-center h-11">
                Writing on AI & engineering →
              </Link>
            </div>
          </Section>
        </article>
      </main>
      <Footer locale="en" />
    </>
  );
}
