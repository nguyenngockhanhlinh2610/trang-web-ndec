import Link from "next/link";
import { CalendarDays, Newspaper, Trophy } from "lucide-react";
import { Badge, Button, Card, Section } from "@/components/shared";
import { getAllEvents } from "@/content/events";
import { getAllContests, type ContestStatus } from "@/content/contests";
import { getAllNewsPosts } from "@/content/posts";
import { ScrollReveal } from "./ScrollReveal";
import { SectionHeaderBox } from "./SectionHeaderBox";

const CONTEST_STATUS_LABEL: Record<ContestStatus, string> = {
  open: "Đang mở đăng ký",
  upcoming: "Sắp diễn ra",
  ended: "Đã kết thúc",
};

export function QuickPreviewSections() {
  // 1. Tự động lấy 2 tin tức mới nhất từ trang Tin tức
  const latestNews = getAllNewsPosts().slice(0, 2);

  // 2. Tự động lấy 2 sự kiện từ trang Sự kiện (ưu tiên sự kiện sắp diễn ra trước)
  const allEvents = getAllEvents();
  const upcomingEvents = allEvents.filter((event) => event.status === "upcoming");
  const pastEvents = allEvents.filter((event) => event.status !== "upcoming");
  const previewEvents = [...upcomingEvents, ...pastEvents].slice(0, 2);

  // 3. Tự động lấy 2 cuộc thi từ trang Cuộc thi (ưu tiên đang mở / sắp diễn ra trước)
  const allContests = getAllContests();
  const activeContests = allContests.filter(
    (contest) => contest.status === "open" || contest.status === "upcoming"
  );
  const pastContests = allContests.filter(
    (contest) => contest.status !== "open" && contest.status !== "upcoming"
  );
  const previewContests = [...activeContests, ...pastContests].slice(0, 2);

  return (
    <>
      {/* 1. Tin tức mới nhất */}
      <Section id="tin-tuc-moi" className="bg-surface">
        <ScrollReveal>
          <SectionHeaderBox
            icon={<Newspaper className="h-5 w-5" aria-hidden="true" />}
            title="Tin tức mới nhất"
            subtitle="Cập nhật tự động từ trang Tin tức — các hoạt động nổi bật, lễ ra mắt và thông báo mới nhất từ NDEC."
            action={
              <Button href="/tin-tuc" variant="outline" size="sm">
                Xem tất cả tin tức
              </Button>
            }
          />
        </ScrollReveal>
        <div className="grid gap-6 md:grid-cols-2">
          {latestNews.map((item, index) => (
            <ScrollReveal key={item.slug} delay={index * 140} className="h-full">
              <Card hoverable className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Badge>{item.category}</Badge>
                    <span className="text-xs font-medium text-muted">
                      {item.publishedAt}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold leading-snug text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {item.summary}
                  </p>
                </div>
                <div className="mt-5 border-t border-border pt-4">
                  <Link
                    href={`/tin-tuc/${item.slug}`}
                    className="inline-flex items-center text-sm font-semibold text-primary hover:text-primary-hover"
                  >
                    Đọc thêm →
                  </Link>
                </div>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </Section>

      {/* 2. Sự kiện sắp tới & nổi bật */}
      <Section
        id="su-kien-sap-toi"
        className="border-y border-primary-border/60 bg-primary-light/45"
      >
        <ScrollReveal>
          <SectionHeaderBox
            icon={<CalendarDays className="h-5 w-5" aria-hidden="true" />}
            title="Sự kiện nổi bật"
            subtitle="Tự động cập nhật từ trang Sự kiện — tham gia workshop, talkshow và các hoạt động thực chiến của NDEC."
            action={
              <Button href="/su-kien" variant="outline" size="sm">
                Xem tất cả sự kiện
              </Button>
            }
          />
        </ScrollReveal>
        <div className="grid gap-6 md:grid-cols-2">
          {previewEvents.map((event, index) => (
            <ScrollReveal key={event.slug} delay={index * 140} className="h-full">
              <Card hoverable className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="accent">{event.category}</Badge>
                      <Badge
                        variant={
                          event.status === "upcoming" ? "primary" : "neutral"
                        }
                      >
                        {event.status === "upcoming"
                          ? "Sắp diễn ra"
                          : "Đã diễn ra"}
                      </Badge>
                    </div>
                    <span className="text-xs font-semibold text-primary">
                      {event.date} • {event.time}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold leading-snug text-ink">
                    {event.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {event.summary}
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                  <span className="text-xs font-medium text-muted">
                    {event.location}
                  </span>
                  <Button
                    href={`/su-kien/${event.slug}`}
                    size="sm"
                    variant="secondary"
                  >
                    Xem chi tiết
                  </Button>
                </div>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </Section>

      {/* 3. Cuộc thi nổi bật */}
      <Section id="cuoc-thi-noi-bat" className="bg-surface">
        <ScrollReveal>
          <SectionHeaderBox
            icon={<Trophy className="h-5 w-5" aria-hidden="true" />}
            title="Cuộc thi nổi bật"
            subtitle="Tự động cập nhật từ trang Cuộc thi — thử thách tư duy chiến lược và giải quyết bài toán thực tế."
            action={
              <Button href="/cuoc-thi" variant="outline" size="sm">
                Xem tất cả cuộc thi
              </Button>
            }
          />
        </ScrollReveal>
        <div className="grid gap-6 md:grid-cols-2">
          {previewContests.map((contest, index) => (
            <ScrollReveal key={contest.slug} delay={index * 140} className="h-full">
              <Card hoverable className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge
                      variant={
                        contest.status === "open"
                          ? "primary"
                          : contest.status === "upcoming"
                            ? "accent"
                            : "neutral"
                      }
                    >
                      {CONTEST_STATUS_LABEL[contest.status]}
                    </Badge>
                    <span className="text-xs font-semibold text-accent">
                      {contest.totalPrize}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold leading-snug text-ink">
                    {contest.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-primary">
                    {contest.tagline}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {contest.summary}
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                  <span className="text-xs font-medium text-muted">
                    Hạn đăng ký: {contest.registrationDeadline} •{" "}
                    {contest.teamSize}
                  </span>
                  <Button href={`/cuoc-thi/${contest.slug}`} size="sm">
                    Tìm hiểu ngay
                  </Button>
                </div>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </Section>
    </>
  );
}
