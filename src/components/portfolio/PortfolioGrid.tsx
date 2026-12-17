"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import { Thumbnail } from "@/components/ui/Thumbnail";
import { cn } from "@/lib/utils";
import { portfolioProjects, portfolioCategories, type PortfolioCategory } from "@/data/portfolio";

const filters: ("All" | PortfolioCategory)[] = ["All", ...portfolioCategories];

export function PortfolioGrid() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");

  const filtered = useMemo(() => {
    if (active === "All") return portfolioProjects;
    return portfolioProjects.filter((project) => project.categories.includes(active));
  }, [active]);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter portfolio by category">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActive(filter)}
            aria-pressed={active === filter}
            className={cn(
              "focus-ring rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              active === filter
                ? "border-navy bg-navy text-white"
                : "border-border bg-white text-foreground/75 hover:border-navy/30"
            )}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project, i) => (
          <Link
            key={project.slug}
            href={`/portfolio/${project.slug}`}
            className="focus-ring group overflow-hidden rounded-xl border border-border bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-navy/5"
          >
            <Thumbnail icon={Layers} index={i} label={project.industry} />
            <div className="p-5">
              <div className="flex flex-wrap gap-1.5">
                {project.categories.map((cat) => (
                  <span
                    key={cat}
                    className="rounded-full bg-surface-tint px-2.5 py-0.5 text-[0.65rem] font-semibold text-navy"
                  >
                    {cat}
                  </span>
                ))}
              </div>
              <h3 className="mt-3 text-lg font-semibold text-navy">{project.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{project.summary}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-orange">
                View Project
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-10 text-center text-sm text-muted">No projects in this category yet.</p>
      )}
    </div>
  );
}
