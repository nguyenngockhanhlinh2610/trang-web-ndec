import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Clock,
  ExternalLink,
  Film,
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
        {/* Cột ảnh poster: khung trưng bày thông minh, hiển thị trọn vẹn 100% ảnh gốc */}
        <div className="flex flex-col justify-between gap-4 border-b border-border bg-gradient-to-br from-primary-light via-surface to-primary-light/70 p-4 sm:p-5 lg:col-span-5 lg:border-r lg:border-b-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <EventStatusBadge status={event.status} />
            <Badge variant="neutral" className="!bg-surface">
              {event.category}
            </Badge>
          </div>

          <Link
            href={`/su-kien/${event.slug}`}
            className="flex h-64 w-full items-center justify-center overflow-hidden rounded-2xl border border-primary-border/70 bg-surface p-2 shadow-xs sm:h-72 lg:h-80"
          >
            {event.poster ? (
              <img
                src={event.poster}
                alt={event.posterAlt}
                className="max-h-full max-w-full rounded-xl object-contain transition-transform duration-300 group-hover:scale-[1.02]"
              />
            ) : (
              <div className="flex flex-col items-center justify-center px-6 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-primary-border bg-primary-light text-primary">
                  <Film className="h-7 w-7" />
                </span>
                <p className="mt-3 text-base font-bold text-ink">
                  Video Facebook Reel
                </p>
                <p className="mt-1 text-sm text-muted">
                  Bài đăng dạng video giới thiệu trên fanpage CLB NDEC
                </p>
              </div>
            )}
          </Link>

          <div className="flex items-center gap-3 rounded-xl border border-primary-border bg-surface px-4 py-3 shadow-xs">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-white">
              <Users className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-medium text-muted">Đối tượng / Quy mô</p>
              <p className="text-sm font-bold text-primary sm:text-base">
                {event.capacity}
              </p>
            </div>
          </div>
        </div>

        {/* Cột thông tin chi tiết bên phải */}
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

            {/* Khung thông tin chính: 2 cột cân đối, hiển thị trọn vẹn nội dung */}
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
                    Đơn vị / Diễn giả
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
              <div
                className={`mt-2.5 grid gap-2 ${
                  event.schedule.length > 1 ? "sm:grid-cols-2" : ""
                }`}
              >
                {event.schedule.map((item, index) => (
                  <div
                    key={index}
                    className="rounded-xl border border-border bg-surface-muted/70 px-3.5 py-2.5 text-sm"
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
            <div className="space-y-1">
              <p className="text-sm text-muted">
                Quy mô:{" "}
                <span className="font-semibold text-ink">{event.capacity}</span>
              </p>
              {event.postLinks[0] && (
                <a
                  href={event.postLinks[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  {event.postLinks[0].label}
                </a>
              )}
            </div>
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
