import Link from "next/link";
import { Building2, Calendar, Trophy } from "lucide-react";
import { Badge, Button, Card } from "@/components/shared";
import type { ClubContest } from "@/content/contests";
import { ContestStatusBadge } from "./ContestStatusBadge";

interface ContestCardProps {
  contest: ClubContest;
}

export function ContestCard({ contest }: ContestCardProps) {
  const isOpen = contest.status === "open";
  const isUpcoming = contest.status === "upcoming";

  return (
    <Card
      hoverable
      className="group flex h-full flex-col overflow-hidden border-border !p-0"
    >
      {/* Phần ảnh poster + badge trạng thái gọn gàng phía trên */}
      <div className="border-b border-border bg-primary-light/50 p-3">
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <ContestStatusBadge status={contest.status} />
          <Badge variant="accent" className="max-w-[55%] truncate">
            {contest.season}
          </Badge>
        </div>

        <Link
          href={`/cuoc-thi/${contest.slug}`}
          className="flex h-48 w-full items-center justify-center overflow-hidden rounded-xl border border-primary-border/60 bg-surface p-2"
        >
          <img
            src={contest.banner}
            alt={contest.bannerAlt}
            className={`max-h-full max-w-full rounded-lg object-contain transition-transform duration-300 group-hover:scale-[1.03] ${
              isOpen || isUpcoming ? "" : "opacity-90"
            }`}
          />
        </Link>
      </div>

      {/* Phần nội dung tối giản tương tự trang Sự kiện */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="line-clamp-2 text-base font-bold leading-snug text-ink transition-colors group-hover:text-primary sm:text-lg">
            <Link href={`/cuoc-thi/${contest.slug}`}>{contest.title}</Link>
          </h3>

          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
            {contest.summary}
          </p>

          <div className="mt-4 space-y-2 border-t border-border pt-3.5 text-sm text-muted">
            <div className="flex items-start gap-2">
              <Trophy className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span className="line-clamp-1 font-semibold text-primary">
                {contest.totalPrize}
              </span>
            </div>
            <div className="flex items-start gap-2">
              <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span className="line-clamp-1">{contest.organizer}</span>
            </div>
            <div className="flex items-start gap-2">
              <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span className="font-medium text-ink">
                {contest.registrationDeadline}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-5 pt-1">
          <Button
            href={`/cuoc-thi/${contest.slug}`}
            variant={isOpen ? "primary" : isUpcoming ? "secondary" : "outline"}
            size="md"
            className="w-full"
          >
            {isOpen
              ? "Đăng ký ngay"
              : isUpcoming
              ? "Sắp kết thúc • Xem chi tiết"
              : "Đã kết thúc • Xem chi tiết"}
          </Button>
        </div>
      </div>
    </Card>
  );
}
