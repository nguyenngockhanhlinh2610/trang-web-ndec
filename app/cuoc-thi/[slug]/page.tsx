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
  ExternalLink,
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
    { href: "#gioi-thieu", label: "1. Giới thiệu" },
    { href: "#timeline", label: "2. Mốc thời gian" },
    { href: "#giai-thuong", label: "3. Cơ cấu giải thưởng" },
    { href: "#the-le", label: "4. Thể lệ dự thi" },
  ];

  const keyFacts = [
    {
      icon: Trophy,
      label: "Tổng giải thưởng",
      value: contest.totalPrize,
      highlight: true,
    },
    {
      icon: Calendar,
      label: "Hạn chót đăng ký",
      value: contest.registrationDeadline,
      highlight: false,
    },
    {
      icon: Users,
      label: "Hình thức đội thi",
      value: contest.teamSize,
      highlight: false,
    },
    {
      icon: MapPin,
      label: "Địa điểm tổ chức",
      value: contest.location,
      highlight: false,
    },
  ];

  return (
    <div className="min-h-screen bg-primary-light">
      <Section className="border-b border-primary-border/60 bg-gradient-to-b from-primary-light to-surface pt-8 pb-8">
        <div className="mb-6">
          <Button href="/cuoc-thi" variant="ghost" size="sm" className="-ml-3">
            <ArrowLeft className="h-4 w-4" />
            Quay lại danh sách cuộc thi
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <ContestStatusBadge status={contest.status} />
          <Badge variant="accent" className="!text-xs sm:!text-sm">
            {contest.category}
          </Badge>
          <Badge variant="neutral" className="!text-xs sm:!text-sm">
            {contest.season}
          </Badge>
        </div>

        <h1 className="mt-4 max-w-4xl text-3xl font-bold tracking-tight text-ink sm:text-4xl sm:leading-tight">
          {contest.title}
        </h1>

        <p className="mt-2.5 text-lg font-semibold text-primary sm:text-xl">
          {contest.tagline}
        </p>

        <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
          {contest.summary}
        </p>

        {/* Thanh tóm tắt nhanh 4 thông tin cốt lõi ngay đầu trang */}
        <div className="mt-7 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {keyFacts.map((fact) => {
            const Icon = fact.icon;
            return (
              <div
                key={fact.label}
                className={`rounded-2xl border p-4 ${
                  fact.highlight
                    ? "border-primary-border bg-primary-light"
                    : "border-border bg-surface"
                }`}
              >
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted">
                  <Icon className="h-4 w-4 shrink-0 text-primary" />
                  {fact.label}
                </p>
                <p
                  className={`mt-1.5 break-words text-base font-bold leading-snug ${
                    fact.highlight ? "text-primary sm:text-lg" : "text-ink"
                  }`}
                >
                  {fact.value}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-7 overflow-hidden rounded-2xl border border-primary-border bg-gradient-to-br from-primary-light via-surface to-primary-light/70 p-4 shadow-xs sm:p-6">
          <div className="flex items-center justify-center overflow-hidden rounded-xl border border-border bg-surface p-2">
            <img
              src={contest.banner}
              alt={contest.bannerAlt}
              className="max-h-[520px] w-auto max-w-full rounded-lg object-contain"
            />
          </div>
        </div>

        {/* Mục lục chuyển nhanh tới từng phần */}
        <nav
          aria-label="Mục lục chi tiết cuộc thi"
          className="mt-6 flex flex-wrap items-center gap-2.5"
        >
          {quickNav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex items-center rounded-xl border border-primary-border bg-surface px-4 py-2.5 text-sm font-semibold text-primary shadow-xs transition-colors hover:bg-primary hover:text-white"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#dang-ky-du-thi"
            className="inline-flex items-center rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-primary-hover lg:hidden"
          >
            Đăng ký dự thi
          </a>
        </nav>
      </Section>

      <Section className="pt-8">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-8 lg:col-span-2">
            {/* 1. Giới thiệu */}
            <div id="gioi-thieu" className="scroll-mt-24">
              <Card className="sm:p-8">
                <div className="flex items-start gap-3.5 border-b border-border pb-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary-border bg-primary-light text-primary">
                    <BookOpen className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="text-xl font-bold text-ink sm:text-2xl">
                      Giới thiệu cuộc thi
                    </h2>
                    <p className="mt-1 text-sm text-muted sm:text-base">
                      Tổng quan bối cảnh, mục tiêu và giá trị dành cho thí sinh
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-4 text-base leading-7 text-ink/90">
                  {contest.introduction.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-6 rounded-2xl border border-primary-border bg-primary-light/70 p-5 sm:p-6">
                  <h3 className="text-base font-bold text-ink sm:text-lg">
                    Giá trị &amp; quyền lợi khi tham gia
                  </h3>
                  <ul className="mt-3.5 space-y-3">
                    {contest.objectives.map((item, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-base leading-relaxed text-ink"
                      >
                        <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {contest.postLinks.length > 0 && (
                  <div className="mt-6 rounded-2xl border border-border bg-surface-muted/70 p-5">
                    <h3 className="text-sm font-bold uppercase tracking-wide text-ink">
                      Bài viết thông báo &amp; tổng kết chính thức
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      {contest.postLinks.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-primary-border bg-surface px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
                        >
                          <ExternalLink className="h-4 w-4 shrink-0" />
                          <span>{link.label}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {contest.galleryImage && (
                  <div className="mt-6 overflow-hidden rounded-2xl border border-primary-border bg-surface-muted">
                    <img
                      src={contest.galleryImage}
                      alt={contest.galleryImageAlt ?? contest.title}
                      className="h-auto w-full object-cover"
                    />
                    {contest.galleryImageAlt && (
                      <p className="border-t border-border bg-surface px-4 py-2.5 text-sm font-medium text-muted">
                        {contest.galleryImageAlt}
                      </p>
                    )}
                  </div>
                )}
              </Card>
            </div>

            {/* 2. Các mốc thời gian (Timeline) */}
            <div id="timeline" className="scroll-mt-24">
              <Card className="sm:p-8">
                <div className="flex items-start gap-3.5 border-b border-border pb-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary-border bg-primary-light text-primary">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="text-xl font-bold text-ink sm:text-2xl">
                      Các mốc thời gian (Timeline)
                    </h2>
                    <p className="mt-1 text-sm text-muted sm:text-base">
                      Lộ trình chi tiết từng vòng thi và thời hạn cần lưu ý
                    </p>
                  </div>
                </div>

                <ol className="mt-6 space-y-6 border-l-2 border-primary-border pl-6">
                  {contest.timeline.map((step, index) => (
                    <li key={index} className="relative">
                      <span
                        className={`absolute -left-[33px] top-2 flex h-4 w-4 items-center justify-center rounded-full border-2 border-surface ${
                          step.isCurrent
                            ? "bg-primary ring-4 ring-primary-light"
                            : "bg-accent"
                        }`}
                      />
                      <div
                        className={`rounded-2xl border p-5 ${
                          step.isCurrent
                            ? "border-primary-border bg-primary-light/70"
                            : "border-border bg-surface-muted/70"
                        }`}
                      >
                        <div className="flex flex-wrap items-center gap-2.5">
                          <Badge
                            variant={step.isCurrent ? "primary" : "accent"}
                            className="!text-xs sm:!text-sm"
                          >
                            {step.phase}
                          </Badge>
                          <span className="inline-flex items-center gap-1.5 text-sm font-bold text-primary">
                            <Calendar className="h-4 w-4" />
                            {step.date}
                          </span>
                          {step.isCurrent && (
                            <span className="rounded-full bg-primary px-3 py-0.5 text-xs font-semibold text-white">
                              Đang diễn ra
                            </span>
                          )}
                        </div>

                        <h3 className="mt-3 text-lg font-bold text-ink">
                          {step.title}
                        </h3>
                        <p className="mt-1.5 text-base leading-relaxed text-muted">
                          {step.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </Card>
            </div>

            {/* 3. Cơ cấu giải thưởng */}
            <div id="giai-thuong" className="scroll-mt-24">
              <Card className="sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border pb-4">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary-border bg-primary-light text-primary">
                      <Trophy className="h-5 w-5" />
                    </span>
                    <div>
                      <h2 className="text-xl font-bold text-ink sm:text-2xl">
                        Cơ cấu giải thưởng
                      </h2>
                      <p className="mt-1 text-sm text-muted sm:text-base">
                        Hiện kim, học bổng và cơ hội nghề nghiệp dành cho các
                        đội xuất sắc
                      </p>
                    </div>
                  </div>
                  <Badge variant="primary" className="!px-4 !py-1.5 !text-sm">
                    Tổng giải thưởng: {contest.totalPrize}
                  </Badge>
                </div>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  {contest.prizes.map((prize, index) => {
                    const isLastAlone =
                      !prize.featured &&
                      index === contest.prizes.length - 1 &&
                      contest.prizes.length % 2 === 0;
                    return (
                    <div
                      key={index}
                      className={`flex flex-col rounded-2xl border p-6 ${
                        prize.featured
                          ? "border-primary bg-primary text-white shadow-sm sm:col-span-2"
                          : `border-primary-border bg-surface text-ink ${
                              isLastAlone ? "sm:col-span-2" : ""
                            }`
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold sm:text-sm ${
                            prize.featured
                              ? "bg-primary-hover text-white"
                              : "border border-primary-border bg-primary-light text-primary"
                          }`}
                        >
                          <Award className="h-4 w-4" />
                          {prize.rank}
                        </span>
                        <span
                          className={`text-sm font-semibold ${
                            prize.featured ? "text-primary-light" : "text-muted"
                          }`}
                        >
                          Số lượng: {prize.quantity}
                        </span>
                      </div>

                      <p
                        className={`mt-3.5 text-2xl font-bold tracking-tight sm:text-3xl ${
                          prize.featured ? "text-white" : "text-primary"
                        }`}
                      >
                        {prize.value}
                      </p>
                      <h3
                        className={`mt-1 text-lg font-bold ${
                          prize.featured ? "text-white" : "text-ink"
                        }`}
                      >
                        {prize.title}
                      </h3>

                      <ul
                        className={`mt-4 space-y-2.5 border-t pt-4 text-base leading-relaxed ${
                          prize.featured
                            ? "border-white/20 text-white"
                            : "border-border text-ink/90"
                        }`}
                      >
                        {prize.benefits.map((benefit, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2.5">
                            <CheckCircle2
                              className={`mt-1 h-4 w-4 shrink-0 ${
                                prize.featured
                                  ? "text-primary-border"
                                  : "text-primary"
                              }`}
                            />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    );
                  })}
                </div>
              </Card>
            </div>

            {/* 4. Thể lệ cuộc thi */}
            <div id="the-le" className="scroll-mt-24">
              <Card className="sm:p-8">
                <div className="flex items-start gap-3.5 border-b border-border pb-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary-border bg-primary-light text-primary">
                    <ShieldCheck className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="text-xl font-bold text-ink sm:text-2xl">
                      Thể lệ cuộc thi
                    </h2>
                    <p className="mt-1 text-sm text-muted sm:text-base">
                      Quy định đội thi, hình thức nộp bài và trọng số chấm điểm
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-5">
                  {contest.rules.map((group, index) => (
                    <div
                      key={index}
                      className="rounded-2xl border border-border bg-surface-muted/70 p-5 sm:p-6"
                    >
                      <h3 className="flex items-center gap-3 text-lg font-bold text-ink">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary text-sm font-bold text-white">
                          {index + 1}
                        </span>
                        {group.title}
                      </h3>
                      <ul className="mt-3.5 space-y-3 text-base leading-7 text-ink/90">
                        {group.items.map((rule, rIdx) => (
                          <li key={rIdx} className="flex items-start gap-3">
                            <CheckCircle2 className="mt-1.5 h-4 w-4 shrink-0 text-primary" />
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

          {/* Cột phải cố định: Tóm tắt & Đăng ký dự thi */}
          <div id="dang-ky-du-thi" className="scroll-mt-24 lg:col-span-1">
            <Card className="border-primary-border lg:sticky lg:top-24">
              <div className="rounded-2xl border border-primary-border bg-primary-light p-4 text-center">
                <p className="text-xs font-bold uppercase tracking-wide text-primary">
                  Tổng giá trị giải thưởng
                </p>
                <p className="mt-1 break-words text-xl font-bold leading-snug text-primary sm:text-2xl">
                  {contest.totalPrize}
                </p>
              </div>

              <h2 className="mt-5 text-lg font-bold text-ink sm:text-xl">
                Thông tin đăng ký
              </h2>

              <div className="mt-4 space-y-4 border-t border-border pt-4">
                <div className="flex items-start gap-3">
                  <Calendar className="mt-1 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                      Hạn chót đăng ký
                    </p>
                    <p className="mt-0.5 text-base font-semibold text-ink">
                      {contest.registrationDeadline}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Users className="mt-1 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                      Hình thức đội thi
                    </p>
                    <p className="mt-0.5 text-base font-semibold text-ink">
                      {contest.teamSize}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <GraduationCap className="mt-1 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                      Đối tượng tham gia
                    </p>
                    <p className="mt-0.5 text-sm font-medium leading-relaxed text-ink sm:text-base">
                      {contest.eligibility}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                      Địa điểm tổ chức
                    </p>
                    <p className="mt-0.5 text-sm font-medium leading-relaxed text-ink sm:text-base">
                      {contest.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Building2 className="mt-1 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                      Đơn vị tổ chức
                    </p>
                    <p className="mt-0.5 text-sm font-medium leading-relaxed text-ink sm:text-base">
                      {contest.organizer}
                    </p>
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
