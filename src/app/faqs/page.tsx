import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = buildMetadata({
  title: "FAQs",
  description: "Answers to common questions about courses and services at Creative ECM Training Centre & Workshop.",
  path: "/faqs",
});

const faqs = [
  {
    question: "What services does CETC offer?",
    answer:
      "Car scanning, E.C.M. repair, E.C.U programming, key coding, air bag programming, sensor testing and wiring checking.",
  },
  {
    question: "Do you provide training as well as repair?",
    answer:
      "Yes. We are both a training centre and a workshop, so learners practise on the same kind of modules and faults we handle every day.",
  },
  {
    question: "I am a beginner. Can I join a course?",
    answer:
      "Please call us and tell us about your background. We will suggest the course that is the right starting point for you.",
  },
  {
    question: "What are the course fees, duration and batch dates?",
    answer:
      "These depend on the course. Call or WhatsApp us on the numbers shown on the Contact page and we will share current details.",
  },
  {
    question: "Can I bring my car or ECM for repair or programming?",
    answer:
      "Yes — visit the workshop on NH-57, Narpati Nagar, Sakri, or call us first and describe the problem so we can tell you what to expect.",
  },
  {
    question: "Where are you located?",
    answer: `${siteConfig.address.oneLine}. You can also find us on Google by searching "Creative ECM Training Centre & Workshop".`,
  },
];

export default function FaqsPage() {
  return (
    <>
      <PageHero
        title="Frequently Asked Questions"
        breadcrumb={[{ label: "Home", href: "/" }, { label: "FAQs" }]}
      />
      <Section>
        <div className="mx-auto max-w-3xl space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-xl border border-border bg-white p-5 open:border-orange/40"
            >
              <summary className="focus-ring cursor-pointer list-none text-base font-semibold text-navy">
                {faq.question}
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted">{faq.answer}</p>
            </details>
          ))}
        </div>
      </Section>
    </>
  );
}
