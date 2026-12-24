import Link from "next/link";
import { Calendar, Film, MapPin, Mic } from "lucide-react";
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
      className="group flex h-full flex-col overflow-hidden border-border !p-0"
    >
      {/* Phần ảnh poster + badge trạng thái gọn gàng phía trên */}
      <div className="border-b border-border bg-primary-light/50 p-3">
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <EventStatusBadge status={event.status} />
          <Badge variant="accent" className="max-w-[55%] truncate">
            {event.category}
          </Badge>
        </div>

        <Link
          href={`/su-kien/${event.slug}`}
          className="flex h-48 w-full items-center justify-center overflow-hidden rounded-xl border border-primary-border/60 bg-surface p-2"
        >
          {event.poster ? (
            <img
              src={event.poster}
              alt={event.posterAlt}
              className={`max-h-full max-w-full rounded-lg object-contain transition-transform duration-300 group-hover:scale-[1.03] ${
                isUpcoming ? "" : "opacity-90"
              }`}
            />
          ) : (
            <div className="flex flex-col items-center justify-center px-4 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary-border bg-primary-light text-primary">
                <Film className="h-6 w-6" />
              </span>
              <p className="mt-2 text-sm font-bold text-ink">
                Video Facebook Reel
              </p>
            </div>
          )}
        </Link>
      </div>

      {/* Phần nội dung tối giản dễ đọc theo chuẩn thẻ sự kiện */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="line-clamp-2 text-base font-bold leading-snug text-ink transition-colors group-hover:text-primary sm:text-lg">
            <Link href={`/su-kien/${event.slug}`}>{event.title}</Link>
          </h3>

          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
            {event.summary}
          </p>

          <div className="mt-4 space-y-2 border-t border-border pt-3.5 text-sm text-muted">
            <div className="flex items-start gap-2">
              <Mic className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span className="line-clamp-1">
                <span className="font-medium text-ink">Đơn vị:</span>{" "}
                {event.speaker}
              </span>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span className="line-clamp-1">{event.location}</span>
            </div>
            <div className="flex items-start gap-2">
              <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span className="font-medium text-ink">{event.date}</span>
            </div>
          </div>
        </div>

        <div className="mt-5 pt-1">
          <Button
            href={`/su-kien/${event.slug}`}
            variant={isUpcoming ? "primary" : "outline"}
            size="md"
            className="w-full"
          >
            {isUpcoming ? "Đăng ký ngay" : "Đã kết thúc • Xem chi tiết"}
          </Button>
        </div>
      </div>
    </Card>
  );
}
