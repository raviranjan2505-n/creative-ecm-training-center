import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MapPin, Briefcase, BarChart3, Check } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section, Eyebrow } from "@/components/ui/Section";
import { ApplicationForm } from "@/components/careers/ApplicationForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, jobPostingSchema } from "@/lib/structured-data";
import { buildMetadata } from "@/lib/seo";
import { jobs, getJobBySlug } from "@/data/careers";

export function generateStaticParams() {
  return jobs.map((job) => ({ slug: job.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const job = getJobBySlug(slug);
  if (!job) return {};
  return buildMetadata({
    title: job.title,
    description: job.description,
    path: `/careers/${job.slug}`,
    keywords: [job.title, job.department, ...job.skills],
  });
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const job = getJobBySlug(slug);
  if (!job) notFound();

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Careers", path: "/careers" },
            { name: job.title, path: `/careers/${job.slug}` },
          ]),
          jobPostingSchema({
            title: job.title,
            description: job.description,
            department: job.department,
            location: job.location,
            employmentType: job.type,
          }),
        ]}
      />
      <PageHero
        eyebrow={job.department}
        title={job.title}
        description={job.description}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Careers", href: "/careers" },
          { label: job.title },
        ]}
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <div className="flex flex-wrap gap-4 text-sm text-muted">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-orange" aria-hidden="true" /> {job.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Briefcase className="h-4 w-4 text-orange" aria-hidden="true" /> {job.type}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BarChart3 className="h-4 w-4 text-orange" aria-hidden="true" /> {job.experience}
              </span>
            </div>

            <Eyebrow>Responsibilities</Eyebrow>
            <ul className="mt-3 space-y-3">
              {job.responsibilities.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                  <span className="text-sm text-foreground/85">{item}</span>
                </li>
              ))}
            </ul>

            <Eyebrow>Requirements</Eyebrow>
            <ul className="mt-3 space-y-3">
              {job.requirements.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                  <span className="text-sm text-foreground/85">{item}</span>
                </li>
              ))}
            </ul>

            <h3 className="mt-8 font-semibold text-navy">Skills</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {job.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-foreground/80"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <aside className="rounded-xl border border-border bg-surface p-6 lg:sticky lg:top-24">
            <h3 className="font-semibold text-navy">Apply for This Role</h3>
            <p className="mt-1 text-sm text-muted">
              We reply to every application, usually within a week.
            </p>
            <div className="mt-6">
              <ApplicationForm jobTitle={job.title} />
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
