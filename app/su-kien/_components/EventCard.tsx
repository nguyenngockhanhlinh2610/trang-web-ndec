import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Clock,
  MapPin,
  Mic,
  Users,
} from "lucide-react";
import { Badge, Button, Card } from "@/components/shared";
import type { ClubEvent } from "@/content/events";
import { EventStatusBadge } from "./EventStatusBadge";

interface EventCardProps {
  event: ClubEvent;
}

export function EventCard({ event }: EventCardProps) {
  const isUpcoming = event.status === "upcoming";

  return (
    <Card
      hoverable
      className="group overflow-hidden border-primary-border/80 !p-0"
    >
      <div className="grid lg:grid-cols-12">
        {/* Cột ảnh poster */}
        <Link
          href={`/su-kien/${event.slug}`}
          className="relative block aspect-[16/10] w-full overflow-hidden border-b border-border bg-primary-light lg:col-span-5 lg:aspect-auto lg:min-h-[360px] lg:border-r lg:border-b-0"
        >
          <img
            src={event.poster}
            alt={event.posterAlt}
            className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
              isUpcoming ? "" : "opacity-85 grayscale-[20%]"
            }`}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/20 to-transparent" />

          <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
            <EventStatusBadge status={event.status} onImage />
            <Badge
              variant="neutral"
              className="!border-surface/30 !bg-ink/70 !text-white backdrop-blur-xs"
            >
              {event.category}
            </Badge>
          </div>

          <div className="absolute right-4 bottom-4 left-4">
            <div className="inline-flex items-center gap-3 rounded-xl border border-primary-border bg-surface/95 px-4 py-2.5 shadow-sm backdrop-blur-xs">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-white">
                <Users className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-medium text-muted">
                  Quy mô dự kiến
                </p>
                <p className="text-base font-bold text-primary">
                  {event.capacity}
                </p>
              </div>
            </div>
          </div>
        </Link>

        {/* Cột thông tin chi tiết */}
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent" className="!text-xs sm:!text-sm">
                {event.category}
              </Badge>
            </div>

            <h3 className="mt-3 text-2xl font-bold leading-snug tracking-tight text-ink transition-colors group-hover:text-primary sm:text-3xl">
              <Link href={`/su-kien/${event.slug}`}>{event.title}</Link>
            </h3>

            <p className="mt-3 text-base leading-relaxed text-muted">
              {event.summary}
            </p>

            {/* Khung thông tin chính: 2 cột rộng rãi, hiển thị trọn vẹn nội dung */}
            <div className="mt-5 grid gap-3.5 rounded-xl border border-primary-border/80 bg-primary-light/60 p-4 sm:grid-cols-2">
              <div className="flex items-start gap-2.5">
                <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div>
                  <p className="text-xs font-medium text-muted">
                    Ngày tổ chức
                  </p>
                  <p className="text-sm font-bold text-ink sm:text-base">
                    {event.date}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div>
                  <p className="text-xs font-medium text-muted">Thời gian</p>
                  <p className="text-sm font-bold text-ink sm:text-base">
                    {event.time}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div>
                  <p className="text-xs font-medium text-muted">Địa điểm</p>
                  <p className="text-sm font-semibold text-ink">
                    {event.location}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Mic className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div>
                  <p className="text-xs font-medium text-muted">
                    Diễn giả / Điều phối
                  </p>
                  <p className="text-sm font-semibold text-ink">
                    {event.speaker}
                  </p>
                </div>
              </div>
            </div>

            {/* Lịch trình tóm tắt */}
            <div className="mt-5">
              <p className="text-xs font-bold uppercase tracking-wide text-muted">
                Nội dung chính ({event.schedule.length} phần)
              </p>
              <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                {event.schedule.map((item, index) => (
                  <div
                    key={index}
                    className="rounded-xl border border-border bg-surface-muted/70 px-3 py-2 text-sm"
                  >
                    <p className="text-xs font-bold text-primary">
                      {item.time}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-ink sm:text-sm">
                      {item.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted">
              Quy mô:{" "}
              <span className="font-semibold text-ink">{event.capacity}</span>
            </p>
            <Button
              href={`/su-kien/${event.slug}`}
              variant={isUpcoming ? "primary" : "outline"}
              size="md"
              className="shrink-0 whitespace-nowrap"
            >
              {isUpcoming ? "Xem chi tiết & Đăng ký" : "Xem chi tiết sự kiện"}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
