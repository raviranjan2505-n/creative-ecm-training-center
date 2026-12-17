import type { Metadata } from "next";
import { Newspaper } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Blog",
  description: "Insights on web, mobile, cloud, and AI from the Raybits Technology team.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <PageHero title="Blog" breadcrumb={[{ label: "Home", href: "/" }, { label: "Blog" }]} />
      <Section>
        <div className="mx-auto flex max-w-md flex-col items-center rounded-2xl border border-dashed border-border py-16 text-center">
          <Newspaper className="h-10 w-10 text-orange" aria-hidden="true" />
          <h2 className="mt-4 text-lg font-semibold text-navy">Articles coming soon</h2>
          <p className="mt-2 text-sm text-muted">
            We&apos;re writing about the engineering and design work behind our projects. Check back
            soon.
          </p>
        </div>
      </Section>
    </>
  );
}
