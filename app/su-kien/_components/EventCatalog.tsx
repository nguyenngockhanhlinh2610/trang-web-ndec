"use client";

import { useState } from "react";
import type { ClubEvent } from "@/content/events";
import { EventCard } from "./EventCard";
import { EventStatusBadge } from "./EventStatusBadge";

type FilterValue = "all" | "upcoming" | "ended";

interface EventCatalogProps {
  events: ClubEvent[];
}

export function EventCatalog({ events }: EventCatalogProps) {
  const [filter, setFilter] = useState<FilterValue>("all");

  const upcomingEvents = events.filter((e) => e.status === "upcoming");
  const endedEvents = events.filter((e) => e.status === "ended");

  const tabs: { value: FilterValue; label: string; count: number }[] = [
    { value: "all", label: "Tất cả sự kiện", count: events.length },
    { value: "upcoming", label: "Sắp diễn ra", count: upcomingEvents.length },
    { value: "ended", label: "Đã kết thúc", count: endedEvents.length },
  ];

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Danh sách sự kiện CLB NDEC
          </h2>
          <p className="mt-2 max-w-2xl text-base text-muted">
            Theo dõi các buổi workshop, talkshow sắp diễn ra và những chương
            trình đã tổ chức thành công.
          </p>
        </div>
      </div>

      <div
        className="mb-10 inline-flex flex-wrap gap-1.5 rounded-2xl border border-border bg-surface p-1.5 shadow-xs"
        role="tablist"
        aria-label="Lọc sự kiện theo trạng thái"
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
                  ? "border-primary-border bg-primary-light text-primary shadow-xs"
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

      {(filter === "all" || filter === "upcoming") && (
        <div className="mb-12">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-primary-border/70 pb-3">
            <div className="flex items-center gap-3">
              <span className="h-6 w-1.5 rounded-full bg-primary" />
              <h3 className="text-xl font-bold text-ink sm:text-2xl">
                Sự kiện sắp diễn ra
              </h3>
              <EventStatusBadge status="upcoming" />
            </div>
            <p className="text-sm font-medium text-muted">
              {upcomingEvents.length} sự kiện đang mở đăng ký
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {upcomingEvents.map((event) => (
              <EventCard key={event.slug} event={event} />
            ))}
          </div>
        </div>
      )}

      {(filter === "all" || filter === "ended") && (
        <div>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
            <div className="flex items-center gap-3">
              <span className="h-6 w-1.5 rounded-full bg-border" />
              <h3 className="text-xl font-bold text-ink sm:text-2xl">
                Sự kiện đã kết thúc
              </h3>
              <EventStatusBadge status="ended" />
            </div>
            <p className="text-sm font-medium text-muted">
              {endedEvents.length} sự kiện đã tổ chức
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {endedEvents.map((event) => (
              <EventCard key={event.slug} event={event} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
