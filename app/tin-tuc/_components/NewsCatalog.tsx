"use client";

import { useMemo, useState } from "react";
import { PenSquare, Search, X } from "lucide-react";
import { Button, Card } from "@/components/shared";
import {
  NEWS_CATEGORIES,
  type NewsCategory,
  type NewsPost,
} from "@/content/posts";
import { NewsCard } from "./NewsCard";

type CategoryFilter = "all" | NewsCategory;

interface NewsCatalogProps {
  posts: NewsPost[];
  postHref?: string;
}

export function NewsCatalog({ posts, postHref = "#tao-bai-viet" }: NewsCatalogProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("all");
  const [query, setQuery] = useState("");

  const tabs: { value: CategoryFilter; label: string; count: number }[] = [
    { value: "all", label: "Tất cả bài viết", count: posts.length },
    ...NEWS_CATEGORIES.map((category) => ({
      value: category,
      label: category,
      count: posts.filter((post) => post.category === category).length,
    })),
  ];

  const filteredPosts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return posts.filter((post) => {
      const matchesCategory =
        selectedCategory === "all" || post.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      return (
        post.title.toLowerCase().includes(normalizedQuery) ||
        post.summary.toLowerCase().includes(normalizedQuery) ||
        post.author.toLowerCase().includes(normalizedQuery) ||
        post.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery))
      );
    });
  }, [posts, selectedCategory, query]);

  const handleReset = () => {
    setSelectedCategory("all");
    setQuery("");
  };

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-border bg-surface p-1.5 shadow-xs"
          role="tablist"
          aria-label="Lọc bài viết theo chuyên mục"
        >
          {tabs.map((tab) => {
            const isActive = selectedCategory === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(tab.value)}
                className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? "border-primary-border bg-primary-light text-primary shadow-xs"
                    : "border-transparent bg-transparent text-muted hover:bg-surface-muted hover:text-ink"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs ${
                    isActive
                      ? "bg-primary-border/60 text-primary"
                      : "bg-surface-muted text-muted"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:max-w-xs">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Tìm kiếm bài viết, chủ đề..."
            aria-label="Tìm kiếm bài viết tin tức"
            className="w-full rounded-xl border border-border bg-surface py-2.5 pr-9 pl-10 text-sm text-ink placeholder:text-muted focus:border-primary focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Xóa từ khóa tìm kiếm"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-muted hover:bg-surface-muted hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-primary-border/60 pb-3">
        <div className="flex items-center gap-3">
          <span className="h-6 w-1 rounded-full bg-primary" />
          <h2 className="text-xl font-bold text-ink sm:text-2xl">
            {selectedCategory === "all" ? "Tất cả tin tức" : selectedCategory}
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-sm text-muted">
            Hiển thị {filteredPosts.length} bài viết
          </p>
          <Button href={postHref} size="sm">
            <PenSquare className="h-4 w-4" />
            Đăng bài viết
          </Button>
        </div>
      </div>

      {filteredPosts.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post) => (
            <NewsCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <Card className="py-12 text-center">
          <p className="text-base font-semibold text-ink">
            Không tìm thấy bài viết phù hợp
          </p>
          <p className="mt-1.5 text-sm text-muted">
            Thử thay đổi từ khóa tìm kiếm hoặc chọn lại chuyên mục khác.
          </p>
          <div className="mt-5">
            <Button variant="outline" size="sm" onClick={handleReset}>
              Đặt lại bộ lọc
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}
