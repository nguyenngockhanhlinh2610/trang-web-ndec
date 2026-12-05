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
        className={`${
          onImage
            ? "!border-primary-border !bg-surface/95 !text-primary shadow-sm backdrop-blur-xs"
            : "!border-primary-border !bg-primary-light !text-primary"
        } ${className}`}
      >
        <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-primary" />
        Đang mở đăng ký
      </Badge>
    );
  }

  if (status === "upcoming") {
    return (
      <Badge
        variant="accent"
        className={`${
          onImage
            ? "!border-primary-border !bg-surface/95 !text-accent shadow-sm backdrop-blur-xs"
            : "!border-primary-border !bg-primary-light !text-accent"
        } ${className}`}
      >
        <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-accent" />
        Sắp mở đăng ký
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
