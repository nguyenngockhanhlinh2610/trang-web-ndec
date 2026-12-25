import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CalendarClock,
  Compass,
  FlaskConical,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import { Badge, Button, Card, Section } from "@/components/shared";
import {
  getAllContests,
  getAllResearchActivities,
} from "@/content/contests";
import { ContestCatalog } from "./_components/ContestCatalog";

export const metadata: Metadata = {
  title: "Học thuật",
  description:
    "Chuyên trang Học thuật của Câu lạc bộ NDEC gồm 2 mảng trọng tâm: Cuộc thi - Dự án và Hoạt động Nghiên cứu Khoa học.",
};

export default function HocThuatPage() {
  const contests = getAllContests();
  const researchActivities = getAllResearchActivities();
  const featuredContest = contests.find((c) => c.status !== "ended");

  const themes = [
    "Cuộc thi - Dự án",
    "Hoạt động Nghiên cứu Khoa học",
  ];

  const stats = [
    {
      icon: Trophy,
      label: "CEO Thời đại số",
      value: "19 Triệu VNĐ",
    },
    {
      icon: Award,
      label: "Sáng tạo cùng Gen A.I",
      value: "Suất ĐH CJCU",
    },
    {
      icon: BookOpen,
      label: "Chuyên mục Học thuật",
      value: "2 mảng trọng tâm",
    },
    {
      icon: Users,
      label: "Đơn vị phối hợp",
      value: "NTTU • NDEC",
    },
  ];

  return (
    <div className="min-h-screen bg-surface-muted">
      <Section className="border-b border-primary-border/70 bg-gradient-to-b from-primary-light via-surface to-surface pt-12 pb-12">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Cột trái: Giới thiệu trang Học thuật */}
          <div className={featuredContest ? "lg:col-span-7" : "lg:col-span-12"}>
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge
                variant="primary"
                className="!px-3.5 !py-1.5 !text-xs sm:!text-sm"
              >
                <span className="mr-2 inline-block h-2 w-2 rounded-full bg-primary" />
                Chuyên trang Học thuật CLB NDEC
              </Badge>
              <Badge
                variant="accent"
                className="!px-3.5 !py-1.5 !text-xs sm:!text-sm"
              >
                Năm học 2026 – 2027
              </Badge>
            </div>

            <h1 className="mt-5 text-3xl font-bold tracking-tight text-ink sm:text-5xl sm:leading-[1.15]">
              Học thuật <span className="text-primary">Kinh tế Số</span>
            </h1>

            <p className="mt-2.5 text-lg font-semibold text-accent sm:text-xl">
              Cuộc thi – Dự án &amp; Hoạt động Nghiên cứu Khoa học
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              Không gian học thuật trọng điểm của Câu lạc bộ NDEC, kết nối sinh
              viên qua các sân chơi Cuộc thi – Dự án thực chiến và hoạt động
              Nghiên cứu Khoa học chuyên sâu.
            </p>

            <div className="mt-6">
              <p className="flex items-center gap-2 text-sm font-semibold text-ink">
                <Compass className="h-4 w-4 text-primary" />
                Hai mảng hoạt động chính:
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
              <Button href="#cuoc-thi-du-an" size="lg" variant="primary">
                <Trophy className="h-4 w-4" />
                Cuộc thi - Dự án
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="#nghien-cuu-khoa-hoc" size="lg" variant="outline">
                <FlaskConical className="h-4 w-4" />
                Hoạt động Nghiên cứu Khoa học
              </Button>
            </div>
          </div>

          {/* Cột phải: Chỉ hiển thị nếu có cuộc thi đang mở / sắp kết thúc */}
          {featuredContest && (
            <div className="lg:col-span-5">
              <Card className="overflow-hidden border-primary-border !p-0 shadow-md">
                <div className="flex items-center justify-between gap-2 bg-primary px-6 py-3.5 text-white">
                  <span className="inline-flex items-center gap-2 text-sm font-bold">
                    <Sparkles className="h-4 w-4" />
                    Tâm điểm đang mở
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
                    <p className="mt-1 break-words text-xl font-bold text-primary sm:text-2xl">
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
                      Xem thể lệ &amp; Đăng ký ngay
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
                <div className="min-w-0">
                  <p className="whitespace-nowrap text-base font-bold text-ink sm:text-lg">
                    {item.value}
                  </p>
                  <p className="mt-0.5 whitespace-nowrap text-xs font-medium text-muted sm:text-sm">
                    {item.label}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </Section>

      <Section id="hoc-thuat" className="pt-10">
        <ContestCatalog
          contests={contests}
          researchActivities={researchActivities}
        />
      </Section>
    </div>
  );
}
