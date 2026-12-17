import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const palettes = [
  "from-navy to-navy-deep",
  "from-orange to-gold",
  "from-navy via-[#123a7a] to-navy-deep",
];

export function Thumbnail({
  icon: Icon,
  label,
  index = 0,
  className,
  size = "md",
}: {
  icon: LucideIcon;
  label?: string;
  index?: number;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const palette = palettes[index % palettes.length];
  const iconSize = size === "lg" ? "h-12 w-12" : size === "sm" ? "h-6 w-6" : "h-9 w-9";

  return (
    <div
      className={cn(
        "relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br text-white",
        palette,
        className
      )}
    >
      <div className="bg-grid absolute inset-0 opacity-20 [filter:invert(1)]" />
      <Icon className={cn("relative", iconSize)} strokeWidth={1.5} aria-hidden="true" />
      {label && (
        <span className="absolute bottom-3 left-3 right-3 truncate text-xs font-medium text-white/80">
          {label}
        </span>
      )}
    </div>
  );
}
