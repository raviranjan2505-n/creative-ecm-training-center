import type { Metadata } from "next";
import Link from "next/link";
import { Box, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Thumbnail } from "@/components/ui/Thumbnail";
import { CtaBand } from "@/components/ui/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/structured-data";
import { buildMetadata } from "@/lib/seo";
import { products } from "@/data/products";

export const metadata: Metadata = buildMetadata({
  title: "Products",
  description:
    "Explore Raybits Technology's suite of digital products — FinTrack, RayCRM, TaskPro, EduLearn, HealthPlus and our headless e-commerce platform.",
  path: "/products",
  keywords: ["Raybits products", "FinTrack", "RayCRM", "TaskPro", "EduLearn", "HealthPlus"],
});

export default function ProductsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Products", path: "/products" }])}
      />
      <PageHero
        eyebrow="Our Products"
        title="Our Products"
        description="Powerful digital products for modern businesses — built by us, ready to adapt to you."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Products" }]}
      />

      <Section>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, i) => (
            <Link
              key={product.slug}
              href={`/products/${product.slug}`}
              className="focus-ring group overflow-hidden rounded-xl border border-border bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-navy/5"
            >
              <Thumbnail icon={Box} index={i} label={product.category} />
              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-orange">
                  {product.category}
                </p>
                <h2 className="mt-1.5 text-lg font-semibold text-navy">{product.name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{product.shortDescription}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-orange">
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
          title="Build Your Custom Product"
          description="Turn your idea into a powerful digital product."
        />
      </Section>
    </>
  );
}
