import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  Film,
  MapPin,
  Mic,
  Users,
} from "lucide-react";
import { Badge, Button, Card, Section } from "@/components/shared";
import { getAllEvents, getEventBySlug } from "@/content/events";
import { EventRegistration } from "../_components/EventRegistration";
import { EventStatusBadge } from "../_components/EventStatusBadge";

interface EventDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllEvents().map((event) => ({
    slug: event.slug,
  }));
}

export async function generateMetadata({
  params,
}: EventDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = getEventBySlug(slug);

  if (!event) {
    return {
      title: "Không tìm thấy sự kiện",
    };
  }

  return {
    title: event.title,
    description: event.summary,
  };
}

export default async function EventDetailPage({
  params,
}: EventDetailPageProps) {
  const { slug } = await params;
  const event = getEventBySlug(slug);

  if (!event) {
    notFound();
  }

  const quickNav = [
    { href: "#gioi-thieu", label: "1. Giới thiệu" },
    { href: "#lich-trinh", label: "2. Lịch trình" },
  ];

  const keyFacts = [
    {
      icon: Calendar,
      label: "Ngày tổ chức",
      value: event.date,
      highlight: true,
    },
    {
      icon: Clock,
      label: "Khung thời gian",
      value: event.time,
      highlight: false,
    },
    {
      icon: Users,
      label: "Đối tượng / Quy mô",
      value: event.capacity,
      highlight: false,
    },
    {
      icon: MapPin,
      label: "Địa điểm tổ chức",
      value: event.location,
      highlight: false,
    },
  ];

  return (
    <div className="min-h-screen bg-surface-muted">
      <Section className="border-b border-primary-border/60 bg-gradient-to-b from-primary-light to-surface pt-8 pb-8">
        <div className="mb-6">
          <Button href="/su-kien" variant="ghost" size="sm" className="-ml-3">
            <ArrowLeft className="h-4 w-4" />
            Quay lại danh sách sự kiện
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <EventStatusBadge status={event.status} />
          <Badge variant="accent" className="!text-xs sm:!text-sm">
            {event.category}
          </Badge>
        </div>

        <h1 className="mt-4 max-w-4xl text-3xl font-bold tracking-tight text-ink sm:text-4xl sm:leading-tight">
          {event.title}
        </h1>

        <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
          {event.summary}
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
                  className={`mt-1.5 text-base font-bold leading-snug ${
                    fact.highlight ? "text-primary sm:text-lg" : "text-ink"
                  }`}
                >
                  {fact.value}
                </p>
              </div>
            );
          })}
        </div>

        {event.poster ? (
          <div className="mt-7 overflow-hidden rounded-2xl border border-primary-border bg-gradient-to-br from-primary-light via-surface to-primary-light/70 p-4 shadow-xs sm:p-6">
            <div className="flex items-center justify-center overflow-hidden rounded-xl border border-border bg-surface p-2">
              <img
                src={event.poster}
                alt={event.posterAlt}
                className="max-h-[520px] w-auto max-w-full rounded-lg object-contain"
              />
            </div>
          </div>
        ) : (
          <div className="mt-7 rounded-2xl border border-primary-border bg-gradient-to-br from-primary-light via-surface to-primary-light/70 p-8 text-center shadow-xs">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-primary-border bg-surface text-primary">
              <Film className="h-7 w-7" />
            </span>
            <p className="mt-3 text-lg font-bold text-ink">
              Bài đăng dạng Video Reel trên Facebook
            </p>
            <p className="mt-1 text-sm text-muted">
              Sự kiện này không có ảnh tĩnh — bạn có thể xem trực tiếp video
              Reel ở liên kết bên dưới.
            </p>
          </div>
        )}

        {/* Mục lục chuyển nhanh tới từng phần */}
        <nav
          aria-label="Mục lục chi tiết sự kiện"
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
            href="#dang-ky-su-kien"
            className="inline-flex items-center rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-primary-hover lg:hidden"
          >
            Đăng ký tham gia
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
                      Giới thiệu sự kiện
                    </h2>
                    <p className="mt-1 text-sm text-muted sm:text-base">
                      Nội dung chính và giá trị mang lại cho người tham dự
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-4 text-base leading-7 text-ink/90">
                  {event.description.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-6 rounded-2xl border border-primary-border bg-primary-light/70 p-5 sm:p-6">
                  <h3 className="text-base font-bold text-ink sm:text-lg">
                    Điểm nổi bật của chương trình
                  </h3>
                  <ul className="mt-3.5 space-y-3">
                    {event.highlights.map((item, index) => (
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

                {event.postLinks.length > 0 && (
                  <div className="mt-6 rounded-2xl border border-border bg-surface-muted/70 p-5">
                    <h3 className="text-sm font-bold uppercase tracking-wide text-ink">
                      Bài viết &amp; Video chính thức trên Facebook
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      {event.postLinks.map((link) => (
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

                {event.galleryImages && event.galleryImages.length > 0 && (
                  <div className="mt-6 space-y-4">
                    <h3 className="text-base font-bold text-ink">
                      Hình ảnh lịch trình &amp; tổng kết (Recap)
                    </h3>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {event.galleryImages.map((img) => (
                        <div
                          key={img.src}
                          className="overflow-hidden rounded-2xl border border-primary-border/80 bg-surface-muted"
                        >
                          <div className="flex h-64 items-center justify-center bg-surface p-2">
                            <img
                              src={img.src}
                              alt={img.alt}
                              className="max-h-full max-w-full rounded-lg object-contain"
                            />
                          </div>
                          <p className="border-t border-border bg-surface px-4 py-2.5 text-xs font-medium text-muted sm:text-sm">
                            {img.alt}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </Card>
            </div>

            {/* 2. Lịch trình */}
            <div id="lich-trinh" className="scroll-mt-24">
              <Card className="sm:p-8">
                <div className="flex items-start gap-3.5 border-b border-border pb-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary-border bg-primary-light text-primary">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="text-xl font-bold text-ink sm:text-2xl">
                      Lịch trình sự kiện
                    </h2>
                    <p className="mt-1 text-sm text-muted sm:text-base">
                      Khung thời gian dự kiến cho từng phần nội dung trong
                      chương trình
                    </p>
                  </div>
                </div>

                <ol className="mt-6 space-y-6 border-l-2 border-primary-border pl-6">
                  {event.schedule.map((item, index) => (
                    <li key={index} className="relative">
                      <span className="absolute -left-[33px] top-2 flex h-4 w-4 items-center justify-center rounded-full border-2 border-surface bg-primary ring-4 ring-primary-light" />
                      <div className="rounded-2xl border border-border bg-surface-muted/70 p-5">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-primary-border bg-primary-light px-3.5 py-1 text-xs font-bold text-primary sm:text-sm">
                          <Clock className="h-3.5 w-3.5" />
                          {item.time}
                        </span>
                        <h3 className="mt-3 text-lg font-bold text-ink">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-base leading-relaxed text-muted">
                          {item.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </Card>
            </div>
          </div>

          {/* Cột phải cố định: Thông tin tham gia & Đăng ký */}
          <div id="dang-ky-su-kien" className="scroll-mt-24 lg:col-span-1">
            <Card className="border-primary-border lg:sticky lg:top-24">
              <div className="rounded-2xl border border-primary-border bg-primary-light p-4 text-center">
                <p className="text-xs font-bold uppercase tracking-wide text-primary">
                  Thời gian diễn ra
                </p>
                <p className="mt-1 text-lg font-bold text-primary">
                  {event.date}
                </p>
                <p className="text-sm font-semibold text-ink">{event.time}</p>
              </div>

              <h2 className="mt-5 text-lg font-bold text-ink sm:text-xl">
                Thông tin tham gia
              </h2>

              <div className="mt-4 space-y-4 border-t border-border pt-4">
                <div className="flex items-start gap-3">
                  <Calendar className="mt-1 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                      Ngày tổ chức
                    </p>
                    <p className="mt-0.5 text-base font-semibold text-ink">
                      {event.date}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-1 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                      Thời gian
                    </p>
                    <p className="mt-0.5 text-base font-semibold text-ink">
                      {event.time}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                      Địa điểm
                    </p>
                    <p className="mt-0.5 text-sm font-medium leading-relaxed text-ink sm:text-base">
                      {event.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mic className="mt-1 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                      Đơn vị / Diễn giả
                    </p>
                    <p className="mt-0.5 text-sm font-medium leading-relaxed text-ink sm:text-base">
                      {event.speaker}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Users className="mt-1 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                      Đối tượng / Quy mô
                    </p>
                    <p className="mt-0.5 text-base font-semibold text-ink">
                      {event.capacity}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-border pt-5">
                <EventRegistration
                  eventTitle={event.title}
                  eventDate={event.date}
                  status={event.status}
                />
              </div>
            </Card>
          </div>
        </div>
      </Section>
    </div>
  );
}
