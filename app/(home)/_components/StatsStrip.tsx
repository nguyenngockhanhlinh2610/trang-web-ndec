import { Card } from "@/components/shared";
import { CLUB_STATS } from "./homeData";

export function StatsStrip() {
  return (
    <section className="border-y border-border bg-surface py-10 md:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CLUB_STATS.map((stat) => (
            <Card key={stat.label} className="bg-primary-light/40 border-primary-border/70 p-5">
              <p className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-ink">{stat.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted">{stat.detail}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
