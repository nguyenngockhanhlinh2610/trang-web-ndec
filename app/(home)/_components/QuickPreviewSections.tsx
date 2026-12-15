import Link from "next/link";
import { Badge, Button, Card, Section } from "@/components/shared";
import { getAllEvents } from "@/content/events";
import { getAllContests } from "@/content/contests";
import { SectionHeaderBox } from "./SectionHeaderBox";
import { LATEST_NEWS } from "./homeData";

export function QuickPreviewSections() {
  const upcomingEvents = getAllEvents()
    .filter((event) => event.status === "upcoming")
    .slice(0, 2);

  const featuredContests = getAllContests()
    .filter((contest) => contest.status === "open" || contest.status === "upcoming")
    .slice(0, 2);

  return (
    <>
      {/* 1. Tin tức mới nhất */}
      <Section id="tin-tuc-moi" className="bg-surface">
        <SectionHeaderBox
          title="Tin tức mới nhất"
          subtitle="Cập nhật nhanh các hoạt động nổi bật, thông báo tuyển thành viên và bài viết chuyên môn từ NDEC."
          action={
            <Button href="/tin-tuc" variant="outline" size="sm">
              Xem tất cả tin tức
            </Button>
          }
        />
        <div className="grid gap-6 md:grid-cols-2">
          {LATEST_NEWS.map((item) => (
            <Card key={item.id} hoverable className="flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Badge>{item.tag}</Badge>
                  <span className="text-xs font-medium text-muted">{item.date}</span>
                </div>
                <h3 className="mt-4 text-lg font-semibold leading-snug text-ink">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{item.summary}</p>
              </div>
              <div className="mt-5 pt-4 border-t border-border">
                <Link
                  href="/tin-tuc"
                  className="inline-flex items-center text-sm font-semibold text-primary hover:text-primary-hover"
                >
                  Đọc thêm →
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* 2. Sự kiện sắp tới */}
      <Section
        id="su-kien-sap-toi"
        className="border-y border-primary-border/60 bg-primary-light/45"
      >
        <SectionHeaderBox
          title="Sự kiện sắp tới"
          subtitle="Tham gia workshop, talkshow và buổi chia sẻ thực chiến cùng chuyên gia trong ngành."
          action={
            <Button href="/su-kien" variant="outline" size="sm">
              Xem tất cả sự kiện
            </Button>
          }
        />
        <div className="grid gap-6 md:grid-cols-2">
          {upcomingEvents.map((event) => (
            <Card key={event.slug} hoverable className="flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="accent">{event.category}</Badge>
                  <span className="text-xs font-semibold text-primary">
                    {event.date} • {event.time}
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-bold leading-snug text-ink">
                  {event.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{event.summary}</p>
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                <span className="text-xs font-medium text-muted">{event.location}</span>
                <Button href={`/su-kien/${event.slug}`} size="sm" variant="secondary">
                  Xem chi tiết
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* 3. Cuộc thi nổi bật */}
      <Section id="cuoc-thi-noi-bat" className="bg-surface">
        <SectionHeaderBox
          title="Cuộc thi nổi bật"
          subtitle="Thử thách tư duy chiến lược, giải quyết bài toán thực tế và rinh giải thưởng hấp dẫn."
          action={
            <Button href="/cuoc-thi" variant="outline" size="sm">
              Xem tất cả cuộc thi
            </Button>
          }
        />
        <div className="grid gap-6 md:grid-cols-2">
          {featuredContests.map((contest) => (
            <Card key={contest.slug} hoverable className="flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant={contest.status === "open" ? "primary" : "accent"}>
                    {contest.status === "open" ? "Đang mở đăng ký" : "Sắp diễn ra"}
                  </Badge>
                  <span className="text-xs font-semibold text-accent">
                    Tổng giải thưởng: {contest.totalPrize}
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-bold leading-snug text-ink">
                  {contest.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-primary">{contest.tagline}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{contest.summary}</p>
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                <span className="text-xs font-medium text-muted">
                  Hạn đăng ký: {contest.registrationDeadline} • {contest.teamSize}
                </span>
                <Button href={`/cuoc-thi/${contest.slug}`} size="sm">
                  Tìm hiểu ngay
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
