import Link from "next/link";
import { useId } from "react";
import { cn } from "@/lib/utils";

/** CETC round badge — blue ring with circling text and the red "CETC" centre, as on the visiting card. */
export function LogoIcon({ className }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const pathId = `cetc-ring-${uid}`;
  return (
    <svg
      viewBox="0 0 120 120"
      className={cn("h-11 w-11", className)}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`cetc-blue-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2a5fd6" />
          <stop offset="1" stopColor="#14307f" />
        </linearGradient>
        <path id={pathId} d="M 15 60 A 45 45 0 1 1 105 60 A 45 45 0 1 1 15 60" />
      </defs>
      <circle cx="60" cy="60" r="58" fill={`url(#cetc-blue-${uid})`} />
      <circle cx="60" cy="60" r="55" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="1" />
      <text
        fill="#fff"
        fontSize="9.5"
        fontWeight="700"
        fontFamily="Inter, Arial, sans-serif"
        letterSpacing="0.6"
      >
        <textPath href={`#${pathId}`} startOffset="2%" textLength="272" lengthAdjust="spacing">
          CREATIVE ECM TRAINING CENTRE &amp; WORKSHOP
        </textPath>
      </text>
      <circle cx="60" cy="60" r="31" fill="#fff" />
      <circle cx="60" cy="60" r="31" fill="none" stroke="#e0262f" strokeWidth="2.5" />
      <text
        x="60"
        y="68"
        textAnchor="middle"
        fill="#e0262f"
        fontSize="22"
        fontWeight="800"
        fontStyle="italic"
        fontFamily="Inter, Arial, sans-serif"
        letterSpacing="-0.5"
      >
        CETC
      </text>
    </svg>
  );
}

export function LogoHorizontal({
  className,
  tone = "dark",
}: {
  className?: string;
  tone?: "dark" | "light";
}) {
  const light = tone === "light";
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <LogoIcon />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.35rem] font-bold tracking-tight",
            light ? "text-gold" : "text-orange-ink"
          )}
        >
          Creative ECM
        </span>
        <span
          className={cn(
            "mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.16em]",
            light ? "text-white/80" : "text-navy"
          )}
        >
          Training Centre &amp; Workshop
        </span>
      </span>
    </span>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("focus-ring inline-flex shrink-0 items-center rounded-md", className)}
      aria-label="Creative ECM Training Centre & Workshop — home"
    >
      <LogoHorizontal />
    </Link>
  );
}
