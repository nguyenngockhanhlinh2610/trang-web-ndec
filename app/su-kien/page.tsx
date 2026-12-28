import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  CalendarClock,
  Compass,
  MapPin,
  Mic,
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

  const themes = [
    "Workshop & Chuyên đề AI/Web3",
    "Unitour & Lễ ra mắt CLB",
    "Tuyển thành viên & Gala NTTU",
  ];

  const stats = [
    {
      icon: CalendarClock,
      label: "Sắp diễn ra",
      value: `${upcomingEvents.length} sự kiện`,
    },
    {
      icon: Sparkles,
      label: "Tổng sự kiện 2026",
      value: `${events.length} hoạt động`,
    },
    {
      icon: Mic,
      label: "Đối tác & Diễn giả",
      value: "10+ đối tác",
    },
    {
      icon: Users,
      label: "Đối tượng tham dự",
      value: "Sinh viên NTTU",
    },
  ];

  return (
    <div className="min-h-screen bg-surface-muted">
      <Section className="border-b border-primary-border/70 bg-gradient-to-b from-primary-light via-surface to-surface pt-12 pb-12">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Cột trái: Giới thiệu chuỗi sự kiện CLB */}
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
              trong ngành và những hoạt động gắn kết thành viên của Câu lạc bộ
              NDEC.
            </p>

            <div className="mt-6">
              <p className="flex items-center gap-2 text-sm font-semibold text-ink">
                <Compass className="h-4 w-4 text-primary" />
                Các chuỗi hoạt động nổi bật tại NDEC:
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2.5">
                {themes.map((theme) => (
                  <span
                    key={theme}
                    className="rounded-xl border border-primary-border bg-primary-light px-3.5 py-1.5 text-sm font-semibold text-primary"
                  >
                    {theme}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button href="#danh-sach-su-kien" size="lg" variant="primary">
                Xem danh sách sự kiện
                <ArrowRight className="h-4 w-4" />
              </Button>
              {featuredEvent && (
                <Button
                  href={`/su-kien/${featuredEvent.slug}`}
                  size="lg"
                  variant="outline"
                >
                  Chi tiết sự kiện sắp tới
                </Button>
              )}
            </div>
          </div>

          {/* Cột phải: Khung Tâm điểm sắp diễn ra */}
          {featuredEvent && (
            <div className="lg:col-span-5">
              <Card className="overflow-hidden border-primary-border !p-0 shadow-md">
                <div className="flex items-center justify-between gap-2 bg-primary px-6 py-3.5 text-white">
                  <span className="inline-flex items-center gap-2 text-sm font-bold">
                    <Sparkles className="h-4 w-4" />
                    Tâm điểm sắp diễn ra
                  </span>
                  <span className="rounded-full bg-primary-hover px-3 py-0.5 text-xs font-semibold text-primary-light">
                    {featuredEvent.category}
                  </span>
                </div>

                <div className="p-6">
                  <h2 className="text-xl font-bold leading-snug text-ink sm:text-2xl">
                    <Link
                      href={`/su-kien/${featuredEvent.slug}`}
                      className="transition-colors hover:text-primary"
                    >
                      {featuredEvent.title}
                    </Link>
                  </h2>

                  <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                    {featuredEvent.summary}
                  </p>

                  <div className="mt-5 rounded-xl border border-primary-border bg-primary-light p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                      Diễn giả / Điều phối
                    </p>
                    <p className="mt-1 text-base font-bold text-primary">
                      {featuredEvent.speaker}
                    </p>
                  </div>

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-border bg-surface-muted px-3.5 py-3">
                      <p className="flex items-center gap-1.5 text-xs font-medium text-muted">
                        <Calendar className="h-3.5 w-3.5 text-primary" />
                        Thời gian tổ chức
                      </p>
                      <p className="mt-1 text-sm font-bold text-ink">
                        {featuredEvent.date}
                      </p>
                      <p className="text-xs font-medium text-muted">
                        {featuredEvent.time}
                      </p>
                    </div>
                    <div className="rounded-xl border border-border bg-surface-muted px-3.5 py-3">
                      <p className="flex items-center gap-1.5 text-xs font-medium text-muted">
                        <MapPin className="h-3.5 w-3.5 text-primary" />
                        Địa điểm
                      </p>
                      <p className="mt-1 text-sm font-bold text-ink">
                        {featuredEvent.location}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5">
                    <Button
                      href={`/su-kien/${featuredEvent.slug}`}
                      variant="primary"
                      size="lg"
                      className="w-full"
                    >
                      Xem lịch trình &amp; Đăng ký ngay
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          )}
        </div>

        {/* Thanh số liệu tổng quan */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon;
            return (
              <Card
                key={item.label}
                hoverable
                className="flex items-center gap-4 border-primary-border/80 !p-5"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-primary-border bg-primary-light text-primary">
                  <Icon className="h-6 w-6" />
                </span>
                <div className="min-w-0">
                  <p className="whitespace-nowrap text-base font-bold text-ink sm:text-lg">
                    {item.value}
                  </p>
                  <p className="mt-0.5 whitespace-nowrap text-xs font-medium text-muted sm:text-sm">
                    {item.label}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </Section>

      <Section id="danh-sach-su-kien" className="pt-10">
        <EventCatalog events={events} />
      </Section>
    </div>
  );
}
