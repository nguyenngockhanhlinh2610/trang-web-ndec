import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Tag,
  User,
} from "lucide-react";
import { Badge, Button, Card, Section } from "@/components/shared";
import { getAllNewsPosts } from "@/content/posts";
import {
  getNewsPostBySlugAsync,
  getRelatedNewsPostsAsync,
} from "@/content/posts/store";
import { NewsCard } from "../_components/NewsCard";
import { NewsCategoryBadge } from "../_components/NewsCategoryBadge";

export const dynamic = "force-dynamic";

interface NewsDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllNewsPosts().map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: NewsDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getNewsPostBySlugAsync(slug);

  if (!post) {
    return {
      title: "Không tìm thấy bài viết",
    };
  }

  return {
    title: post.title,
    description: post.summary,
  };
}

export default async function NewsDetailPage({ params }: NewsDetailPageProps) {
  const { slug } = await params;
  const post = await getNewsPostBySlugAsync(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = await getRelatedNewsPostsAsync(
    post.slug,
    post.category,
    3
  );

  return (
    <div className="min-h-screen bg-primary-light">
      <Section className="pt-8 pb-8">
        <div className="mb-6">
          <Button href="/tin-tuc" variant="ghost" size="sm" className="-ml-3">
            <ArrowLeft className="h-4 w-4" />
            Quay lại danh sách tin tức
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <NewsCategoryBadge category={post.category} />
          <span className="inline-flex items-center gap-1.5 text-sm text-muted">
            <Calendar className="h-4 w-4 text-primary" />
            {post.publishedAt}
          </span>
          <span className="inline-flex items-center gap-1.5 text-sm text-muted">
            <Clock className="h-4 w-4 text-primary" />
            {post.readTime}
          </span>
        </div>

        <h1 className="mt-4 max-w-4xl text-2xl font-bold tracking-tight text-ink sm:text-4xl">
          {post.title}
        </h1>

        <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
          {post.summary}
        </p>

        <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs">
          <div className="aspect-[16/9] max-h-[460px] w-full overflow-hidden bg-primary-light">
            <img
              src={post.coverImage}
              alt={post.coverAlt}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </Section>

      <Section className="pt-2">
        <div className="grid gap-8 lg:grid-cols-3">
          <article className="space-y-8 lg:col-span-2">
            <Card>
              <div className="rounded-xl border border-primary-border bg-primary-light/60 p-5">
                <h2 className="text-base font-semibold text-ink">
                  Điểm nhấn chính
                </h2>
                <ul className="mt-3 space-y-2.5">
                  {post.highlights.map((item, index) => (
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

              <div className="mt-6 space-y-5 text-base leading-relaxed text-ink">
                {post.content.map((paragraph, index) => (
                  <p key={index} className="text-muted">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-8 border-t border-border pt-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
                    <Tag className="h-4 w-4 text-primary" />
                    Từ khóa:
                  </span>
                  {post.tags.map((tag) => (
                    <Badge key={tag} variant="neutral">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>
          </article>

          <aside className="space-y-6 lg:col-span-1">
            <Card className="lg:sticky lg:top-24">
              <h2 className="text-lg font-bold text-ink">Thông tin bài viết</h2>

              <div className="mt-4 space-y-3 rounded-xl border border-border bg-surface-muted p-4 text-sm">
                <div className="flex items-start gap-2.5">
                  <User className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <p className="font-semibold text-ink">{post.author}</p>
                    <p className="text-xs text-muted">{post.authorRole}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 text-muted">
                  <Calendar className="h-4 w-4 shrink-0 text-primary" />
                  <span>Ngày đăng: {post.publishedAt}</span>
                </div>
                <div className="flex items-center gap-2.5 text-muted">
                  <Clock className="h-4 w-4 shrink-0 text-primary" />
                  <span>Thời gian đọc: {post.readTime}</span>
                </div>
                {post.facebookPermalink && (
                  <a
                    href={post.facebookPermalink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-primary-border bg-surface px-3.5 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary-light"
                  >
                    Xem bài viết gốc trên Facebook
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              <div className="mt-6 rounded-xl border border-primary-border bg-primary-light/60 p-4">
                <h3 className="text-sm font-bold text-ink">
                  Đồng hành cùng CLB NDEC
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                  Quan tâm đến các hoạt động học thuật và cơ hội trở thành thành
                  viên Gen 8? Khám phá ngay các chương trình đang mở.
                </p>
                <div className="mt-4 flex flex-col gap-2.5">
                  <Button href="/ung-tuyen" size="sm" className="w-full">
                    Ứng tuyển thành viên
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Button
                    href="/su-kien"
                    variant="outline"
                    size="sm"
                    className="w-full"
                  >
                    Xem sự kiện sắp tới
                  </Button>
                </div>
              </div>
            </Card>
          </aside>
        </div>
      </Section>

      {relatedPosts.length > 0 && (
        <Section
          title="Bài viết liên quan"
          subtitle="Khám phá thêm những tin tức và bài chia sẻ khác từ CLB NDEC."
          action={
            <Button href="/tin-tuc" variant="outline" size="sm">
              Xem tất cả
              <ArrowRight className="h-4 w-4" />
            </Button>
          }
          className="border-t border-primary-border/60"
        >
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedPosts.map((item) => (
              <NewsCard key={item.slug} post={item} />
            ))}
          </div>
        </Section>
      )}
    </div>
  );
}
