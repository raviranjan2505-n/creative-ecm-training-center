import { Wrench, GraduationCap, ScanLine, Cpu } from "lucide-react";
import { Section, Eyebrow } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { WorkshopIllustration } from "@/components/ui/illustrations/WorkshopIllustration";
import { siteConfig } from "@/data/site";

const highlights = [
  { icon: Wrench, title: "Hands-on Training", description: "Learn on real modules." },
  { icon: Cpu, title: "Working Workshop", description: "Live ECM & ECU jobs." },
  { icon: ScanLine, title: "Modern Diagnostics", description: "Scanners & test tools." },
  { icon: GraduationCap, title: "Guided Learning", description: "Led by the Director." },
];

export function AboutPreview() {
  return (
    <Section>
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
        <div className="relative mx-auto w-full max-w-xl pb-5 pl-5 lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-0 h-[calc(100%-1.25rem)] w-[calc(100%-1.25rem)] rounded-3xl bg-gradient-to-br from-orange/30 to-gold/10"
          />
          <div className="relative overflow-hidden rounded-3xl border border-border shadow-xl shadow-navy/10">
            <WorkshopIllustration className="h-full w-full" />
          </div>
          <div className="absolute -right-2 bottom-0 rounded-2xl bg-navy px-5 py-3 text-white shadow-lg shadow-navy/30 sm:-right-4">
            <p className="font-display text-xl font-bold leading-none text-gold">Training + Workshop</p>
            <p className="mt-1 text-xs text-white/75">under one roof</p>
          </div>
        </div>

        <div>
          <Eyebrow>About CETC</Eyebrow>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Where Car Electronics Skills Meet{" "}
            <span className="text-orange-ink">Real Workshop Practice</span>
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
            Creative ECM Training Centre &amp; Workshop, led by {siteConfig.director.name},{" "}
            {siteConfig.director.role}, is where learners and car owners meet modern vehicle
            electronics. We repair and program the modules that run today&apos;s cars, and we teach
            the same skills to people who want to build a career in it.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-3 rounded-xl border border-border bg-white p-4 shadow-sm transition-colors hover:border-orange/40"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-orange to-gold text-white">
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-navy">{item.title}</p>
                  <p className="mt-0.5 text-sm text-muted">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <Button href="/about" variant="secondary" withArrow>
              More About Us
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
