"use client";

import { useState } from "react";
import type { ClubContest } from "@/content/contests";
import { ContestCard } from "./ContestCard";

type ContestFilter = "all" | "open" | "upcoming" | "ended";

interface ContestCatalogProps {
  contests: ClubContest[];
}

export function ContestCatalog({ contests }: ContestCatalogProps) {
  const [filter, setFilter] = useState<ContestFilter>("all");

  const openContests = contests.filter((c) => c.status === "open");
  const upcomingContests = contests.filter((c) => c.status === "upcoming");
  const endedContests = contests.filter((c) => c.status === "ended");

  const tabs: { value: ContestFilter; label: string; count: number }[] = [
    { value: "all", label: "Tất cả cuộc thi", count: contests.length },
    { value: "open", label: "Đang mở đăng ký", count: openContests.length },
    { value: "upcoming", label: "Sắp mở đăng ký", count: upcomingContests.length },
    { value: "ended", label: "Đã kết thúc", count: endedContests.length },
  ];

  const visibleContests =
    filter === "all"
      ? contests
      : contests.filter((contest) => contest.status === filter);

  return (
    <div>
      <div
        className="mb-8 inline-flex flex-wrap gap-1.5 rounded-2xl border border-primary-border bg-surface p-1.5 shadow-xs"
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
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-colors ${
                isActive
                  ? "border-primary-border bg-primary-light text-primary"
                  : "border-transparent bg-transparent text-muted hover:bg-surface-muted hover:text-ink"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-xs ${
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

      <div className="space-y-8">
        {visibleContests.map((contest) => (
          <ContestCard key={contest.slug} contest={contest} />
        ))}
      </div>
    </div>
  );
}
