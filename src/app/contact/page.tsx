import type { Metadata } from "next";
import { Phone, MapPin, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section, Eyebrow } from "@/components/ui/Section";
import { ContactForm } from "@/components/contact/ContactForm";
import { YouTubeIcon } from "@/components/ui/SocialIcons";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/structured-data";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us",
  description:
    "Call, WhatsApp or visit Creative ECM Training Centre & Workshop, NH-57, Narpati Nagar, Sakri, Bihar - 847239 for ECM repair, ECU programming, car scanning and training.",
  path: "/contact",
  keywords: ["contact Creative ECM Training Centre", "ECM repair Sakri", "car scanning Bihar"],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])}
      />
      <PageHero
        eyebrow="Get In Touch"
        title="Visit, Call or Message Us"
        description="Ask about a course, or tell us what is wrong with your car — we are happy to help."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div className="rounded-2xl border border-border bg-white p-6 sm:p-8">
            <h2 className="text-xl font-bold text-navy">Send an Enquiry</h2>
            <p className="mt-1 text-sm text-muted">
              Fill this in and we&apos;ll open WhatsApp with your message ready to send.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-border bg-surface p-6">
              <Eyebrow>Our Contact Details</Eyebrow>
              <p className="mt-4 text-sm font-semibold text-navy">
                {siteConfig.director.name}, {siteConfig.director.role}
              </p>
              <ul className="mt-4 space-y-4 text-sm">
                {siteConfig.phones.map((p) => (
                  <li key={p.tel} className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-orange-ink" aria-hidden="true" />
                    <a href={`tel:${p.tel}`} className="focus-ring rounded hover:text-navy">
                      {p.display}
                    </a>
                  </li>
                ))}
                <li className="flex items-start gap-3">
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-orange-ink" aria-hidden="true" />
                  <a
                    href={`https://wa.me/${siteConfig.whatsapp}`}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="focus-ring rounded hover:text-navy"
                  >
                    Chat on WhatsApp
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange-ink" aria-hidden="true" />
                  <a
                    href={siteConfig.mapsUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="focus-ring rounded hover:text-navy"
                  >
                    {siteConfig.address.oneLine}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <YouTubeIcon className="mt-0.5 h-4 w-4 shrink-0 text-red" aria-hidden="true" />
                  <a
                    href={siteConfig.social.youtube}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="focus-ring rounded hover:text-navy"
                  >
                    YouTube {siteConfig.youtubeHandle}
                  </a>
                </li>
              </ul>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border">
              <iframe
                title="Creative ECM Training Centre & Workshop location map"
                src={siteConfig.mapsEmbed}
                className="h-64 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
