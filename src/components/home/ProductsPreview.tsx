import Link from "next/link";
import { ArrowRight, Box } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Thumbnail } from "@/components/ui/Thumbnail";
import { products } from "@/data/products";

export function ProductsPreview() {
  const featured = products.slice(0, 4);

  return (
    <Section>
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading
          eyebrow="Our Products"
          title="Powerful Digital Products for Modern Businesses"
        />
        <Button href="/products" variant="ghost" withArrow className="shrink-0">
          View All Products
        </Button>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {featured.map((product, i) => (
          <Link
            key={product.slug}
            href={`/products/${product.slug}`}
            className="focus-ring group overflow-hidden rounded-2xl border border-border bg-white p-2 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-orange/40 hover:shadow-xl hover:shadow-navy/10"
          >
            <Thumbnail icon={Box} index={i} label={product.category} />
            <div className="p-3 pb-4">
              <h3 className="font-semibold text-navy">{product.name}</h3>
              <p className="mt-1 text-sm text-muted">{product.shortDescription}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-orange">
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
