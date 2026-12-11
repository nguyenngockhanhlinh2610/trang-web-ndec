import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, MapPin, Trophy } from "lucide-react";
import { Badge, Button, Card, Section } from "@/components/shared";
import { getAllContests } from "@/content/contests";
import { getAllEvents } from "@/content/events";
import { HOME_LATEST_NEWS } from "./homeData";

export function HighlightsSection() {
  const events = getAllEvents();
  const upcomingEvents = events
    .filter((event) => event.status === "upcoming")
    .slice(0, 3);
  const featuredEvents =
    upcomingEvents.length > 0 ? upcomingEvents : events.slice(0, 3);

  const featuredContests = getAllContests().slice(0, 3);

  return (
    <>
      {/* 1. Tin tức mới nhất */}
      <Section
        title="Tin tức mới nhất"
        subtitle="Cập nhật nhanh các thông báo, hoạt động và bài viết chia sẻ kiến thức từ CLB NDEC."
        action={
          <Button href="/tin-tuc" variant="outline" size="sm">
            <span>Xem tất cả tin tức</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
        }
      >
        <div className="grid gap-6 md:grid-cols-3">
          {HOME_LATEST_NEWS.map((post) => (
            <Card key={post.id} hoverable className="flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Badge>{post.category}</Badge>
                  <span className="text-xs text-muted">{post.date}</span>
                </div>
                <h3 className="mt-4 line-clamp-2 text-lg font-semibold text-ink">
                  {post.title}
                </h3>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
                  {post.summary}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-border">
                <Link
                  href={post.href}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-hover"
                >
                  <span>Đọc tiếp</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* 2. Sự kiện sắp tới */}
      <Section
        title="Sự kiện sắp tới"
        subtitle="Tham gia các buổi workshop thực hành, talkshow và hoạt động giao lưu của CLB."
        className="bg-surface"
        action={
          <Button href="/su-kien" variant="outline" size="sm">
            <span>Xem tất cả sự kiện</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
        }
      >
        <div className="grid gap-6 md:grid-cols-3">
          {featuredEvents.map((event) => (
            <Card
              key={event.slug}
              hoverable
              className="flex flex-col overflow-hidden p-0"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-primary-light">
                <Image
                  src={event.poster}
                  alt={event.posterAlt}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge>
                      {event.status === "upcoming" ? "Sắp diễn ra" : "Đã kết thúc"}
                    </Badge>
                    <span className="text-xs font-medium text-muted">
                      {event.category}
                    </span>
                  </div>
                  <h3 className="mt-3 line-clamp-2 text-lg font-semibold text-ink">
                    {event.title}
                  </h3>
                  <div className="mt-3 space-y-1.5 text-xs text-muted">
                    <p className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 shrink-0 text-primary" />
                      <span>
                        {event.date} • {event.time}
                      </span>
                    </p>
                    <p className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" />
                      <span className="line-clamp-1">{event.location}</span>
                    </p>
                  </div>
                </div>
                <div className="mt-5 pt-4 border-t border-border">
                  <Link
                    href={`/su-kien/${event.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-hover"
                  >
                    <span>Xem chi tiết</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* 3. Cuộc thi nổi bật */}
      <Section
        title="Cuộc thi nổi bật"
        subtitle="Thử sức tại các sân chơi học thuật về kinh tế số, dữ liệu và công nghệ tài chính."
        action={
          <Button href="/cuoc-thi" variant="outline" size="sm">
            <span>Xem tất cả cuộc thi</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
        }
      >
        <div className="grid gap-6 md:grid-cols-3">
          {featuredContests.map((contest) => (
            <Card
              key={contest.slug}
              hoverable
              className="flex flex-col overflow-hidden p-0"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-primary-light">
                <Image
                  src={contest.banner}
                  alt={contest.bannerAlt}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="accent">{contest.season}</Badge>
                    <span className="text-xs font-medium text-muted">
                      {contest.category}
                    </span>
                  </div>
                  <h3 className="mt-3 line-clamp-2 text-lg font-semibold text-ink">
                    {contest.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-muted">
                    {contest.summary}
                  </p>
                  <p className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-primary">
                    <Trophy className="h-3.5 w-3.5 shrink-0" />
                    <span>Tổng giải thưởng: {contest.totalPrize}</span>
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-border">
                  <Link
                    href={`/cuoc-thi/${contest.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-hover"
                  >
                    <span>Tìm hiểu cuộc thi</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
