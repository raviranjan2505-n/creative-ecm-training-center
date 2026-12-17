import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/Section";

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumb,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  breadcrumb?: { label: string; href?: string }[];
}) {
  return (
    <div className="bg-surface bg-grid border-b border-border">
      <div className="container-page py-14 sm:py-20">
        {breadcrumb && (
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
              {breadcrumb.map((item, i) => (
                <li key={i} className="flex items-center gap-1.5">
                  {item.href ? (
                    <Link href={item.href} className="focus-ring rounded hover:text-navy">
                      {item.label}
                    </Link>
                  ) : (
                    <span className="text-navy">{item.label}</span>
                  )}
                  {i < breadcrumb.length - 1 && <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />}
                </li>
              ))}
            </ol>
          </nav>
        )}
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h1 className="mt-3 max-w-2xl text-4xl font-bold tracking-tight text-navy sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{description}</p>
        )}
      </div>
    </div>
  );
}
