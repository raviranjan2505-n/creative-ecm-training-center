import { ScanLine, CircuitBoard, Cpu, KeyRound, ShieldAlert, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Section";
import { HeroIllustration } from "@/components/ui/illustrations/HeroIllustration";
import { siteConfig } from "@/data/site";

const capabilities = [
  { icon: ScanLine, label: "Car Scanning" },
  { icon: CircuitBoard, label: "ECM Repair" },
  { icon: Cpu, label: "ECU Programming" },
  { icon: KeyRound, label: "Key Coding" },
  { icon: ShieldAlert, label: "Air Bag Programming" },
];

export function Hero() {
  const phone = siteConfig.phones[0];
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-surface-tint via-white to-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-grid absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_75%_35%,black,transparent_68%)]" />
        <div className="absolute -right-24 -top-32 h-[32rem] w-[32rem] rounded-full bg-orange/15 blur-3xl" />
        <div className="absolute -left-40 top-48 h-[28rem] w-[28rem] rounded-full bg-navy/10 blur-3xl" />
      </div>

      <div className="container-page relative grid items-center gap-12 pb-28 pt-14 sm:pb-32 sm:pt-20 lg:grid-cols-[0.95fr_1.05fr] lg:pb-40 lg:pt-24">
        <div className="animate-fade-up">
          <Eyebrow>Training Centre &amp; Workshop · Sakri, Bihar</Eyebrow>
          <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-navy sm:text-5xl lg:text-[3.4rem]">
            Master Car Electronics.{" "}
            <span className="bg-gradient-to-r from-orange to-gold bg-clip-text text-transparent">
              Repair ECMs, Program ECUs.
            </span>
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
            Creative ECM Training Centre &amp; Workshop offers hands-on training and professional
            service for car scanning, ECM repair, ECU programming, key coding, air bag programming,
            sensor testing and wiring checking.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={`tel:${phone.tel}`} size="lg">
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call {phone.display}
            </Button>
            <Button href="/courses" variant="secondary" size="lg">
              Explore Courses
            </Button>
          </div>

          <ul className="mt-10 flex flex-wrap items-center gap-2.5" aria-label="What we do">
            {capabilities.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-white/80 px-3.5 py-1.5 text-sm font-medium text-navy shadow-sm backdrop-blur"
              >
                <Icon className="h-4 w-4 text-orange-ink" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="animate-fade-up relative mx-auto w-full max-w-2xl [animation-delay:120ms]">
          <HeroIllustration className="relative h-auto w-full" />
        </div>
      </div>
    </div>
  );
}
