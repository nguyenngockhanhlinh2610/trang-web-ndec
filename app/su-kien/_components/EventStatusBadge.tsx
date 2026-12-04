import { Badge } from "@/components/shared";
import type { EventStatus } from "@/content/events";

interface EventStatusBadgeProps {
  status: EventStatus;
  onImage?: boolean;
  className?: string;
}

export function EventStatusBadge({
  status,
  onImage = false,
  className = "",
}: EventStatusBadgeProps) {
  if (status === "upcoming") {
    return (
      <Badge
        variant="primary"
        className={`${
          onImage
            ? "!border-primary-border !bg-surface/95 !text-primary shadow-sm backdrop-blur-xs"
            : "!border-primary-border !bg-primary-light !text-primary"
        } ${className}`}
      >
        <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-primary" />
        Sắp diễn ra
      </Badge>
    );
  }

  return (
    <Badge
      variant="neutral"
      className={`${
        onImage ? "!bg-surface/90 shadow-xs backdrop-blur-xs" : ""
      } ${className}`}
    >
      Đã kết thúc
    </Badge>
  );
}
