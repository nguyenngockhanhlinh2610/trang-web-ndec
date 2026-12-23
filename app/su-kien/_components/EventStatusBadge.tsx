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
        className={`!border-emerald-200 !bg-emerald-50 !text-emerald-700 ${
          onImage ? "shadow-xs backdrop-blur-xs" : ""
        } ${className}`}
      >
        <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-emerald-500" />
        Sắp diễn ra
      </Badge>
    );
  }

  return (
    <Badge
      variant="neutral"
      className={`!border-red-200 !bg-red-50 !text-red-700 ${
        onImage ? "shadow-xs backdrop-blur-xs" : ""
      } ${className}`}
    >
      <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-red-500" />
      Đã kết thúc
    </Badge>
  );
}
