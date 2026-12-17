import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Thumbnail } from "@/components/ui/Thumbnail";
import { serviceIconMap } from "@/components/ui/icon-map";
import { courses } from "@/data/courses";

export function CoursesPreview() {
  const featured = [courses[5], courses[0], courses[1], courses[2]];

  return (
    <Section>
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading eyebrow="Our Courses" title="Practical Training for a Career in Car Electronics" />
        <Button href="/courses" variant="ghost" withArrow className="shrink-0">
          View All Courses
        </Button>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {featured.map((course, i) => (
          <Link
            key={course.slug}
            href={`/courses/${course.slug}`}
            className="focus-ring group overflow-hidden rounded-2xl border border-border bg-white p-2 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-orange/40 hover:shadow-xl hover:shadow-navy/10"
          >
            <Thumbnail icon={serviceIconMap[course.icon]} index={i} label={course.category} />
            <div className="p-3 pb-4">
              <h3 className="font-semibold text-navy">{course.name}</h3>
              <p className="mt-1 text-sm text-muted">{course.shortDescription}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-orange-ink">
                View Details
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </Section>
  );
}
