"use client";

import { useState } from "react";
import type { ClubContest } from "@/content/contests";
import { ContestCard } from "./ContestCard";
import { ContestStatusBadge } from "./ContestStatusBadge";

type ContestFilter = "all" | "open" | "upcoming" | "ended";

interface ContestCatalogProps {
  contests: ClubContest[];
}

export function ContestCatalog({ contests }: ContestCatalogProps) {
  const [filter, setFilter] = useState<ContestFilter>("all");

  const openContests = contests.filter((c) => c.status === "open");
  const upcomingContests = contests.filter((c) => c.status === "upcoming");
  const activeContests = contests.filter((c) => c.status !== "ended");
  const endedContests = contests.filter((c) => c.status === "ended");

  const tabs: { value: ContestFilter; label: string; count: number }[] = [
    { value: "all", label: "Tất cả cuộc thi", count: contests.length },
    { value: "open", label: "Đang diễn ra", count: openContests.length },
    {
      value: "upcoming",
      label: "Sắp kết thúc",
      count: upcomingContests.length,
    },
    { value: "ended", label: "Đã kết thúc", count: endedContests.length },
  ];

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Danh sách cuộc thi CLB NDEC
          </h2>
          <p className="mt-2 max-w-2xl text-base text-muted">
            Theo dõi các cuộc thi đang mở đơn, sắp khởi tranh và các mùa giải đã
            tổ chức thành công.
          </p>
        </div>
      </div>

      <div
        className="mb-10 inline-flex flex-wrap gap-1.5 rounded-2xl border border-border bg-surface p-1.5 shadow-xs"
        role="tablist"
        aria-label="Lọc cuộc thi theo trạng thái"
      >
        {tabs.map((tab) => {
          const isActive = filter === tab.value;
          return (
            <button
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setFilter(tab.value)}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors ${
                isActive
                  ? "border-primary-border bg-primary-light text-primary"
                  : "border-transparent bg-transparent text-muted hover:bg-surface-muted hover:text-ink"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                  isActive
                    ? "bg-surface text-primary"
                    : "bg-surface-muted text-muted"
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Khi chọn Tất cả: chia nhóm trực quan giống trang Sự kiện */}
      {filter === "all" ? (
        <div className="space-y-12">
          {activeContests.length > 0 && (
            <div>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-primary-border/70 pb-3">
                <div className="flex items-center gap-3">
                  <span className="h-6 w-1.5 rounded-full bg-primary" />
                  <h3 className="text-xl font-bold text-ink sm:text-2xl">
                    Cuộc thi đang &amp; sắp mở đăng ký
                  </h3>
                  <ContestStatusBadge status="open" />
                </div>
                <p className="text-sm font-medium text-muted">
                  {activeContests.length} sân chơi trong mùa giải mới
                </p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {activeContests.map((contest) => (
                  <ContestCard key={contest.slug} contest={contest} />
                ))}
              </div>
            </div>
          )}

          {endedContests.length > 0 && (
            <div>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
                <div className="flex items-center gap-3">
                  <span className="h-6 w-1.5 rounded-full bg-border" />
                  <h3 className="text-xl font-bold text-ink sm:text-2xl">
                    Cuộc thi đã kết thúc
                  </h3>
                  <ContestStatusBadge status="ended" />
                </div>
                <p className="text-sm font-medium text-muted">
                  {endedContests.length} cuộc thi đã vinh danh chung cuộc
                </p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {endedContests.map((contest) => (
                  <ContestCard key={contest.slug} contest={contest} />
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {contests
            .filter((contest) => contest.status === filter)
            .map((contest) => (
              <ContestCard key={contest.slug} contest={contest} />
            ))}
        </div>
      )}
    </div>
  );
}
