import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = buildMetadata({
  title: "Terms & Conditions",
  description: `The terms governing your use of ${siteConfig.name}'s website and services.`,
  path: "/terms-and-conditions",
});

const sections = [
  {
    title: "Acceptance of Terms",
    body: `By accessing this website, you agree to be bound by these Terms & Conditions and our Privacy Policy. If you do not agree, please discontinue use of the site.`,
  },
  {
    title: "Use of Services",
    body: "Our courses and workshop services are provided for lawful purposes only. You agree not to misuse the website or attempt to disrupt its normal operation.",
  },
  {
    title: "Intellectual Property",
    body: `All content on this website, including the ${siteConfig.name} name, logo, and branding, is the property of ${siteConfig.name} and may not be used without written permission.`,
  },
  {
    title: "Limitation of Liability",
    body: `${siteConfig.name} is not liable for indirect, incidental, or consequential damages arising from use of this website or our services, to the extent permitted by law.`,
  },
  {
    title: "Changes to Terms",
    body: "We may update these terms from time to time. Continued use of the website after changes constitutes acceptance of the revised terms.",
  },
  {
    title: "Governing Law",
    body: "These terms are governed by the laws of India, without regard to conflict of law principles.",
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        title="Terms & Conditions"
        description="Last updated: January 2026."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Terms & Conditions" }]}
      />
      <Section>
        <div className="mx-auto max-w-3xl space-y-8">
          {sections.map((section) => (
            <div key={section.title}>
              <h2 className="text-xl font-bold text-navy">{section.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{section.body}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
