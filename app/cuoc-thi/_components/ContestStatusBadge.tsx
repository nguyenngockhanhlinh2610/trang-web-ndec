import { Badge } from "@/components/shared";
import type { ContestStatus } from "@/content/contests";

interface ContestStatusBadgeProps {
  status: ContestStatus;
  onImage?: boolean;
  className?: string;
}

export function ContestStatusBadge({
  status,
  onImage = false,
  className = "",
}: ContestStatusBadgeProps) {
  if (status === "open") {
    return (
      <Badge
        variant="primary"
        className={`!border-emerald-200 !bg-emerald-50 !text-emerald-700 ${
          onImage ? "shadow-xs backdrop-blur-xs" : ""
        } ${className}`}
      >
        <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-emerald-500" />
        Đang diễn ra
      </Badge>
    );
  }

  if (status === "upcoming") {
    return (
      <Badge
        variant="accent"
        className={`!border-amber-200 !bg-amber-50 !text-amber-700 ${
          onImage ? "shadow-xs backdrop-blur-xs" : ""
        } ${className}`}
      >
        <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-amber-500" />
        Sắp kết thúc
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
