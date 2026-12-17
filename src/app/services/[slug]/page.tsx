import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section, Eyebrow } from "@/components/ui/Section";
import { CtaBand } from "@/components/ui/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, serviceSchema } from "@/lib/structured-data";
import { buildMetadata } from "@/lib/seo";
import { services, getServiceBySlug } from "@/data/services";
import { serviceIconMap } from "@/components/ui/icon-map";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return buildMetadata({
    title: service.title,
    description: service.description,
    path: `/services/${service.slug}`,
    keywords: [service.title, ...service.covers],
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const Icon = serviceIconMap[service.icon];
  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.title, path: `/services/${service.slug}` },
          ]),
          serviceSchema({
            name: service.title,
            description: service.description,
            path: `/services/${service.slug}`,
          }),
        ]}
      />
      <PageHero
        eyebrow="Our Services"
        title={service.title}
        description={service.description}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Eyebrow>What&apos;s Included</Eyebrow>
            <h2 className="mt-3 text-2xl font-bold text-navy">Key Features</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {service.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 rounded-lg border border-border bg-white p-4">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange-ink" aria-hidden="true" />
                  <span className="text-sm text-foreground/85">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="space-y-6">
            <div className="rounded-xl border border-border bg-surface p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-navy text-white">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-semibold text-navy">What It Covers</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {service.covers.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border bg-white px-3 py-1 text-xs font-medium text-foreground/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <Link
                href="/contact"
                className="focus-ring mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-orange-ink"
              >
                Talk to our team
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </Section>

      <Section tint>
        <Eyebrow>Related</Eyebrow>
        <h2 className="mt-3 text-2xl font-bold text-navy">Other Services</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          {related.map((item) => {
            const RelatedIcon = serviceIconMap[item.icon];
            return (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="focus-ring group flex items-start gap-3 rounded-xl border border-border bg-white p-5 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-navy/5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface-tint text-navy group-hover:bg-navy group-hover:text-white">
                  <RelatedIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-semibold text-navy">{item.title}</p>
                  <p className="mt-1 text-xs text-muted">{item.shortDescription}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </Section>

      <Section>
        <CtaBand />
      </Section>
    </>
  );
}
