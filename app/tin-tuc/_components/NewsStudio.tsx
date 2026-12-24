"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Facebook,
  LogOut,
  RefreshCw,
  Send,
  Settings2,
} from "lucide-react";
import { Badge, Button, Card } from "@/components/shared";
import { NEWS_CATEGORIES, type NewsCategory } from "@/content/posts";

interface NewsStudioProps {
  envConfigured: boolean;
  hideAdminHeader?: boolean;
}

export function NewsStudio({
  envConfigured,
  hideAdminHeader = false,
}: NewsStudioProps) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<NewsCategory>("Hoạt động CLB");
  const [author, setAuthor] = useState("Ban Truyền thông NDEC");
  const [summary, setSummary] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [publishToFacebook, setPublishToFacebook] = useState(true);

  const [facebookPageId, setFacebookPageId] = useState("");
  const [facebookAccessToken, setFacebookAccessToken] = useState("");

  const [isPublishing, setIsPublishing] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [publishFeedback, setPublishFeedback] = useState<{
    type: "success" | "error";
    message: string;
    slug?: string;
  } | null>(null);
  const [syncFeedback, setSyncFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const handlePublish = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsPublishing(true);
    setPublishFeedback(null);

    try {
      const response = await fetch("/api/tin-tuc", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          category,
          author,
          summary,
          content,
          tags,
          publishToFacebook,
          facebookPageId: facebookPageId || undefined,
          facebookAccessToken: facebookAccessToken || undefined,
          siteUrl:
            typeof window !== "undefined" ? window.location.origin : undefined,
        }),
      });

      const data = (await response.json()) as {
        error?: string;
        post?: { slug: string; title: string };
        facebook?: {
          attempted: boolean;
          success: boolean;
          postId?: string;
          error?: string;
        };
      };

      if (!response.ok || !data.post) {
        setPublishFeedback({
          type: "error",
          message: data.error || "Không thể đăng bài viết.",
        });
        return;
      }

      let fbNote = "";
      if (data.facebook?.attempted) {
        fbNote = data.facebook.success
          ? ` Đã tự động đăng lên Facebook Page (ID: ${data.facebook.postId}).`
          : ` Lưu ý Facebook: ${data.facebook.error}`;
      }

      setPublishFeedback({
        type: "success",
        message: `Đã đăng bài "${data.post.title}" lên website.${fbNote}`,
        slug: data.post.slug,
      });
      setTitle("");
      setSummary("");
      setContent("");
      setTags("");
    } catch {
      setPublishFeedback({
        type: "error",
        message: "Lỗi kết nối khi gửi bài viết.",
      });
    } finally {
      setIsPublishing(false);
    }
  };

  const handleSyncFromFacebook = async () => {
    setIsSyncing(true);
    setSyncFeedback(null);

    try {
      const response = await fetch("/api/tin-tuc/facebook-sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          facebookPageId: facebookPageId || undefined,
          facebookAccessToken: facebookAccessToken || undefined,
          limit: 10,
        }),
      });

      const data = (await response.json()) as {
        error?: string;
        syncedCount?: number;
      };

      if (!response.ok) {
        setSyncFeedback({
          type: "error",
          message: data.error || "Đồng bộ từ Facebook thất bại.",
        });
        return;
      }

      const count = data.syncedCount ?? 0;
      setSyncFeedback({
        type: "success",
        message:
          count > 0
            ? `Đã kéo thành công ${count} bài viết mới từ Facebook Page về trang Tin tức.`
            : "Trang Tin tức đã cập nhật đầy đủ, chưa có bài mới hơn trên Facebook Page.",
      });
    } catch {
      setSyncFeedback({
        type: "error",
        message: "Lỗi kết nối khi đồng bộ từ Facebook.",
      });
    } finally {
      setIsSyncing(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/tin-tuc/admin-auth", { method: "DELETE" });
    router.refresh();
  };

  return (
    <div className="space-y-6">
      {!hideAdminHeader && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-primary-border bg-surface px-5 py-3.5 shadow-xs">
          <p className="text-sm font-medium text-ink">
            Đang đăng nhập với quyền <span className="font-bold text-primary">Admin CLB NDEC</span>
          </p>
          <Button type="button" variant="outline" size="sm" onClick={handleLogout}>
            <LogOut className="h-4 w-4" />
            Đăng xuất Admin
          </Button>
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <Card>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-bold text-ink">
              Đăng bài mới (Web → Facebook)
            </h2>
            <Badge variant={publishToFacebook ? "primary" : "neutral"}>
              {publishToFacebook
                ? "Tự động đăng Facebook: Bật"
                : "Chỉ đăng trên Web"}
            </Badge>
          </div>
          <p className="mt-1.5 text-sm text-muted">
            Bài viết mới sẽ hiển thị ngay tại trang Tin tức và tự động đẩy lên
            Facebook Page nếu có cấu hình kết nối.
          </p>

          <form onSubmit={handlePublish} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="news-title"
                className="mb-1.5 block text-sm font-semibold text-ink"
              >
                Tiêu đề bài viết
              </label>
              <input
                id="news-title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ví dụ: NDEC mở đăng ký Workshop AI trong Kinh tế Số"
                className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-primary focus:outline-none"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="news-category"
                  className="mb-1.5 block text-sm font-semibold text-ink"
                >
                  Chuyên mục
                </label>
                <select
                  id="news-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as NewsCategory)}
                  className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-primary focus:outline-none"
                >
                  {NEWS_CATEGORIES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="news-author"
                  className="mb-1.5 block text-sm font-semibold text-ink"
                >
                  Tác giả / Ban phụ trách
                </label>
                <input
                  id="news-author"
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-primary focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="news-summary"
                className="mb-1.5 block text-sm font-semibold text-ink"
              >
                Tóm tắt ngắn
              </label>
              <textarea
                id="news-summary"
                rows={2}
                required
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Mô tả ngắn gọn nội dung chính của bài viết..."
                className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="news-content"
                className="mb-1.5 block text-sm font-semibold text-ink"
              >
                Nội dung chi tiết
              </label>
              <textarea
                id="news-content"
                rows={6}
                required
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Nhập nội dung bài viết (xuống dòng để tách đoạn)..."
                className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="news-tags"
                className="mb-1.5 block text-sm font-semibold text-ink"
              >
                Từ khóa (cách nhau bởi dấu phẩy)
              </label>
              <input
                id="news-tags"
                type="text"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="AI, Workshop, NDEC"
                className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-primary focus:outline-none"
              />
            </div>

            <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-primary-border bg-primary-light/60 p-3.5">
              <input
                type="checkbox"
                checked={publishToFacebook}
                onChange={(e) => setPublishToFacebook(e.target.checked)}
                className="h-4 w-4 accent-primary"
              />
              <span className="text-sm font-medium text-ink">
                Tự động đăng đồng thời lên Facebook Page sau khi lưu bài
              </span>
            </label>

            {publishFeedback && (
              <div
                className={`rounded-xl border p-4 text-sm ${
                  publishFeedback.type === "success"
                    ? "border-primary-border bg-primary-light text-ink"
                    : "border-red-200 bg-red-50 text-red-700"
                }`}
              >
                <p>{publishFeedback.message}</p>
                {publishFeedback.slug && (
                  <div className="mt-3">
                    <Button
                      href={`/tin-tuc/${publishFeedback.slug}`}
                      size="sm"
                      variant="secondary"
                    >
                      Xem bài viết vừa đăng
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </div>
            )}

            <Button type="submit" disabled={isPublishing} className="w-full">
              <Send className="h-4 w-4" />
              {isPublishing ? "Đang đăng bài..." : "Đăng bài viết"}
            </Button>
          </form>
        </Card>
      </div>

      <div className="space-y-6 lg:col-span-5">
        <Card>
          <div className="flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-lg font-bold text-ink">
              <Settings2 className="h-5 w-5 text-primary" />
              Kết nối Facebook Page
            </h2>
            <Badge variant={envConfigured ? "primary" : "neutral"}>
              {envConfigured ? "Đã cấu hình .env" : "Chưa có .env"}
            </Badge>
          </div>
          <p className="mt-2 text-sm text-muted">
            Bạn có thể cấu hình biến môi trường{" "}
            <code className="rounded bg-surface-muted px-1.5 py-0.5 text-xs">
              FACEBOOK_PAGE_ID
            </code>{" "}
            và{" "}
            <code className="rounded bg-surface-muted px-1.5 py-0.5 text-xs">
              FACEBOOK_PAGE_ACCESS_TOKEN
            </code>{" "}
            hoặc nhập tạm bên dưới để thử nghiệm ngay tại local.
          </p>

          <div className="mt-4 space-y-3">
            <div>
              <label
                htmlFor="fb-page-id"
                className="mb-1 block text-xs font-semibold text-ink"
              >
                Facebook Page ID (tùy chọn nếu đã có .env)
              </label>
              <input
                id="fb-page-id"
                type="text"
                value={facebookPageId}
                onChange={(e) => setFacebookPageId(e.target.value)}
                placeholder="Ví dụ: 123456789012345"
                className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-sm text-ink placeholder:text-muted focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="fb-token"
                className="mb-1 block text-xs font-semibold text-ink"
              >
                Page Access Token (tùy chọn nếu đã có .env)
              </label>
              <input
                id="fb-token"
                type="password"
                value={facebookAccessToken}
                onChange={(e) => setFacebookAccessToken(e.target.value)}
                placeholder="EAA..."
                className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-sm text-ink placeholder:text-muted focus:border-primary focus:outline-none"
              />
            </div>
          </div>
        </Card>

        <Card>
          <h2 className="flex items-center gap-2 text-lg font-bold text-ink">
            <Facebook className="h-5 w-5 text-primary" />
            Đồng bộ Facebook → Web
          </h2>
          <p className="mt-2 text-sm text-muted">
            Kéo các bài viết mới nhất từ Facebook Page về hiển thị tại trang
            Tin tức, tự động bỏ qua bài đã đồng bộ trước đó.
          </p>

          <div className="mt-4 flex flex-col gap-2.5">
            <Button
              type="button"
              variant="secondary"
              disabled={isSyncing}
              onClick={handleSyncFromFacebook}
              className="w-full"
            >
              <RefreshCw
                className={`h-4 w-4 ${isSyncing ? "animate-spin" : ""}`}
              />
              {isSyncing
                ? "Đang kéo bài từ Facebook..."
                : "Kéo bài mới từ Facebook Page"}
            </Button>
            <a
              href="https://www.facebook.com/CLBKinhTeSoNTTU"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
            >
              Mở Fanpage Facebook đã liên kết
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          {syncFeedback && (
            <div
              className={`mt-4 rounded-xl border p-3.5 text-sm ${
                syncFeedback.type === "success"
                  ? "border-primary-border bg-primary-light text-ink"
                  : "border-red-200 bg-red-50 text-red-700"
              }`}
            >
              {syncFeedback.message}
            </div>
          )}

          <div className="mt-5 rounded-xl border border-border bg-surface-muted p-4 text-xs leading-relaxed text-muted">
            <p className="flex items-center gap-1.5 font-semibold text-ink">
              <CheckCircle2 className="h-4 w-4 text-primary" />
              Webhook tự động tức thì (khi deploy HTTPS)
            </p>
            <p className="mt-1.5">
              Endpoint nhận sự kiện từ Facebook Page:{" "}
              <code className="rounded bg-surface px-1.5 py-0.5 text-ink">
                /api/tin-tuc/facebook-webhook
              </code>
            </p>
          </div>
        </Card>
      </div>
      </div>
    </div>
  );
}
