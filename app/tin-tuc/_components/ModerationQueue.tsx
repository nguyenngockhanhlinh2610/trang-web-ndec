"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Trash2,
  User,
  XCircle,
} from "lucide-react";
import { Badge, Button, Card } from "@/components/shared";
import type {
  MemberPostSubmission,
  SubmissionStatus,
} from "@/content/posts/submissions";

interface ModerationQueueProps {
  initialSubmissions: MemberPostSubmission[];
}

type FilterTab = "all" | SubmissionStatus;

export function ModerationQueue({
  initialSubmissions,
}: ModerationQueueProps) {
  const [submissions, setSubmissions] =
    useState<MemberPostSubmission[]>(initialSubmissions);
  const [activeTab, setActiveTab] = useState<FilterTab>("pending");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [rejectionNote, setRejectionNote] = useState("");
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const pendingCount = submissions.filter((s) => s.status === "pending").length;
  const approvedCount = submissions.filter(
    (s) => s.status === "approved"
  ).length;
  const rejectedCount = submissions.filter(
    (s) => s.status === "rejected"
  ).length;

  const filtered =
    activeTab === "all"
      ? submissions
      : submissions.filter((item) => item.status === activeTab);

  const handleApprove = async (id: string) => {
    setBusyId(id);
    setFeedback(null);

    try {
      const response = await fetch(`/api/tin-tuc/submissions/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "approve" }),
      });

      const data = (await response.json()) as {
        submission?: MemberPostSubmission;
        message?: string;
        error?: string;
      };

      if (!response.ok || !data.submission) {
        setFeedback({
          type: "error",
          message: data.error || "Không thể duyệt bài viết.",
        });
        return;
      }

      setSubmissions((prev) =>
        prev.map((item) => (item.id === id ? data.submission! : item))
      );
      setFeedback({
        type: "success",
        message: data.message || "Đã duyệt và đăng bài viết lên website.",
      });
    } catch {
      setFeedback({
        type: "error",
        message: "Lỗi kết nối khi duyệt bài viết.",
      });
    } finally {
      setBusyId(null);
    }
  };

  const handleReject = async (id: string) => {
    setBusyId(id);
    setFeedback(null);

    try {
      const response = await fetch(`/api/tin-tuc/submissions/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "reject",
          rejectionNote: rejectionNote.trim() || undefined,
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
          message: data.error || "Không thể từ chối bài viết.",
        });
        return;
      }

      setSubmissions((prev) =>
        prev.map((item) => (item.id === id ? data.submission! : item))
      );
      setRejectingId(null);
      setRejectionNote("");
      setFeedback({
        type: "success",
        message: data.message || "Đã từ chối bài viết.",
      });
    } catch {
      setFeedback({
        type: "error",
        message: "Lỗi kết nối khi từ chối bài viết.",
      });
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id: string) => {
    setBusyId(id);
    try {
      const response = await fetch(`/api/tin-tuc/submissions/${id}`, {
        method: "DELETE",
      });
      if (response.ok) {
        setSubmissions((prev) => prev.filter((item) => item.id !== id));
      }
    } finally {
      setBusyId(null);
    }
  };

  const tabs: { value: FilterTab; label: string; count: number }[] = [
    { value: "pending", label: "Chờ duyệt", count: pendingCount },
    { value: "approved", label: "Đã duyệt", count: approvedCount },
    { value: "rejected", label: "Từ chối", count: rejectedCount },
    { value: "all", label: "Tất cả", count: submissions.length },
  ];

  return (
    <Card className="mb-8 border-primary-border bg-surface shadow-xs">
      <div className="flex flex-col gap-4 border-b border-border pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-bold text-ink">
              Kiểm duyệt bài viết thành viên
            </h2>
            {pendingCount > 0 && (
              <Badge variant="accent">{pendingCount} bài chờ duyệt</Badge>
            )}
          </div>
          <p className="mt-1 text-sm text-muted">
            Xem trước, phê duyệt để hiển thị công khai trên trang Tin tức hoặc từ
            chối bài viết do thành viên CLB gửi lên.
          </p>
        </div>

        <div className="inline-flex flex-wrap gap-1.5 rounded-xl border border-border bg-surface-muted p-1">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => setActiveTab(tab.value)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                  isActive
                    ? "bg-surface text-primary shadow-xs"
                    : "text-muted hover:text-ink"
                }`}
              >
                <span>{tab.label}</span>
                <span className="rounded-full bg-primary-light px-1.5 py-0.5 text-xs text-primary">
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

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

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-border bg-surface-muted/50 px-4 py-8 text-center text-sm text-muted">
          Không có bài viết nào trong mục này.
        </div>
      ) : (
        <div className="mt-5 space-y-4">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-border bg-surface-muted/40 p-4 sm:p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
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
                    <Badge variant="neutral">{item.category}</Badge>
                    <span className="text-xs text-muted">
                      Gửi lúc {item.createdAtLabel}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-ink sm:text-lg">
                    {item.title}
                  </h3>

                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                    <span className="inline-flex items-center gap-1 font-medium text-ink">
                      <User className="h-3.5 w-3.5 text-primary" />
                      {item.author}
                    </span>
                    <span>• MSSV: {item.authorStudentId}</span>
                    <span>• {item.authorRole}</span>
                  </div>
                </div>

                {item.status === "approved" && item.approvedSlug && (
                  <Link
                    href={`/tin-tuc/${item.approvedSlug}`}
                    className="rounded-lg border border-primary-border bg-surface px-3 py-1.5 text-xs font-semibold text-primary hover:bg-primary-light"
                  >
                    Xem bài đã đăng
                  </Link>
                )}
              </div>

              <div className="mt-3 grid gap-4 lg:grid-cols-12">
                <div
                  className={
                    item.coverImage &&
                    item.coverImage !== "/images/shared/logo-ndec.png"
                      ? "lg:col-span-8"
                      : "lg:col-span-12"
                  }
                >
                  <div className="space-y-2 rounded-xl border border-border bg-surface p-3.5 text-sm leading-relaxed text-ink">
                    {item.content.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>

                  {item.tags.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-xs text-muted"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {item.coverImage &&
                  item.coverImage !== "/images/shared/logo-ndec.png" && (
                    <div className="overflow-hidden rounded-xl border border-border bg-surface lg:col-span-4">
                      <img
                        src={item.coverImage}
                        alt={item.coverAlt}
                        className="h-48 w-full object-contain lg:h-full lg:max-h-60"
                      />
                    </div>
                  )}
              </div>

              {item.status === "rejected" && item.rejectionNote && (
                <p className="mt-3 text-xs text-muted">
                  Lý do từ chối: <strong>{item.rejectionNote}</strong>
                </p>
              )}

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3.5">
                {item.status === "pending" ? (
                  <>
                    {rejectingId === item.id ? (
                      <div className="flex w-full flex-col gap-2 sm:flex-row sm:items-center">
                        <input
                          type="text"
                          value={rejectionNote}
                          onChange={(e) => setRejectionNote(e.target.value)}
                          placeholder="Nhập lý do từ chối (không bắt buộc)..."
                          className="flex-1 rounded-lg border border-border bg-surface px-3 py-2 text-xs text-ink placeholder:text-muted focus:border-primary focus:outline-none sm:text-sm"
                        />
                        <div className="flex items-center gap-2">
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            disabled={busyId === item.id}
                            onClick={() => handleReject(item.id)}
                          >
                            Xác nhận từ chối
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            variant="ghost"
                            onClick={() => {
                              setRejectingId(null);
                              setRejectionNote("");
                            }}
                          >
                            Hủy
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-wrap items-center gap-2.5">
                        <Button
                          type="button"
                          size="sm"
                          disabled={busyId === item.id}
                          onClick={() => handleApprove(item.id)}
                        >
                          <CheckCircle2 className="h-4 w-4" />
                          {busyId === item.id
                            ? "Đang xử lý..."
                            : "Duyệt & Đăng lên web"}
                        </Button>
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          disabled={busyId === item.id}
                          onClick={() => {
                            setRejectingId(item.id);
                            setRejectionNote("");
                          }}
                        >
                          <XCircle className="h-4 w-4" />
                          Từ chối
                        </Button>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="flex w-full items-center justify-between gap-2 text-xs text-muted">
                    <span>
                      {item.reviewedAtLabel
                        ? `Đã xử lý lúc ${item.reviewedAtLabel}`
                        : ""}
                    </span>
                    <button
                      type="button"
                      disabled={busyId === item.id}
                      onClick={() => handleDelete(item.id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-xs font-medium text-muted hover:text-ink"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Xóa khỏi danh sách
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
