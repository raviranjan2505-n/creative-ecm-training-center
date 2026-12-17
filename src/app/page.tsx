import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Stats } from "@/components/home/Stats";
import { AboutPreview } from "@/components/home/AboutPreview";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { CoursesPreview } from "@/components/home/CoursesPreview";
import { Section } from "@/components/ui/Section";
import { CtaBand } from "@/components/ui/CtaBand";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = buildMetadata({
  title: `${siteConfig.name} | ${siteConfig.tagline}`,
  description: siteConfig.description,
  path: "/",
  keywords: [
    "Creative ECM Training Centre",
    "ECM repair",
    "ECU programming",
    "car scanning",
    "key coding",
    "air bag programming",
    "ECM training Bihar",
    "Sakri",
  ],
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <AboutPreview />
      <ServicesPreview />
      <CoursesPreview />
      <Section>
        <CtaBand />
      </Section>
    </>
  );
}
