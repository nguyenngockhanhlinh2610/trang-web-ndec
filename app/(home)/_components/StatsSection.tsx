import { Card } from "@/components/shared";
import { HOME_STATS } from "./homeData";

export function StatsSection() {
  return (
    <section className="py-10 sm:py-12" aria-label="Những con số ấn tượng">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {HOME_STATS.map((stat) => (
            <Card key={stat.label} className="text-center sm:text-left">
              <p className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
                {stat.value}
              </p>
              <h2 className="mt-2 text-sm font-semibold text-ink sm:text-base">
                {stat.label}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">
                {stat.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
