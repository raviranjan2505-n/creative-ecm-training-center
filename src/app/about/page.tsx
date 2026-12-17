import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading, Eyebrow } from "@/components/ui/Section";
import { Stats } from "@/components/home/Stats";
import { ValuesGrid } from "@/components/ui/ValuesGrid";
import { CtaBand } from "@/components/ui/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/structured-data";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/data/site";
import { WorkshopIllustration } from "@/components/ui/illustrations/WorkshopIllustration";

export const metadata: Metadata = buildMetadata({
  title: "About Us",
  description:
    "Creative ECM Training Centre & Workshop (CETC), Sakri, Bihar — a car-electronics training centre and workshop led by Er. Zeeshan Reza, Director.",
  path: "/about",
  keywords: ["about CETC", "Creative ECM Training Centre", "ECM training Sakri", "Zeeshan Reza"],
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
      <PageHero
        eyebrow="Learn. Repair. Program."
        title="About Creative ECM Training Centre"
        breadcrumb={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <Eyebrow>Who We Are</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy">
              A training centre that is also a working workshop
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Creative ECM Training Centre &amp; Workshop (CETC) is located on NH-57 in Narpati
              Nagar, Sakri, Bihar. It is led by {siteConfig.director.name}, {siteConfig.director.role}.
              We repair and program the electronic modules that control modern cars — and we teach
              those skills to mechanics, technicians and newcomers who want to work in car
              electronics.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Because the workshop and the training centre are the same place, learners see real
              faults on real modules — not just theory. Our services include car scanning, E.C.M.
              repair, E.C.U programming, key coding, air bag programming, sensor testing and wiring
              checking.
            </p>
          </div>
          <div className="relative overflow-hidden rounded-2xl border border-border">
            <WorkshopIllustration className="h-full w-full" />
          </div>
        </div>
      </Section>

      <Stats />

      <Section tint>
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="rounded-xl border border-border bg-white p-7">
            <Eyebrow>Our Mission</Eyebrow>
            <p className="mt-3 text-lg leading-relaxed text-navy">
              To repair car electronics honestly and to train skilled technicians who can do the
              same with confidence.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-white p-7">
            <Eyebrow>Our Vision</Eyebrow>
            <p className="mt-3 text-lg leading-relaxed text-navy">
              To be the first name people in the region think of for ECM, ECU and car-electronics
              training and repair.
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading align="center" eyebrow="What We Stand For" title="Our Values" className="mx-auto" />
        <div className="mt-10">
          <ValuesGrid />
        </div>
      </Section>

      <Section>
        <CtaBand />
      </Section>
    </>
  );
}
