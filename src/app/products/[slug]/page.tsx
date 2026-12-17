import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Box, Check, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section, Eyebrow } from "@/components/ui/Section";
import { Thumbnail } from "@/components/ui/Thumbnail";
import { CtaBand } from "@/components/ui/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, productSchema } from "@/lib/structured-data";
import { buildMetadata } from "@/lib/seo";
import { products, getProductBySlug } from "@/data/products";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return buildMetadata({
    title: product.name,
    description: product.description,
    path: `/products/${product.slug}`,
    keywords: [product.name, product.category, ...product.technologies],
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = products.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            { name: product.name, path: `/products/${product.slug}` },
          ]),
          productSchema({
            name: product.name,
            description: product.description,
            category: product.category,
            path: `/products/${product.slug}`,
          }),
        ]}
      />
      <PageHero
        eyebrow={product.category}
        title={product.name}
        description={product.description}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: product.name },
        ]}
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <Thumbnail icon={Box} label={product.category} size="lg" className="lg:sticky lg:top-24" />

          <div>
            <Eyebrow>Key Features</Eyebrow>
            <h2 className="mt-3 text-2xl font-extrabold text-navy">What It Does</h2>
            <ul className="mt-6 space-y-3">
              {product.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                  <span className="text-sm text-foreground/85">{feature}</span>
                </li>
              ))}
            </ul>

            <h3 className="mt-8 font-semibold text-navy">Built With</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.technologies.map((tech) => (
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
              className="focus-ring mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-orange"
            >
              Ask about this product
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Section>

      <Section tint>
        <Eyebrow>More Products</Eyebrow>
        <h2 className="mt-3 text-2xl font-extrabold text-navy">You Might Also Like</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          {related.map((item, i) => (
            <Link
              key={item.slug}
              href={`/products/${item.slug}`}
              className="focus-ring group overflow-hidden rounded-xl border border-border bg-white transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-navy/5"
            >
              <Thumbnail icon={Box} index={i} label={item.category} />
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
