import { Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function CtaBand({
  title = "Ready to Learn — or Get Your ECM Fixed?",
  description = "Call us, message on WhatsApp or visit the workshop on NH-57, Sakri.",
  ctaLabel = "Contact Us",
  ctaHref = "/contact",
}: {
  title?: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-navy via-[#0e3573] to-navy-deep px-6 py-10 sm:px-12 sm:py-14">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.15] [filter:invert(1)]" />
      <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div className="flex items-start gap-4">
          <span className="mt-1 hidden h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 sm:flex">
            <Phone className="h-5 w-5 text-gold" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-xl font-bold text-white sm:text-2xl">{title}</h3>
            <p className="mt-2 max-w-lg text-sm text-white/70 sm:text-base">{description}</p>
          </div>
        </div>
        <Button href={ctaHref} withArrow size="lg" className="w-full shrink-0 sm:w-auto">
          {ctaLabel}
        </Button>
      </div>
    </div>
  );
}
