import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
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

  return (
    <div className="min-h-screen bg-primary-light">
      <Section className="pt-8 pb-8">
        <div className="mb-6">
          <Button href="/su-kien" variant="ghost" size="sm" className="-ml-3">
            <ArrowLeft className="h-4 w-4" />
            Quay lại danh sách sự kiện
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <EventStatusBadge status={event.status} />
          <Badge variant="accent">{event.category}</Badge>
        </div>

        <h1 className="mt-4 max-w-4xl text-2xl font-bold tracking-tight text-ink sm:text-4xl">
          {event.title}
        </h1>

        <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
          {event.summary}
        </p>

        <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs">
          <div className="aspect-[16/9] max-h-[460px] w-full overflow-hidden bg-primary-light">
            <img
              src={event.poster}
              alt={event.posterAlt}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </Section>

      <Section className="pt-2">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-8 lg:col-span-2">
            <Card>
              <h2 className="text-xl font-bold text-ink sm:text-2xl">
                Giới thiệu sự kiện
              </h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-muted">
                {event.description.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-6 rounded-xl border border-primary-border bg-primary-light/60 p-5">
                <h3 className="text-base font-semibold text-ink">
                  Điểm nổi bật của chương trình
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {event.highlights.map((item, index) => (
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

            <Card>
              <h2 className="text-xl font-bold text-ink sm:text-2xl">
                Lịch trình sự kiện
              </h2>
              <p className="mt-1 text-sm text-muted">
                Khung thời gian dự kiến cho từng phần nội dung trong chương trình.
              </p>

              <ol className="mt-6 space-y-6 border-l-2 border-primary-border pl-5">
                {event.schedule.map((item, index) => (
                  <li key={index} className="relative">
                    <span className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full border-2 border-surface bg-primary" />
                    <span className="inline-flex items-center rounded-full border border-primary-border bg-primary-light px-3 py-0.5 text-xs font-semibold text-primary">
                      {item.time}
                    </span>
                    <h3 className="mt-2 text-base font-semibold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ol>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <Card className="lg:sticky lg:top-24">
              <h2 className="text-lg font-bold text-ink">Thông tin tham gia</h2>

              <div className="mt-4 space-y-4 border-t border-border pt-4 text-sm">
                <div className="flex items-start gap-3">
                  <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <p className="font-medium text-ink">Ngày tổ chức</p>
                    <p className="text-muted">{event.date}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <p className="font-medium text-ink">Thời gian</p>
                    <p className="text-muted">{event.time}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <p className="font-medium text-ink">Địa điểm</p>
                    <p className="text-muted">{event.location}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mic className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <p className="font-medium text-ink">Diễn giả / Điều phối</p>
                    <p className="text-muted">{event.speaker}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Users className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <p className="font-medium text-ink">Quy mô dự kiến</p>
                    <p className="text-muted">{event.capacity}</p>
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
