import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Briefcase, ArrowRight, Clock3, Globe2, GraduationCap } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section, Eyebrow, SectionHeading } from "@/components/ui/Section";
import { CtaBand } from "@/components/ui/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/structured-data";
import { buildMetadata } from "@/lib/seo";
import { jobs } from "@/data/careers";

export const metadata: Metadata = buildMetadata({
  title: "Careers",
  description:
    "Build your career with technology that creates tomorrow. Explore open roles at Raybits Technology in engineering, design, and infrastructure.",
  path: "/careers",
  keywords: ["Raybits careers", "tech jobs India", "remote developer jobs"],
});

const perks = [
  { icon: Clock3, title: "Flexible Work", description: "Hybrid and remote options across roles." },
  { icon: GraduationCap, title: "Learning & Growth", description: "A budget and time for leveling up." },
  { icon: Globe2, title: "Global Exposure", description: "Work with clients across five countries." },
];

export default function CareersPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Careers", path: "/careers" }])}
      />
      <PageHero
        eyebrow="Join Our Team"
        title="Build Your Career With Purpose"
        description="We believe in people, ideas, and innovation. We offer a collaborative environment, continuous learning, and real opportunities to grow global careers."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Careers" }]}
      />

      <Section>
        <div className="grid gap-5 sm:grid-cols-3">
          {perks.map((perk) => (
            <div key={perk.title} className="flex items-start gap-3 rounded-xl border border-border bg-white p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface-tint text-orange">
                <perk.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-semibold text-navy">{perk.title}</p>
                <p className="mt-1 text-xs text-muted">{perk.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section tint>
        <SectionHeading eyebrow="Why Work With Us" title="Open Positions" />
        <div className="mt-8 space-y-4">
          {jobs.map((job) => (
            <Link
              key={job.slug}
              href={`/careers/${job.slug}`}
              className="focus-ring group flex flex-col gap-3 rounded-xl border border-border bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-orange/40 hover:shadow-lg hover:shadow-navy/5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-semibold text-navy">{job.title}</p>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> {job.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase className="h-3.5 w-3.5" aria-hidden="true" /> {job.type}
                  </span>
                  <span>{job.experience}</span>
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-orange">
                View Role
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-8 rounded-2xl border border-border bg-white p-8 sm:grid-cols-2 sm:items-center">
          <div>
            <Eyebrow>Our Office</Eyebrow>
            <h2 className="mt-3 text-2xl font-extrabold text-navy">We&apos;d Love to Hear From You</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Don&apos;t see a role that fits? Send us your resume anyway — we&apos;re always looking for
              great people.
            </p>
          </div>
          <div className="flex sm:justify-end">
            <Link
              href="/contact"
              className="focus-ring inline-flex h-12 items-center gap-2 rounded-full bg-navy px-6 text-sm font-semibold text-white hover:bg-navy-deep"
            >
              Send Your Resume
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Section>

      <Section tint>
        <CtaBand />
      </Section>
    </>
  );
}
