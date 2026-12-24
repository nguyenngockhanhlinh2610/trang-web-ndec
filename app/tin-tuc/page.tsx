import type { Metadata } from "next";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  Layers,
  Newspaper,
  User,
} from "lucide-react";
import {
  getCurrentMember,
  isCommunicationsLead,
} from "@/app/api/member-auth/session";
import { Badge, Button, Card, Section } from "@/components/shared";
import { NEWS_CATEGORIES } from "@/content/posts";
import { isNewsAdmin } from "@/content/posts/adminAuth";
import { getAllNewsPostsAsync } from "@/content/posts/store";
import {
  getPendingSubmissionsCount,
  readSubmissions,
} from "@/content/posts/submissions";
import { MemberPostComposer } from "./_components/MemberPostComposer";
import { NewsCatalog } from "./_components/NewsCatalog";
import { NewsCategoryBadge } from "./_components/NewsCategoryBadge";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Tin tức",
  description:
    "Tin tức, thông báo hoạt động và bài viết chia sẻ kiến thức kinh tế số từ Câu lạc bộ NDEC.",
};

export default async function TinTucPage() {
  const [posts, isAdmin, member, allSubmissions, pendingCount] =
    await Promise.all([
      getAllNewsPostsAsync(),
      isNewsAdmin(),
      getCurrentMember(),
      readSubmissions(),
      getPendingSubmissionsCount(),
    ]);
  const isCommsLead = isCommunicationsLead(member);
  const memberSubmissions = member
    ? allSubmissions.filter((item) => item.authorStudentId === member.studentId)
    : [];
  const featuredPost = posts.find((post) => post.featured) ?? posts[0];

  const stats = [
    {
      icon: Newspaper,
      label: "Bài viết đã đăng",
      value: `${posts.length} tin bài`,
    },
    {
      icon: Layers,
      label: "Chuyên mục",
      value: `${NEWS_CATEGORIES.length} chủ đề`,
    },
    {
      icon: BookOpen,
      label: "Nội dung trọng tâm",
      value: "Kinh tế số & CLB",
    },
  ];

  return (
    <div className="min-h-screen bg-primary-light">
      <Section className="border-b border-primary-border bg-gradient-to-br from-primary-border/45 via-primary-light to-primary-border/35 pt-12 pb-12">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge
                variant="primary"
                className="!px-3.5 !py-1.5 !text-xs sm:!text-sm"
              >
                <span className="mr-2 inline-block h-2 w-2 rounded-full bg-primary" />
                Tin tức CLB NDEC
              </Badge>
              <Badge
                variant="accent"
                className="!px-3.5 !py-1.5 !text-xs sm:!text-sm"
              >
                Cập nhật thường xuyên
              </Badge>
            </div>

            <h1 className="mt-5 text-3xl font-bold tracking-tight text-ink sm:text-5xl sm:leading-[1.15]">
              Tin tức &amp; <span className="text-primary">Góc chia sẻ</span>
            </h1>

            <p className="mt-2.5 text-lg font-semibold text-accent sm:text-xl">
              Nhịp sống câu lạc bộ &amp; Tri thức kinh tế số dành cho sinh viên
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              Theo dõi các thông báo tuyển thành viên, tổng kết hoạt động nổi
              bật và bài viết chuyên môn do các ban của Câu lạc bộ NDEC thực
              hiện.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              {isCommsLead && (
                <Button
                  href="/tin-tuc/ban-truyen-thong"
                  variant="outline"
                  size="sm"
                >
                  Quản lý Tin tức (Ban Truyền thông)
                  {pendingCount > 0 ? ` (${pendingCount} chờ duyệt)` : ""}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              )}
              {isAdmin && (
                <Button href="/tin-tuc/quan-ly" variant="outline" size="sm">
                  Quản lý &amp; Duyệt bài
                  {pendingCount > 0 ? ` (${pendingCount} chờ duyệt)` : ""}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              )}
              <Button
                href={member ? "#tao-bai-viet" : "/dang-nhap"}
                size="sm"
              >
                {member ? "Đăng bài viết" : "Đăng bài viết (Đăng nhập)"}
                <ArrowRight className="h-4 w-4" />
              </Button>
              <a
                href="https://www.facebook.com/CLBKinhTeSoNTTU"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-primary-border bg-surface px-3.5 py-1.5 text-sm font-semibold text-primary transition-colors hover:bg-primary-light"
              >
                Fanpage Facebook CLB
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              {stats.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 rounded-xl border border-primary-border/80 bg-surface/90 px-3.5 py-3 shadow-xs"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-primary-border bg-surface text-primary">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-muted">
                        {item.label}
                      </p>
                      <p className="truncate text-sm font-bold text-ink">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {featuredPost && (
            <div className="lg:col-span-5">
              <Card className="border-primary-border bg-surface !p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="primary">Bài viết nổi bật</Badge>
                  <NewsCategoryBadge category={featuredPost.category} />
                </div>

                <h2 className="mt-4 text-lg font-bold leading-snug text-ink sm:text-xl">
                  {featuredPost.title}
                </h2>

                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
                  {featuredPost.summary}
                </p>

                <div className="mt-4 space-y-2 rounded-xl border border-primary-border/70 bg-primary-light/50 p-3.5 text-sm text-muted">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 shrink-0 text-primary" />
                    <span>Đăng ngày {featuredPost.publishedAt}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 shrink-0 text-primary" />
                    <span>{featuredPost.readTime}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 shrink-0 text-primary" />
                    <span>{featuredPost.author}</span>
                  </div>
                </div>

                <div className="mt-5">
                  <Button
                    href={`/tin-tuc/${featuredPost.slug}`}
                    className="w-full"
                  >
                    Đọc bài viết nổi bật
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </Card>
            </div>
          )}
        </div>
      </Section>

      <Section>
        <MemberPostComposer
          member={member}
          initialSubmissions={memberSubmissions}
        />
        <NewsCatalog
          posts={posts}
          postHref={member ? "#tao-bai-viet" : "/dang-nhap"}
        />
      </Section>
    </div>
  );
}
