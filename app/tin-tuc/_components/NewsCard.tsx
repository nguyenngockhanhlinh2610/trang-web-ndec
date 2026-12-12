import Link from "next/link";
import { ArrowRight, Calendar, Clock, User } from "lucide-react";
import { Button, Card } from "@/components/shared";
import type { NewsPost } from "@/content/posts";
import { NewsCategoryBadge } from "./NewsCategoryBadge";

interface NewsCardProps {
  post: NewsPost;
}

export function NewsCard({ post }: NewsCardProps) {
  return (
    <Card hoverable className="group flex h-full flex-col overflow-hidden !p-0">
      <Link
        href={`/tin-tuc/${post.slug}`}
        className="relative block aspect-[16/9] w-full overflow-hidden border-b border-border bg-primary-light"
      >
        <img
          src={post.coverImage}
          alt={post.coverAlt}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3">
          <NewsCategoryBadge category={post.category} onImage />
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-primary" />
            {post.publishedAt}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-primary" />
            {post.readTime}
          </span>
        </div>

        <h3 className="mt-3 text-lg font-bold leading-snug text-ink transition-colors group-hover:text-primary">
          <Link href={`/tin-tuc/${post.slug}`}>{post.title}</Link>
        </h3>

        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
          {post.summary}
        </p>

        <div className="mt-4 flex items-center gap-2 border-t border-border pt-4 text-xs text-muted">
          <User className="h-3.5 w-3.5 shrink-0 text-primary" />
          <span className="truncate font-medium text-ink">{post.author}</span>
        </div>

        <div className="mt-5">
          <Button
            href={`/tin-tuc/${post.slug}`}
            variant="secondary"
            className="w-full"
          >
            Đọc bài viết
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
