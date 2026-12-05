import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Award,
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  GraduationCap,
  MapPin,
  ShieldCheck,
  Trophy,
  Users,
} from "lucide-react";
import { Badge, Button, Card, Section } from "@/components/shared";
import { getAllContests, getContestBySlug } from "@/content/contests";
import { ContestRegistration } from "../_components/ContestRegistration";
import { ContestStatusBadge } from "../_components/ContestStatusBadge";

interface ContestDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllContests().map((contest) => ({
    slug: contest.slug,
  }));
}

export async function generateMetadata({
  params,
}: ContestDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const contest = getContestBySlug(slug);

  if (!contest) {
    return {
      title: "Không tìm thấy cuộc thi",
    };
  }

  return {
    title: contest.title,
    description: contest.summary,
  };
}

export default async function ContestDetailPage({
  params,
}: ContestDetailPageProps) {
  const { slug } = await params;
  const contest = getContestBySlug(slug);

  if (!contest) {
    notFound();
  }

  const quickNav = [
    { href: "#gioi-thieu", label: "Giới thiệu" },
    { href: "#timeline", label: "Mốc thời gian" },
    { href: "#giai-thuong", label: "Cơ cấu giải thưởng" },
    { href: "#the-le", label: "Thể lệ" },
  ];

  return (
    <div className="min-h-screen bg-primary-light">
      <Section className="pt-8 pb-8">
        <div className="mb-6">
          <Button href="/cuoc-thi" variant="ghost" size="sm" className="-ml-3">
            <ArrowLeft className="h-4 w-4" />
            Quay lại danh sách cuộc thi
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <ContestStatusBadge status={contest.status} />
          <Badge variant="accent">{contest.category}</Badge>
          <Badge variant="neutral">{contest.season}</Badge>
        </div>

        <h1 className="mt-4 max-w-4xl text-2xl font-bold tracking-tight text-ink sm:text-4xl">
          {contest.title}
        </h1>

        <p className="mt-2 text-base font-semibold text-primary sm:text-lg">
          {contest.tagline}
        </p>

        <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted">
          {contest.summary}
        </p>

        <div className="mt-8 overflow-hidden rounded-2xl border border-primary-border bg-surface shadow-xs">
          <div className="relative aspect-[16/9] max-h-[460px] w-full overflow-hidden bg-primary-light">
            <img
              src={contest.banner}
              alt={contest.bannerAlt}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {quickNav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex items-center rounded-xl border border-primary-border bg-surface px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>
      </Section>

      <Section className="pt-2">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-8 lg:col-span-2">
            {/* Giới thiệu */}
            <div id="gioi-thieu" className="scroll-mt-24">
              <Card>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary-border bg-primary-light text-primary">
                  <BookOpen className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-xl font-bold text-ink sm:text-2xl">
                    Giới thiệu cuộc thi
                  </h2>
                  <p className="text-xs text-muted">
                    Tổng quan mục tiêu và giá trị dành cho thí sinh
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-4 text-base leading-relaxed text-muted">
                {contest.introduction.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-6 rounded-xl border border-primary-border bg-primary-light/70 p-5">
                <h3 className="text-base font-semibold text-ink">
                  Giá trị &amp; trải nghiệm khi tham gia
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {contest.objectives.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2.5 text-sm text-ink"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              </Card>
            </div>

            {/* Các mốc thời gian (Timeline) */}
            <div id="timeline" className="scroll-mt-24">
              <Card>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary-border bg-primary-light text-primary">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-xl font-bold text-ink sm:text-2xl">
                    Các mốc thời gian (Timeline)
                  </h2>
                  <p className="text-xs text-muted">
                    Lộ trình các vòng thi và thời hạn quan trọng
                  </p>
                </div>
              </div>

              <ol className="mt-6 space-y-6 border-l-2 border-primary-border pl-6">
                {contest.timeline.map((step, index) => (
                  <li key={index} className="relative">
                    <span
                      className={`absolute -left-[33px] top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-surface ${
                        step.isCurrent ? "bg-primary ring-4 ring-primary-light" : "bg-accent"
                      }`}
                    />
                    <div
                      className={`rounded-xl border p-4 ${
                        step.isCurrent
                          ? "border-primary-border bg-primary-light/70"
                          : "border-border bg-surface-muted/60"
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant={step.isCurrent ? "primary" : "accent"}>
                          {step.phase}
                        </Badge>
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                          <Calendar className="h-3.5 w-3.5" />
                          {step.date}
                        </span>
                        {step.isCurrent && (
                          <span className="rounded-full bg-primary px-2.5 py-0.5 text-[11px] font-semibold text-white">
                            Giai đoạn hiện tại
                          </span>
                        )}
                      </div>
                      <h3 className="mt-2.5 text-base font-bold text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
              </Card>
            </div>

            {/* Cơ cấu giải thưởng */}
            <div id="giai-thuong" className="scroll-mt-24">
              <Card>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary-border bg-primary-light text-primary">
                    <Trophy className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="text-xl font-bold text-ink sm:text-2xl">
                      Cơ cấu giải thưởng
                    </h2>
                    <p className="text-xs text-muted">
                      Tổng giá trị giải thưởng lên tới {contest.totalPrize}
                    </p>
                  </div>
                </div>
                <Badge variant="primary" className="!px-3.5 !py-1.5 !text-sm">
                  Tổng: {contest.totalPrize}
                </Badge>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {contest.prizes.map((prize, index) => (
                  <div
                    key={index}
                    className={`flex flex-col rounded-2xl border p-5 ${
                      prize.featured
                        ? "border-primary bg-primary text-white shadow-sm sm:col-span-2"
                        : "border-primary-border bg-primary-light/50 text-ink"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                          prize.featured
                            ? "bg-white/15 text-white"
                            : "border border-primary-border bg-surface text-primary"
                        }`}
                      >
                        <Award className="h-3.5 w-3.5" />
                        {prize.rank}
                      </span>
                      <span
                        className={`text-xs font-medium ${
                          prize.featured ? "text-primary-light" : "text-muted"
                        }`}
                      >
                        {prize.quantity}
                      </span>
                    </div>

                    <p
                      className={`mt-3 text-2xl font-bold tracking-tight ${
                        prize.featured ? "text-white" : "text-primary"
                      }`}
                    >
                      {prize.value}
                    </p>
                    <h3
                      className={`mt-1 text-base font-semibold ${
                        prize.featured ? "text-white" : "text-ink"
                      }`}
                    >
                      {prize.title}
                    </h3>

                    <ul className="mt-4 space-y-2 border-t border-current/15 pt-3 text-sm">
                      {prize.benefits.map((benefit, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2">
                          <CheckCircle2
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              prize.featured ? "text-primary-border" : "text-primary"
                            }`}
                          />
                          <span
                            className={
                              prize.featured ? "text-primary-light" : "text-muted"
                            }
                          >
                            {benefit}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              </Card>
            </div>

            {/* Thể lệ cuộc thi */}
            <div id="the-le" className="scroll-mt-24">
              <Card>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary-border bg-primary-light text-primary">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-xl font-bold text-ink sm:text-2xl">
                    Thể lệ cuộc thi
                  </h2>
                  <p className="text-xs text-muted">
                    Quy định tham gia, nộp bài và tiêu chí chấm điểm chính thức
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-5">
                {contest.rules.map((group, index) => (
                  <div
                    key={index}
                    className="rounded-xl border border-border bg-surface-muted/70 p-5"
                  >
                    <h3 className="flex items-center gap-2 text-base font-bold text-ink">
                      <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-primary text-xs font-bold text-white">
                        {index + 1}
                      </span>
                      {group.title}
                    </h3>
                    <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted">
                      {group.items.map((rule, rIdx) => (
                        <li key={rIdx} className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          <span>{rule}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              </Card>
            </div>
          </div>

          {/* Sticky Sidebar */}
          <div className="lg:col-span-1">
            <Card className="border-primary-border lg:sticky lg:top-24">
              <div className="rounded-xl border border-primary-border bg-primary-light p-4 text-center">
                <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                  Tổng giá trị giải thưởng
                </p>
                <p className="mt-1 text-2xl font-bold text-primary">
                  {contest.totalPrize}
                </p>
              </div>

              <h2 className="mt-5 text-lg font-bold text-ink">
                Thông tin cuộc thi
              </h2>

              <div className="mt-4 space-y-4 border-t border-border pt-4 text-sm">
                <div className="flex items-start gap-3">
                  <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <p className="font-medium text-ink">Hạn chót đăng ký</p>
                    <p className="text-muted">{contest.registrationDeadline}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Users className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <p className="font-medium text-ink">Hình thức đội thi</p>
                    <p className="text-muted">{contest.teamSize}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <p className="font-medium text-ink">Đối tượng tham gia</p>
                    <p className="text-muted">{contest.eligibility}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <p className="font-medium text-ink">Địa điểm tổ chức</p>
                    <p className="text-muted">{contest.location}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <p className="font-medium text-ink">Đơn vị tổ chức</p>
                    <p className="text-muted">{contest.organizer}</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-border pt-5">
                <ContestRegistration
                  contestTitle={contest.title}
                  deadline={contest.registrationDeadline}
                  teamSize={contest.teamSize}
                  status={contest.status}
                />
              </div>
            </Card>
          </div>
        </div>
      </Section>
    </div>
  );
}
