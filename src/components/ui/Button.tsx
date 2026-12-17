import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "outline-light";
type Size = "md" | "lg";

const base =
  "focus-ring inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 whitespace-nowrap";

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-r from-orange to-gold text-white shadow-[0_10px_24px_-8px_rgba(255,122,0,0.55)] hover:shadow-[0_14px_28px_-8px_rgba(255,122,0,0.65)] hover:-translate-y-0.5",
  secondary:
    "bg-white text-navy border border-border hover:border-navy/30 hover:-translate-y-0.5",
  ghost: "text-navy hover:text-orange-ink",
  "outline-light":
    "border border-white/35 text-white hover:bg-white/10 hover:-translate-y-0.5",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 rounded-full text-sm",
  lg: "h-13 px-7 rounded-full text-base",
};

type ButtonProps = {
  variant?: Variant;
  size?: Size;
  withArrow?: boolean;
  className?: string;
} & (
  | ({ href: string } & ComponentPropsWithoutRef<typeof Link>)
  | ({ href?: undefined } & ComponentPropsWithoutRef<"button">)
);

export function Button({
  variant = "primary",
  size = "md",
  withArrow = false,
  className,
  children,
  href,
  ...props
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className);

  if (href) {
    const linkProps = props as ComponentPropsWithoutRef<typeof Link>;
    return (
      <Link {...linkProps} href={href} className={classes}>
        {children}
        {withArrow && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
      </Link>
    );
  }

  return (
    <button className={classes} {...(props as ComponentPropsWithoutRef<"button">)}>
      {children}
      {withArrow && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
    </button>
  );
}
