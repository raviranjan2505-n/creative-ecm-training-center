import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section, Eyebrow } from "@/components/ui/Section";
import { Thumbnail } from "@/components/ui/Thumbnail";
import { CtaBand } from "@/components/ui/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, courseSchema } from "@/lib/structured-data";
import { buildMetadata } from "@/lib/seo";
import { courses, getCourseBySlug } from "@/data/courses";
import { serviceIconMap } from "@/components/ui/icon-map";

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) return {};
  return buildMetadata({
    title: course.name,
    description: course.description,
    path: `/courses/${course.slug}`,
    keywords: [course.name, course.category, ...course.covers],
  });
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) notFound();

  const related = courses.filter((p) => p.slug !== course.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Courses", path: "/courses" },
            { name: course.name, path: `/courses/${course.slug}` },
          ]),
          courseSchema({
            name: course.name,
            description: course.description,
            path: `/courses/${course.slug}`,
          }),
        ]}
      />
      <PageHero
        eyebrow={course.category}
        title={course.name}
        description={course.description}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Courses", href: "/courses" },
          { label: course.name },
        ]}
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <Thumbnail icon={serviceIconMap[course.icon]} label={course.category} size="lg" className="lg:sticky lg:top-24" />

          <div>
            <Eyebrow>Course Content</Eyebrow>
            <h2 className="mt-3 text-2xl font-bold text-navy">What You Will Learn</h2>
            <ul className="mt-6 space-y-3">
              {course.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange-ink" aria-hidden="true" />
                  <span className="text-sm text-foreground/85">{feature}</span>
                </li>
              ))}
            </ul>

            <h3 className="mt-8 font-semibold text-navy">Topics &amp; Tools</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {course.covers.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-foreground/80"
                >
                  {tech}
                </span>
              ))}
            </div>

            <Link
              href="/contact"
              className="focus-ring mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-orange-ink"
            >
              Enquire about this course
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Section>

      <Section tint>
        <Eyebrow>More Courses</Eyebrow>
        <h2 className="mt-3 text-2xl font-bold text-navy">You Might Also Like</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          {related.map((item, i) => (
            <Link
              key={item.slug}
              href={`/courses/${item.slug}`}
              className="focus-ring group overflow-hidden rounded-xl border border-border bg-white transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-navy/5"
            >
              <Thumbnail icon={serviceIconMap[item.icon]} index={i} label={item.category} />
              <div className="p-4">
                <p className="font-semibold text-navy">{item.name}</p>
                <p className="mt-1 text-xs text-muted">{item.shortDescription}</p>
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
