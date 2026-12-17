import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { CtaBand } from "@/components/ui/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/structured-data";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Portfolio",
  description:
    "Real projects, real results. Explore case studies across web apps, mobile apps, cloud, AI and UI/UX from Raybits Technology.",
  path: "/portfolio",
  keywords: ["Raybits portfolio", "case studies", "client projects"],
});

export default function PortfolioPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Portfolio", path: "/portfolio" }])}
      />
      <PageHero
        eyebrow="Our Work"
        title="Portfolio"
        description="Real projects. Real results."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Portfolio" }]}
      />

      <Section>
        <PortfolioGrid />
      </Section>

      <Section tint>
        <CtaBand />
      </Section>
    </>
  );
}
