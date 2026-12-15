import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Calendar,
  CalendarClock,
  Compass,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import { Badge, Button, Card, Section } from "@/components/shared";
import { getAllContests } from "@/content/contests";
import { ContestCatalog } from "./_components/ContestCatalog";

export const metadata: Metadata = {
  title: "Cuộc thi",
  description:
    "Khám phá các cuộc thi học thuật, hackathon và giải quyết tình huống kinh tế số do Câu lạc bộ NDEC tổ chức.",
};

export default function CuocThiPage() {
  const contests = getAllContests();
  const activeCount = contests.filter((c) => c.status !== "ended").length;
  const featuredContest =
    contests.find((c) => c.status === "open") ?? contests[0];

  const themes = [
    "Gen A.I & Tiếng Anh",
    "CEO Thời đại số",
    "Sinh viên Kinh doanh số",
  ];

  const stats = [
    {
      icon: Trophy,
      label: "Giải thưởng CEO Thời đại số",
      value: "19 Triệu VNĐ",
    },
    {
      icon: Award,
      label: "Cuộc thi Sáng tạo Gen A.I",
      value: "Suất ĐH CJCU",
    },
    {
      icon: CalendarClock,
      label: "Tổng sân chơi mùa giải 2026",
      value: `${contests.length} cuộc thi`,
    },
    {
      icon: Users,
      label: "Đơn vị phối hợp tổ chức",
      value: "NTTU • QTKD • NDEC",
    },
  ];

  return (
    <div className="min-h-screen bg-primary-light">
      <Section className="border-b border-primary-border/70 bg-gradient-to-b from-primary-light via-surface to-surface pt-12 pb-12">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Cột trái: Giới thiệu chủ đề cuộc thi */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge
                variant="primary"
                className="!px-3.5 !py-1.5 !text-xs sm:!text-sm"
              >
                <span className="mr-2 inline-block h-2 w-2 rounded-full bg-primary" />
                Đấu trường học thuật CLB NDEC
              </Badge>
              <Badge
                variant="accent"
                className="!px-3.5 !py-1.5 !text-xs sm:!text-sm"
              >
                Mùa giải 2026 – 2027
              </Badge>
            </div>

            <h1 className="mt-5 text-3xl font-bold tracking-tight text-ink sm:text-5xl sm:leading-[1.15]">
              Cuộc thi <span className="text-primary">Kinh tế Số</span>
            </h1>

            <p className="mt-2.5 text-lg font-semibold text-accent sm:text-xl">
              Bứt phá tư duy dữ liệu &amp; Kiến tạo giải pháp thực chiến
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              Khám phá chuỗi sân chơi học thuật trọng điểm của Câu lạc bộ NDEC,
              nơi sinh viên giải quyết bài toán thực tế từ doanh nghiệp, rèn
              luyện kỹ năng làm việc nhóm và nhận cố vấn trực tiếp từ chuyên gia.
            </p>

            <div className="mt-6">
              <p className="flex items-center gap-2 text-sm font-semibold text-ink">
                <Compass className="h-4 w-4 text-primary" />
                Ba mảng chủ đề cuộc thi tại NDEC:
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2.5">
                {themes.map((theme) => (
                  <span
                    key={theme}
                    className="rounded-xl border border-primary-border bg-primary-light px-3.5 py-1.5 text-sm font-semibold text-primary"
                  >
                    {theme}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button href="#danh-sach-cuoc-thi" size="lg" variant="primary">
                Xem danh sách cuộc thi
                <ArrowRight className="h-4 w-4" />
              </Button>
              {featuredContest && (
                <Button
                  href={`/cuoc-thi/${featuredContest.slug}`}
                  size="lg"
                  variant="outline"
                >
                  {featuredContest.status === "open"
                    ? "Chi tiết cuộc thi đang mở"
                    : "Xem tiêu điểm mùa giải"}
                </Button>
              )}
            </div>
          </div>

          {/* Cột phải: Khung Tâm điểm mùa giải rõ nét, độ tương phản cao */}
          {featuredContest && (
            <div className="lg:col-span-5">
              <Card className="overflow-hidden border-primary-border !p-0 shadow-md">
                <div className="flex items-center justify-between gap-2 bg-primary px-6 py-3.5 text-white">
                  <span className="inline-flex items-center gap-2 text-sm font-bold">
                    <Sparkles className="h-4 w-4" />
                    {featuredContest.status === "open"
                      ? "Tâm điểm đang mở đăng ký"
                      : "Tiêu điểm mùa giải 2026"}
                  </span>
                  <span className="rounded-full bg-primary-hover px-3 py-0.5 text-xs font-semibold text-primary-light">
                    {featuredContest.season}
                  </span>
                </div>

                <div className="p-6">
                  <Badge variant="accent">{featuredContest.category}</Badge>

                  <h2 className="mt-3 text-xl font-bold leading-snug text-ink sm:text-2xl">
                    <Link
                      href={`/cuoc-thi/${featuredContest.slug}`}
                      className="transition-colors hover:text-primary"
                    >
                      {featuredContest.title}
                    </Link>
                  </h2>

                  <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                    {featuredContest.tagline}
                  </p>

                  <div className="mt-5 rounded-xl border border-primary-border bg-primary-light p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                      Tổng giá trị giải thưởng
                    </p>
                    <p className="mt-1 text-2xl font-bold text-primary sm:text-3xl">
                      {featuredContest.totalPrize}
                    </p>
                  </div>

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-border bg-surface-muted px-3.5 py-3">
                      <p className="flex items-center gap-1.5 text-xs font-medium text-muted">
                        <Calendar className="h-3.5 w-3.5 text-primary" />
                        Hạn chót đăng ký
                      </p>
                      <p className="mt-1 text-sm font-bold text-ink">
                        {featuredContest.registrationDeadline}
                      </p>
                    </div>
                    <div className="rounded-xl border border-border bg-surface-muted px-3.5 py-3">
                      <p className="flex items-center gap-1.5 text-xs font-medium text-muted">
                        <Users className="h-3.5 w-3.5 text-primary" />
                        Quy mô đội thi
                      </p>
                      <p className="mt-1 text-sm font-bold text-ink">
                        {featuredContest.teamSize}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5">
                    <Button
                      href={`/cuoc-thi/${featuredContest.slug}`}
                      variant="primary"
                      size="lg"
                      className="w-full"
                    >
                      {featuredContest.status === "open"
                        ? "Xem thể lệ & Đăng ký ngay"
                        : "Xem chi tiết cuộc thi"}
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          )}
        </div>

        {/* Thanh số liệu tổng quan */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon;
            return (
              <Card
                key={item.label}
                hoverable
                className="flex items-center gap-4 border-primary-border/80 !p-5"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-primary-border bg-primary-light text-primary">
                  <Icon className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-xl font-bold text-ink sm:text-2xl">
                    {item.value}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-muted">
                    {item.label}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </Section>

      <Section id="danh-sach-cuoc-thi" className="pt-10">
        <ContestCatalog contests={contests} />
      </Section>
    </div>
  );
}
