import { Lightbulb, ShieldCheck, Award, Heart, Users, GraduationCap } from "lucide-react";
import { values } from "@/data/site";

const icons = [Lightbulb, ShieldCheck, Award, Heart, Users, GraduationCap];

export function ValuesGrid() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {values.map((value, i) => {
        const Icon = icons[i];
        return (
          <div key={value.title} className="rounded-xl border border-border bg-white p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-surface-tint text-orange-ink">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-4 font-semibold text-navy">{value.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{value.description}</p>
          </div>
        );
      })}
    </div>
  );
}
