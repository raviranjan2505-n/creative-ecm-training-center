import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Thumbnail } from "@/components/ui/Thumbnail";
import { CtaBand } from "@/components/ui/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/structured-data";
import { buildMetadata } from "@/lib/seo";
import { courses } from "@/data/courses";
import { serviceIconMap } from "@/components/ui/icon-map";

export const metadata: Metadata = buildMetadata({
  title: "Courses",
  description:
    "Hands-on car-electronics courses: E.C.M. repair, E.C.U programming, car scanning & diagnostics, key coding, air bag programming, sensor testing and wiring. Creative ECM Training Centre, Sakri, Bihar.",
  path: "/courses",
  keywords: ["ECM repair course", "ECU programming course", "car scanning training", "key coding course", "auto electronics training Bihar"],
});

export default function CoursesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Courses", path: "/courses" }])}
      />
      <PageHero
        eyebrow="Our Courses"
        title="Our Courses"
        description="Practical, workshop-based training in car electronics. Call us for batch dates, duration and fees."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Courses" }]}
      />

      <Section>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course, i) => (
            <Link
              key={course.slug}
              href={`/courses/${course.slug}`}
              className="focus-ring group overflow-hidden rounded-xl border border-border bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-navy/5"
            >
              <Thumbnail icon={serviceIconMap[course.icon]} index={i} label={course.category} />
              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-orange-ink">
                  {course.category}
                </p>
                <h2 className="mt-1.5 text-lg font-semibold text-navy">{course.name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{course.shortDescription}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-orange-ink">
                  View Details
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <Section tint>
        <CtaBand
          title="Want to Join a Course?"
          description="Call or WhatsApp us to ask about upcoming batches, duration and fees."
        />
      </Section>
    </>
  );
}
