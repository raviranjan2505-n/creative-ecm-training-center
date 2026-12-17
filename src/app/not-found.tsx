import type { Metadata } from "next";
import { Compass } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { LogoIcon } from "@/components/ui/Logo";

export const metadata: Metadata = {
  title: "Page Not Found | Creative ECM Training Centre & Workshop",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <LogoIcon className="h-14 w-14 opacity-90" />
      <p className="mt-6 font-display text-7xl font-bold tracking-tight text-navy sm:text-8xl">
        404
      </p>
      <h1 className="mt-3 text-2xl font-bold text-navy">This page doesn&apos;t exist</h1>
      <p className="mt-2 flex max-w-md items-center justify-center gap-2 text-sm text-muted">
        <Compass className="h-4 w-4 text-orange-ink" aria-hidden="true" />
        The page you&apos;re looking for may have been moved or removed.
      </p>
      <div className="mt-7 flex gap-3">
        <Button href="/" withArrow>
          Back to Home
        </Button>
        <Button href="/contact" variant="secondary">
          Contact Us
        </Button>
      </div>
    </div>
  );
}
