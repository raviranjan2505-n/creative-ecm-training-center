import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { services } from "@/data/services";
import { serviceIconMap } from "@/components/ui/icon-map";

export function ServicesPreview() {
  return (
    <Section tint className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"
      />
      <SectionHeading
        align="center"
        eyebrow="Our Services"
        title="What We Do"
        description="Professional car-electronics services from a working workshop — scanning, repair and programming."
        className="relative mx-auto"
      />

      <div className="relative mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => {
          const Icon = serviceIconMap[service.icon];
          return (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="focus-ring group flex items-start gap-4 rounded-2xl border border-border bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-orange/40 hover:shadow-xl hover:shadow-navy/10"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-surface-tint text-navy transition-colors group-hover:bg-gradient-to-br group-hover:from-orange group-hover:to-gold group-hover:text-white">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-navy">{service.title}</h3>
                <p className="mt-1 text-sm text-muted">{service.shortDescription}</p>
              </div>
              <ArrowRight
                className="mt-1 h-5 w-5 shrink-0 text-orange-ink opacity-0 transition-opacity group-hover:opacity-100"
                aria-hidden="true"
              />
            </Link>
          );
        })}
      </div>

      <div className="relative mt-10 flex justify-center">
        <Button href="/services" variant="secondary" withArrow size="lg">
          View All Services
        </Button>
      </div>
    </Section>
  );
}
