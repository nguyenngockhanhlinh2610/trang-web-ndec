import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  ExternalLink,
  GraduationCap,
  MapPin,
  Trophy,
  Users,
} from "lucide-react";
import { Badge, Button, Card } from "@/components/shared";
import type { ClubContest } from "@/content/contests";
import { ContestStatusBadge } from "./ContestStatusBadge";

interface ContestCardProps {
  contest: ClubContest;
}

export function ContestCard({ contest }: ContestCardProps) {
  const isEnded = contest.status === "ended";
  const isOpen = contest.status === "open";

  return (
    <Card
      hoverable
      className="group overflow-hidden border-primary-border/80 !p-0"
    >
      <div className="grid lg:grid-cols-12">
        {/* Cột ảnh poster: bố cục khung trưng bày thông minh, hiển thị trọn vẹn 100% ảnh gốc không bị cắt chữ */}
        <div className="flex flex-col justify-between gap-4 border-b border-border bg-gradient-to-br from-primary-light via-surface to-primary-light/70 p-4 sm:p-5 lg:col-span-5 lg:border-r lg:border-b-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <ContestStatusBadge status={contest.status} />
            <Badge variant="neutral" className="!bg-surface">
              {contest.season}
            </Badge>
          </div>

          <Link
            href={`/cuoc-thi/${contest.slug}`}
            className="flex h-64 w-full items-center justify-center overflow-hidden rounded-2xl border border-primary-border/70 bg-surface p-2 shadow-xs sm:h-72 lg:h-80"
          >
            <img
              src={contest.banner}
              alt={contest.bannerAlt}
              className={`max-h-full max-w-full rounded-xl object-contain transition-transform duration-300 group-hover:scale-[1.02] ${
                isEnded ? "opacity-95" : ""
              }`}
            />
          </Link>

          <div className="flex items-center gap-3 rounded-xl border border-primary-border bg-surface px-4 py-3 shadow-xs">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-white">
              <Trophy className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-medium text-muted">
                Giải thưởng / Vinh danh
              </p>
              <p className="text-base font-bold text-primary sm:text-lg">
                {contest.totalPrize}
              </p>
            </div>
          </div>
        </div>

        {/* Cột thông tin chi tiết bên phải */}
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent" className="!text-xs sm:!text-sm">
                {contest.category}
              </Badge>
            </div>

            <h3 className="mt-3 text-2xl font-bold leading-snug tracking-tight text-ink transition-colors group-hover:text-primary sm:text-3xl">
              <Link href={`/cuoc-thi/${contest.slug}`}>{contest.title}</Link>
            </h3>

            <p className="mt-1.5 text-base font-semibold text-primary">
              {contest.tagline}
            </p>

            <p className="mt-3 text-base leading-relaxed text-muted">
              {contest.summary}
            </p>

            {/* Khung thông tin chính: 2 cột cân đối, không cắt chữ */}
            <div className="mt-5 grid gap-3.5 rounded-xl border border-primary-border/80 bg-primary-light/60 p-4 sm:grid-cols-2">
              <div className="flex items-start gap-2.5">
                <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div>
                  <p className="text-xs font-medium text-muted">
                    Mốc thời gian chính
                  </p>
                  <p className="text-sm font-bold text-ink sm:text-base">
                    {contest.registrationDeadline}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Users className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div>
                  <p className="text-xs font-medium text-muted">
                    Hình thức dự thi
                  </p>
                  <p className="text-sm font-bold text-ink sm:text-base">
                    {contest.teamSize}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div>
                  <p className="text-xs font-medium text-muted">
                    Địa điểm / Phạm vi
                  </p>
                  <p className="text-sm font-semibold text-ink">
                    {contest.location}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div>
                  <p className="text-xs font-medium text-muted">
                    Đối tượng tham gia
                  </p>
                  <p className="text-sm font-semibold text-ink">
                    {contest.eligibility}
                  </p>
                </div>
              </div>
            </div>

            {/* Lộ trình tóm tắt */}
            <div className="mt-5">
              <p className="text-xs font-bold uppercase tracking-wide text-muted">
                Lộ trình {contest.timeline.length} chặng thi chính
              </p>
              <div
                className={`mt-2.5 grid gap-2 ${
                  contest.timeline.length > 1 ? "sm:grid-cols-2" : ""
                }`}
              >
                {contest.timeline.map((step, index) => (
                  <div
                    key={index}
                    className={`rounded-xl border px-3.5 py-2.5 text-sm ${
                      step.isCurrent
                        ? "border-primary-border bg-primary-light"
                        : "border-border bg-surface-muted/70"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`font-bold ${
                          step.isCurrent ? "text-primary" : "text-ink"
                        }`}
                      >
                        {step.phase}
                      </span>
                      <span className="text-xs font-semibold text-primary">
                        {step.date}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-medium text-muted sm:text-sm">
                      {step.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <p className="text-sm text-muted">
                Đơn vị:{" "}
                <span className="font-semibold text-ink">
                  {contest.organizer}
                </span>
              </p>
              {contest.postLinks[0] && (
                <a
                  href={contest.postLinks[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  {contest.postLinks[0].label}
                </a>
              )}
            </div>
            <Button
              href={`/cuoc-thi/${contest.slug}`}
              variant={isOpen ? "primary" : isEnded ? "outline" : "secondary"}
              size="md"
              className="shrink-0 whitespace-nowrap"
            >
              {isOpen ? "Xem chi tiết & Đăng ký" : "Xem chi tiết cuộc thi"}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
