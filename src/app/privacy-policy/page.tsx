import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: `How ${siteConfig.name} collects, uses, and protects your information.`,
  path: "/privacy-policy",
});

const sections = [
  {
    title: "Information We Collect",
    body: "We collect information you provide directly, such as your name, phone number and enquiry details that you send to us through our enquiry form, WhatsApp, phone or in person, along with standard technical data like browser type and IP address.",
  },
  {
    title: "How We Use Your Information",
    body: "We use collected information to respond to enquiries, provide the courses and repair services you ask for, and improve our website.",
  },
  {
    title: "Data Sharing",
    body: "We do not sell personal information. We may share data with trusted service providers who help us operate our website and deliver services, under confidentiality obligations.",
  },
  {
    title: "Data Security",
    body: "We implement industry-standard technical and organizational measures to protect your information against unauthorized access, alteration, or disclosure.",
  },
  {
    title: "Your Rights",
    body: "You may request access to, correction of, or deletion of your personal data at any time by contacting us on the phone numbers below.",
  },
  {
    title: "Contact Us",
    body: `Questions about this policy can be made by calling ${siteConfig.phones.map((p) => p.display).join(" or ")}, or by visiting us at ${siteConfig.address.oneLine}.`,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        title="Privacy Policy"
        description={`Last updated: November 2026. This policy explains how ${siteConfig.name} handles your information.`}
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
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
