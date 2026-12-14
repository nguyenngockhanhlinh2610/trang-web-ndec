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
        {/* Cột ảnh minh họa */}
        <Link
          href={`/cuoc-thi/${contest.slug}`}
          className="relative block aspect-[16/10] w-full overflow-hidden border-b border-border bg-primary-light lg:col-span-5 lg:aspect-auto lg:min-h-[380px] lg:border-r lg:border-b-0"
        >
          <img
            src={contest.banner}
            alt={contest.bannerAlt}
            className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
              isEnded ? "opacity-85 grayscale-[20%]" : ""
            }`}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/20 to-transparent" />

          <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
            <ContestStatusBadge status={contest.status} onImage />
            <Badge
              variant="neutral"
              className="!border-surface/30 !bg-ink/70 !text-white backdrop-blur-xs"
            >
              {contest.season}
            </Badge>
          </div>

          <div className="absolute right-4 bottom-4 left-4">
            <div className="inline-flex items-center gap-3 rounded-xl border border-primary-border bg-surface/95 px-4 py-2.5 shadow-sm backdrop-blur-xs">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-white">
                <Trophy className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-medium text-muted">
                  Tổng giá trị giải thưởng
                </p>
                <p className="text-lg font-bold text-primary">
                  {contest.totalPrize}
                </p>
              </div>
            </div>
          </div>
        </Link>

        {/* Cột thông tin chi tiết đầy đủ, không cắt chữ */}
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

            {/* Khung thông tin chính: bố cục 2 cột rộng rãi, hiển thị trọn vẹn nội dung */}
            <div className="mt-5 grid gap-3.5 rounded-xl border border-primary-border/80 bg-primary-light/60 p-4 sm:grid-cols-2">
              <div className="flex items-start gap-2.5">
                <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div>
                  <p className="text-xs font-medium text-muted">
                    Hạn chót đăng ký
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
                    Địa điểm tổ chức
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

            {/* Lộ trình tóm tắt rõ tên vòng + thời gian */}
            <div className="mt-5">
              <p className="text-xs font-bold uppercase tracking-wide text-muted">
                Lộ trình {contest.timeline.length} chặng thi chính
              </p>
              <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                {contest.timeline.map((step, index) => (
                  <div
                    key={index}
                    className={`rounded-xl border px-3 py-2 text-sm ${
                      step.isCurrent
                        ? "border-primary-border bg-primary-light"
                        : "border-border bg-surface-muted/70"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-bold ${
                          step.isCurrent ? "text-primary" : "text-ink"
                        }`}
                      >
                        {step.phase}
                      </span>
                      <span className="text-xs font-medium text-muted">
                        {step.date}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-muted sm:text-sm">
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
