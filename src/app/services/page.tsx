import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { CtaBand } from "@/components/ui/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/structured-data";
import { buildMetadata } from "@/lib/seo";
import { services } from "@/data/services";
import { serviceIconMap } from "@/components/ui/icon-map";

export const metadata: Metadata = buildMetadata({
  title: "Services",
  description:
    "Car scanning, E.C.M. repair, E.C.U programming, key coding, air bag programming, sensor testing and wiring checking at Creative ECM Training Centre & Workshop, Sakri, Bihar.",
  path: "/services",
  keywords: ["car scanning", "ECM repair", "ECU programming", "key coding", "air bag programming", "sensor testing", "wiring checking"],
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])}
      />
      <PageHero
        eyebrow="Our Services"
        title="Our Services"
        description="Professional car-electronics diagnosis, repair and programming from our workshop."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      <Section>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = serviceIconMap[service.icon];
            return (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="focus-ring group flex flex-col rounded-xl border border-border bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-orange/40 hover:shadow-lg hover:shadow-navy/5"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-surface-tint text-navy transition-colors group-hover:bg-navy group-hover:text-white">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h2 className="mt-5 text-lg font-semibold text-navy">{service.title}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {service.shortDescription}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-orange-ink">
                  Learn more
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </Section>

      <Section tint>
        <CtaBand
          title="Not Sure What Your Car Needs?"
          description="Call us and describe the problem — we'll tell you how we can help."
          ctaLabel="Contact Us"
        />
      </Section>
    </>
  );
}
