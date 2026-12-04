import { ArrowRight, Calendar, Clock, MapPin } from "lucide-react";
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
      className="group flex h-full flex-col overflow-hidden !p-0"
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border bg-primary-light">
        <img
          src={event.poster}
          alt={event.posterAlt}
          className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
            isUpcoming ? "" : "opacity-85 grayscale-[20%]"
          }`}
        />
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2">
          <EventStatusBadge status={event.status} onImage />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-2">
          <Badge variant="accent">{event.category}</Badge>
        </div>

        <h3 className="text-lg font-bold leading-snug text-ink transition-colors group-hover:text-primary">
          {event.title}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
          {event.summary}
        </p>

        <div className="mt-4 space-y-2 border-t border-border pt-4 text-sm text-muted">
          <div className="flex items-start gap-2">
            <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span>{event.date}</span>
          </div>
          <div className="flex items-start gap-2">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span>{event.time}</span>
          </div>
          <div className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span>{event.location}</span>
          </div>
        </div>

        <div className="mt-6 pt-2">
          <Button
            href={`/su-kien/${event.slug}`}
            variant={isUpcoming ? "secondary" : "outline"}
            className="w-full"
          >
            Xem chi tiết
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
