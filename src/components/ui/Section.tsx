import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Section({
  children,
  className,
  tint = false,
  id,
}: {
  children: ReactNode;
  className?: string;
  tint?: boolean;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={cn("py-16 md:py-24", tint && "bg-surface", className)}
    >
      <div className="container-page">{children}</div>
    </section>
  );
}

export function Eyebrow({
  children,
  centered = false,
}: {
  children: ReactNode;
  centered?: boolean;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-2.5 text-sm font-semibold text-orange-ink",
        centered && "justify-center"
      )}
    >
      {centered && <span className="h-px w-8 bg-gradient-to-l from-orange to-transparent" />}
      {children}
      <span className="h-px w-8 bg-gradient-to-r from-orange to-transparent" />
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && <Eyebrow centered={align === "center"}>{eyebrow}</Eyebrow>}
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}