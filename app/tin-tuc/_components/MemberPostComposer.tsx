"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ImagePlus,
  LogIn,
  PenSquare,
  Send,
  Trash2,
  X,
  XCircle,
} from "lucide-react";
import type { PublicMemberProfile } from "@/app/api/member-auth/membersData";
import { Badge, Button, Card } from "@/components/shared";
import { NEWS_CATEGORIES, type NewsCategory } from "@/content/posts";
import type { MemberPostSubmission } from "@/content/posts/submissions";

interface MemberPostComposerProps {
  member: PublicMemberProfile | null;
  initialSubmissions: MemberPostSubmission[];
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0) return "ND";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function MemberPostComposer({
  member,
  initialSubmissions,
}: MemberPostComposerProps) {
  const [expanded, setExpanded] = useState(false);
  const [submissions, setSubmissions] =
    useState<MemberPostSubmission[]>(initialSubmissions);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<NewsCategory>("Hoạt động CLB");
  const [content, setContent] = useState("");
  const [summary, setSummary] = useState("");
  const [tags, setTags] = useState("");
  const [coverImage, setCoverImage] = useState("");

  const [isUploading, setIsUploading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  if (!member) {
    return (
      <div id="tao-bai-viet" className="mb-8">
        <Card className="border-primary-border bg-surface !p-5 shadow-xs">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-primary-border bg-primary-light text-primary">
              <PenSquare className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-ink">
                Đăng bài chia sẻ cùng CLB NDEC
              </h2>
              <p className="mt-0.5 text-sm text-muted">
                Thành viên CLB sau khi đăng nhập có thể đăng bài viết và hình
                ảnh lên bảng tin. Bài viết sẽ được Admin kiểm duyệt trước khi
                hiển thị công khai.
              </p>
            </div>
          </div>

          <Button href="/dang-nhap" size="sm" className="shrink-0">
            <LogIn className="h-4 w-4" />
            Đăng nhập thành viên
          </Button>
        </div>
      </Card>
      </div>
    );
  }

  const primaryAffiliation = member.affiliations[0];
  const roleLabel = primaryAffiliation
    ? `${primaryAffiliation.role} • ${primaryAffiliation.department}`
    : `Thành viên • ${member.className}`;

  const handleImageUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setFeedback(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/tin-tuc/upload", {
        method: "POST",
        body: formData,
      });

      const data = (await response.json()) as { url?: string; error?: string };
      if (!response.ok || !data.url) {
        setFeedback({
          type: "error",
          message: data.error || "Không thể tải ảnh lên.",
        });
        return;
      }

      setCoverImage(data.url);
    } catch {
      setFeedback({
        type: "error",
        message: "Lỗi kết nối khi tải ảnh lên.",
      });
    } finally {
      setIsUploading(false);
      event.target.value = "";
    }
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setIsSubmitting(true);
    setFeedback(null);

    try {
      const response = await fetch("/api/tin-tuc/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          category,
          content,
          summary: summary || undefined,
          tags: tags || undefined,
          coverImage: coverImage || undefined,
        }),
      });

      const data = (await response.json()) as {
        submission?: MemberPostSubmission;
        message?: string;
        error?: string;
      };

      if (!response.ok || !data.submission) {
        setFeedback({
          type: "error",
          message: data.error || "Không thể gửi bài viết.",
        });
        return;
      }

      setSubmissions((prev) => [data.submission!, ...prev]);
      setFeedback({
        type: "success",
        message:
          data.message ||
          "Đã gửi bài viết thành công! Bài viết đang chờ Admin duyệt.",
      });
      setTitle("");
      setContent("");
      setSummary("");
      setTags("");
      setCoverImage("");
      setExpanded(false);
    } catch {
      setFeedback({
        type: "error",
        message: "Lỗi kết nối khi gửi bài viết.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteSubmission = async (id: string) => {
    try {
      const response = await fetch(`/api/tin-tuc/submissions/${id}`, {
        method: "DELETE",
      });
      if (response.ok) {
        setSubmissions((prev) => prev.filter((item) => item.id !== id));
      }
    } catch {
      // Ignore transient network errors on delete
    }
  };

  return (
    <div id="tao-bai-viet" className="mb-8 space-y-5">
      <Card className="border-primary-border bg-surface !p-5 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
            {getInitials(member.name)}
          </div>

          {!expanded ? (
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="flex-1 rounded-full border border-border bg-surface-muted px-4 py-2.5 text-left text-sm text-muted transition-colors hover:border-primary-border hover:bg-primary-light/60 hover:text-ink"
            >
              {member.name} ơi, bạn muốn chia sẻ bài viết gì với CLB NDEC?
            </button>
          ) : (
            <div className="flex-1">
              <p className="text-sm font-bold text-ink">{member.name}</p>
              <p className="text-xs text-muted">{roleLabel}</p>
            </div>
          )}

          {expanded && (
            <button
              type="button"
              onClick={() => setExpanded(false)}
              aria-label="Thu gọn khung đăng bài"
              className="rounded-lg p-1.5 text-muted hover:bg-surface-muted hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {!expanded && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3.5">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setExpanded(true)}
                className="inline-flex items-center gap-2 rounded-xl px-3 py-1.5 text-xs font-semibold text-muted transition-colors hover:bg-primary-light hover:text-primary sm:text-sm"
              >
                <PenSquare className="h-4 w-4 text-primary" />
                Viết bài mới
              </button>
              <button
                type="button"
                onClick={() => setExpanded(true)}
                className="inline-flex items-center gap-2 rounded-xl px-3 py-1.5 text-xs font-semibold text-muted transition-colors hover:bg-primary-light hover:text-primary sm:text-sm"
              >
                <ImagePlus className="h-4 w-4 text-accent" />
                Thêm ảnh bài viết
              </button>
            </div>

            <span className="text-xs text-muted">
              Bài đăng sẽ qua kiểm duyệt Admin trước khi hiển thị
            </span>
          </div>
        )}

        {expanded && (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4 border-t border-border pt-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label
                  htmlFor="member-post-title"
                  className="mb-1.5 block text-xs font-semibold text-ink sm:text-sm"
                >
                  Tiêu đề bài viết
                </label>
                <input
                  id="member-post-title"
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ví dụ: Chia sẻ kinh nghiệm tham gia Workshop AI..."
                  className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-primary focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="member-post-category"
                  className="mb-1.5 block text-xs font-semibold text-ink sm:text-sm"
                >
                  Chuyên mục
                </label>
                <select
                  id="member-post-category"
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
            </div>

            <div>
              <label
                htmlFor="member-post-content"
                className="mb-1.5 block text-xs font-semibold text-ink sm:text-sm"
              >
                Nội dung bài viết
              </label>
              <textarea
                id="member-post-content"
                rows={5}
                required
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Bạn muốn chia sẻ điều gì? (Nhấn Enter để xuống đoạn mới)"
                className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm leading-relaxed text-ink placeholder:text-muted focus:border-primary focus:outline-none"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="member-post-summary"
                  className="mb-1.5 block text-xs font-semibold text-ink sm:text-sm"
                >
                  Tóm tắt ngắn (không bắt buộc)
                </label>
                <input
                  id="member-post-summary"
                  type="text"
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Để trống sẽ tự trích từ nội dung..."
                  className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-primary focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="member-post-tags"
                  className="mb-1.5 block text-xs font-semibold text-ink sm:text-sm"
                >
                  Thẻ gắn kèm (cách nhau dấu phẩy)
                </label>
                <input
                  id="member-post-tags"
                  type="text"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  placeholder="NDEC, Kinh tế số, Chia sẻ"
                  className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-primary focus:outline-none"
                />
              </div>
            </div>

            <div className="rounded-xl border border-border bg-surface-muted p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-primary-border bg-surface px-3 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary-light sm:text-sm">
                  <ImagePlus className="h-4 w-4" />
                  <span>{isUploading ? "Đang tải ảnh..." : "Tải ảnh từ máy"}</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    onChange={handleImageUpload}
                    disabled={isUploading}
                    className="hidden"
                  />
                </label>

                <input
                  type="url"
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                  placeholder="Hoặc dán đường dẫn ảnh (https://...)"
                  aria-label="Đường dẫn ảnh bài viết"
                  className="min-w-[220px] flex-1 rounded-lg border border-border bg-surface px-3 py-2 text-xs text-ink placeholder:text-muted focus:border-primary focus:outline-none sm:text-sm"
                />
              </div>

              {coverImage && (
                <div className="relative mt-3 overflow-hidden rounded-xl border border-border bg-surface">
                  <img
                    src={coverImage}
                    alt="Xem trước ảnh bài viết thành viên"
                    className="max-h-64 w-full object-contain"
                  />
                  <button
                    type="button"
                    onClick={() => setCoverImage("")}
                    aria-label="Xóa ảnh đã chọn"
                    className="absolute top-2 right-2 rounded-full bg-surface/90 p-1.5 text-ink shadow-xs hover:bg-surface"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <p className="text-xs text-muted">
                Bài viết sẽ ở trạng thái <strong>Chờ duyệt</strong> cho đến khi
                Admin phê duyệt.
              </p>

              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setExpanded(false)}
                >
                  Hủy
                </Button>
                <Button
                  type="submit"
                  size="sm"
                  disabled={isSubmitting || isUploading}
                >
                  <Send className="h-4 w-4" />
                  {isSubmitting ? "Đang gửi..." : "Gửi bài chờ duyệt"}
                </Button>
              </div>
            </div>
          </form>
        )}

        {feedback && (
          <div
            className={`mt-4 flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-sm ${
              feedback.type === "success"
                ? "border-primary-border bg-primary-light text-ink"
                : "border-border bg-surface-muted text-ink"
            }`}
          >
            {feedback.type === "success" ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            ) : (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            )}
            <span>{feedback.message}</span>
          </div>
        )}
      </Card>

      {submissions.length > 0 && (
        <Card className="border-border bg-surface !p-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-ink sm:text-base">
              Bài viết của bạn ({submissions.length})
            </h3>
            <span className="text-xs text-muted">
              Theo dõi trạng thái kiểm duyệt từ Admin
            </span>
          </div>

          <div className="mt-3.5 space-y-3">
            {submissions.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-2.5 rounded-xl border border-border bg-surface-muted/60 p-3.5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {item.status === "pending" && (
                      <Badge variant="accent">
                        <Clock className="mr-1 h-3 w-3" />
                        Chờ duyệt
                      </Badge>
                    )}
                    {item.status === "approved" && (
                      <Badge variant="primary">
                        <CheckCircle2 className="mr-1 h-3 w-3" />
                        Đã duyệt
                      </Badge>
                    )}
                    {item.status === "rejected" && (
                      <Badge variant="neutral">
                        <XCircle className="mr-1 h-3 w-3" />
                        Từ chối
                      </Badge>
                    )}
                    <span className="text-xs text-muted">{item.category}</span>
                    <span className="text-xs text-muted">
                      • {item.createdAtLabel}
                    </span>
                  </div>

                  <p className="mt-1.5 truncate text-sm font-semibold text-ink">
                    {item.title}
                  </p>

                  {item.status === "rejected" && item.rejectionNote && (
                    <p className="mt-1 text-xs text-muted">
                      Lý do từ Admin: {item.rejectionNote}
                    </p>
                  )}
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {item.status === "approved" && item.approvedSlug && (
                    <Link
                      href={`/tin-tuc/${item.approvedSlug}`}
                      className="rounded-lg border border-primary-border bg-surface px-3 py-1.5 text-xs font-semibold text-primary hover:bg-primary-light"
                    >
                      Xem bài viết
                    </Link>
                  )}
                  {item.status !== "approved" && (
                    <button
                      type="button"
                      onClick={() => handleDeleteSubmission(item.id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-xs font-medium text-muted hover:text-ink"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Xóa
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
