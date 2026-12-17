import { Wrench, GraduationCap, Hand, MapPin } from "lucide-react";
import { stats } from "@/data/site";

const icons = [Wrench, GraduationCap, Hand, MapPin];

export function Stats() {
  return (
    <div className="relative z-10 -mt-16 sm:-mt-20 lg:-mt-24">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy via-[#0e3573] to-navy-deep shadow-2xl shadow-navy/25">
          <div
            aria-hidden="true"
            className="bg-grid pointer-events-none absolute inset-0 opacity-[0.12] [filter:invert(1)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-orange/30 blur-3xl"
          />
          <dl className="relative grid grid-cols-2 sm:grid-cols-4">
            {stats.map((stat, i) => {
              const Icon = icons[i];
              return (
                <div
                  key={stat.label}
                  className="flex flex-col gap-3 border-white/10 px-6 py-7 sm:px-8 sm:py-9 [&:nth-child(-n+2)]:border-b sm:[&:nth-child(-n+2)]:border-b-0 [&:nth-child(odd)]:border-r sm:[&:not(:last-child)]:border-r sm:[&:nth-child(even)]:border-r"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-gold">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <dd className="font-display text-3xl font-bold text-white sm:text-4xl">
                      {stat.value}
                    </dd>
                    <dt className="mt-1 text-sm text-white/70">{stat.label}</dt>
                  </div>
                </div>
              );
            })}
          </dl>
        </div>
      </div>
    </div>
  );
}
