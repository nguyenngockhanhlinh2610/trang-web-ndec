import type { Metadata } from "next";
import {
  ArrowRight,
  Calendar,
  CalendarClock,
  MapPin,
  Sparkles,
  Users,
} from "lucide-react";
import { Badge, Button, Card, Section } from "@/components/shared";
import { getAllEvents } from "@/content/events";
import { EventCatalog } from "./_components/EventCatalog";

export const metadata: Metadata = {
  title: "Sự kiện",
  description: "Các sự kiện, workshop và hoạt động của Câu lạc bộ NDEC.",
};

export default function SuKienPage() {
  const events = getAllEvents();
  const upcomingEvents = events.filter((e) => e.status === "upcoming");
  const featuredEvent = upcomingEvents[0] ?? events[0];

  const stats = [
    {
      icon: CalendarClock,
      label: "Sắp diễn ra",
      value: `${upcomingEvents.length} sự kiện`,
    },
    {
      icon: Sparkles,
      label: "Tổng chương trình",
      value: `${events.length} hoạt động`,
    },
    {
      icon: Users,
      label: "Đối tượng tham dự",
      value: "Sinh viên NDEC",
    },
  ];

  return (
    <div className="min-h-screen bg-primary-light">
      <Section className="border-b border-primary-border bg-gradient-to-br from-primary-border/45 via-primary-light to-primary-border/35 pt-12 pb-12">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge
                variant="primary"
                className="!px-3.5 !py-1.5 !text-xs sm:!text-sm"
              >
                <span className="mr-2 inline-block h-2 w-2 rounded-full bg-primary" />
                Sự kiện CLB NDEC
              </Badge>
              <Badge
                variant="accent"
                className="!px-3.5 !py-1.5 !text-xs sm:!text-sm"
              >
                Nhiệm kỳ 2026 – 2027
              </Badge>
            </div>

            <h1 className="mt-5 text-3xl font-bold tracking-tight text-ink sm:text-5xl sm:leading-[1.15]">
              Sự kiện &amp; <span className="text-primary">Hoạt động</span>
            </h1>

            <p className="mt-2.5 text-lg font-semibold text-accent sm:text-xl">
              Kết nối tri thức chuyên môn &amp; Trải nghiệm thực chiến
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              Khám phá các buổi workshop chuyên môn, talkshow cùng chuyên gia
              và những hoạt động gắn kết thành viên của Câu lạc bộ NDEC.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              {stats.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 rounded-xl border border-primary-border/80 bg-surface/90 px-3.5 py-3 shadow-xs"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-primary-border bg-surface text-primary">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-muted">
                        {item.label}
                      </p>
                      <p className="truncate text-sm font-bold text-ink">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {featuredEvent && (
            <div className="lg:col-span-5">
              <Card className="border-primary-border bg-primary-light/45 !p-6 shadow-sm">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="primary">Tâm điểm sắp tới</Badge>
                  <Badge variant="accent">{featuredEvent.category}</Badge>
                </div>

                <h2 className="mt-4 text-lg font-bold leading-snug text-ink sm:text-xl">
                  {featuredEvent.title}
                </h2>

                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
                  {featuredEvent.summary}
                </p>

                <div className="mt-4 space-y-2 rounded-xl border border-primary-border/70 bg-surface p-3.5 text-sm text-muted">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 shrink-0 text-primary" />
                    <span>
                      {featuredEvent.date} • {featuredEvent.time}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 shrink-0 text-primary" />
                    <span className="truncate">{featuredEvent.location}</span>
                  </div>
                </div>

                <div className="mt-5">
                  <Button
                    href={`/su-kien/${featuredEvent.slug}`}
                    variant="secondary"
                    className="w-full"
                  >
                    Xem chi tiết sự kiện
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </Card>
            </div>
          )}
        </div>
      </Section>

      <Section className="pt-8">
        <EventCatalog events={events} />
      </Section>
    </div>
  );
}
