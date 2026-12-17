import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Layers, ArrowRight, TrendingUp } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section, Eyebrow } from "@/components/ui/Section";
import { Thumbnail } from "@/components/ui/Thumbnail";
import { CtaBand } from "@/components/ui/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/structured-data";
import { buildMetadata } from "@/lib/seo";
import { portfolioProjects, getProjectBySlug } from "@/data/portfolio";

export function generateStaticParams() {
  return portfolioProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return buildMetadata({
    title: project.title,
    description: project.summary,
    path: `/portfolio/${project.slug}`,
    keywords: [project.title, project.industry, ...project.technologies],
  });
}

export default async function PortfolioDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const related = portfolioProjects.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Portfolio", path: "/portfolio" },
          { name: project.title, path: `/portfolio/${project.slug}` },
        ])}
      />
      <PageHero
        eyebrow={project.industry}
        title={project.title}
        description={project.summary}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Portfolio", href: "/portfolio" },
          { label: project.title },
        ]}
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            <Thumbnail icon={Layers} label={project.industry} size="lg" />
            <dl className="grid grid-cols-2 gap-4 rounded-xl border border-border bg-surface p-5 text-sm">
              <div>
                <dt className="text-muted">Client</dt>
                <dd className="font-semibold text-navy">{project.client}</dd>
              </div>
              <div>
                <dt className="text-muted">Industry</dt>
                <dd className="font-semibold text-navy">{project.industry}</dd>
              </div>
              <div className="col-span-2">
                <dt className="text-muted">Categories</dt>
                <dd className="mt-1 flex flex-wrap gap-1.5">
                  {project.categories.map((cat) => (
                    <span key={cat} className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-navy border border-border">
                      {cat}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </div>

          <div>
            <Eyebrow>The Challenge</Eyebrow>
            <p className="mt-3 text-base leading-relaxed text-foreground/85">{project.challenge}</p>

            <Eyebrow>Our Solution</Eyebrow>
            <p className="mt-3 text-base leading-relaxed text-foreground/85">{project.solution}</p>

            <Eyebrow>Results</Eyebrow>
            <ul className="mt-3 space-y-3">
              {project.results.map((result) => (
                <li key={result} className="flex items-start gap-3">
                  <TrendingUp className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                  <span className="text-sm font-medium text-navy">{result}</span>
                </li>
              ))}
            </ul>

            <h3 className="mt-8 font-semibold text-navy">Technologies</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span key={tech} className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-foreground/80">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section tint>
        <Eyebrow>More Case Studies</Eyebrow>
        <h2 className="mt-3 text-2xl font-extrabold text-navy">Related Projects</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          {related.map((item, i) => (
            <Link
              key={item.slug}
              href={`/portfolio/${item.slug}`}
              className="focus-ring group overflow-hidden rounded-xl border border-border bg-white transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-navy/5"
            >
              <Thumbnail icon={Layers} index={i} label={item.industry} />
              <div className="p-4">
                <p className="font-semibold text-navy">{item.title}</p>
                <p className="mt-1 text-xs text-muted">{item.summary}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-orange">
                  View Project <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <Section>
        <CtaBand />
      </Section>
    </>
  );
}
