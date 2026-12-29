"use client";

import { useState } from "react";
import {
  Calendar,
  CheckCircle2,
  FlaskConical,
  MapPin,
  Trophy,
  Users,
} from "lucide-react";
import { Badge, Card } from "@/components/shared";
import type { ClubContest, ResearchActivity } from "@/content/contests";
import { ContestCard } from "./ContestCard";
import { ContestStatusBadge } from "./ContestStatusBadge";

type AcademicSection = "all" | "contests" | "research";
type ContestFilter = "all" | "open" | "upcoming" | "ended";

interface ContestCatalogProps {
  contests: ClubContest[];
  researchActivities: ResearchActivity[];
}

export function ContestCatalog({
  contests,
  researchActivities,
}: ContestCatalogProps) {
  const [section, setSection] = useState<AcademicSection>("all");
  const [filter, setFilter] = useState<ContestFilter>("all");

  const openContests = contests.filter((c) => c.status === "open");
  const upcomingContests = contests.filter((c) => c.status === "upcoming");
  const activeContests = contests.filter((c) => c.status !== "ended");
  const endedContests = contests.filter((c) => c.status === "ended");

  const sectionTabs: {
    value: AcademicSection;
    label: string;
    count: number;
  }[] = [
    {
      value: "all",
      label: "Tất cả Học thuật",
      count: contests.length + researchActivities.length,
    },
    {
      value: "contests",
      label: "Cuộc thi - Dự án",
      count: contests.length,
    },
    {
      value: "research",
      label: "Hoạt động Nghiên cứu Khoa học",
      count: researchActivities.length,
    },
  ];

  const statusTabs: { value: ContestFilter; label: string; count: number }[] = [
    { value: "all", label: "Tất cả", count: contests.length },
    { value: "open", label: "Đang diễn ra", count: openContests.length },
    {
      value: "upcoming",
      label: "Sắp kết thúc",
      count: upcomingContests.length,
    },
    { value: "ended", label: "Đã kết thúc", count: endedContests.length },
  ];

  return (
    <div className="space-y-14">
      {/* Thanh chọn 2 mục con của trang Học thuật */}
      <div
        className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-primary-border bg-surface p-1.5 shadow-xs"
        role="tablist"
        aria-label="Chọn mục con Học thuật"
      >
        {sectionTabs.map((tab) => {
          const isActive = section === tab.value;
          return (
            <button
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSection(tab.value)}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors ${
                isActive
                  ? "border-primary bg-primary text-white shadow-xs"
                  : "border-transparent bg-transparent text-muted hover:bg-primary-light hover:text-primary"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                  isActive
                    ? "bg-primary-hover text-white"
                    : "bg-surface-muted text-muted"
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Mục con 1: Cuộc thi - Dự án */}
      {(section === "all" || section === "contests") && (
        <div id="cuoc-thi-du-an" className="scroll-mt-24">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-primary">
                <Trophy className="h-4 w-4" />
                Mục 1 • Học thuật
              </div>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                Cuộc thi - Dự án
              </h2>
              <p className="mt-2 max-w-2xl text-base text-muted">
                Các cuộc thi học thuật, sân chơi giải quyết tình huống kinh doanh
                và dự án thực chiến do CLB NDEC tổ chức hoặc đồng hành phát động.
              </p>
            </div>
          </div>

          {/* Bộ lọc trạng thái trong mục Cuộc thi - Dự án */}
          <div
            className="mb-8 inline-flex flex-wrap gap-1.5 rounded-2xl border border-border bg-surface p-1.5 shadow-xs"
            role="tablist"
            aria-label="Lọc cuộc thi theo trạng thái"
          >
            {statusTabs.map((tab) => {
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

          {filter === "all" ? (
            <div className="space-y-12">
              {activeContests.length > 0 && (
                <div>
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-primary-border/70 pb-3">
                    <div className="flex items-center gap-3">
                      <span className="h-6 w-1.5 rounded-full bg-primary" />
                      <h3 className="text-xl font-bold text-ink sm:text-2xl">
                        Đang diễn ra &amp; Sắp kết thúc
                      </h3>
                      <ContestStatusBadge status="open" />
                    </div>
                    <p className="text-sm font-medium text-muted">
                      {activeContests.length} cuộc thi đang mở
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
                        Cuộc thi - Dự án đã kết thúc
                      </h3>
                      <ContestStatusBadge status="ended" />
                    </div>
                    <p className="text-sm font-medium text-muted">
                      {endedContests.length} cuộc thi đã tổ chức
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
      )}

      {/* Mục con 2: Hoạt động Nghiên cứu Khoa học */}
      {(section === "all" || section === "research") && (
        <div id="nghien-cuu-khoa-hoc" className="scroll-mt-24">
          <div className="mb-8 border-b border-primary-border/70 pb-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-primary">
              <FlaskConical className="h-4 w-4" />
              Mục 2 • Học thuật
            </div>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Hoạt động Nghiên cứu Khoa học
            </h2>
            <p className="mt-2 max-w-2xl text-base text-muted">
              Các hoạt động nghiên cứu khoa học sinh viên, seminar phương pháp
              nghiên cứu và đồng hành hội thảo học thuật tại Ngành Kinh tế số – NTTU.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {researchActivities.map((item) => (
              <Card
                key={item.id}
                hoverable
                className="flex h-full flex-col justify-between border-primary-border/80"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <ContestStatusBadge status={item.status} />
                    <Badge variant="accent">{item.category}</Badge>
                  </div>

                  <h3 className="mt-4 text-lg font-bold leading-snug text-ink">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.summary}
                  </p>

                  <div className="mt-4 space-y-2 border-t border-border pt-3.5 text-sm text-muted">
                    <div className="flex items-start gap-2">
                      <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span className="font-medium text-ink">
                        {item.timeline}
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Users className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{item.target}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{item.location}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 rounded-xl border border-primary-border/70 bg-primary-light/60 p-4">
                  <p className="text-xs font-bold uppercase tracking-wide text-primary">
                    Nội dung trọng tâm
                  </p>
                  <ul className="mt-2 space-y-2">
                    {item.highlights.map((highlight, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-sm text-ink"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
