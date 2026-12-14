"use client";

import { useState } from "react";
import {
  BookOpenCheck,
  CalendarCheck,
  ChevronDown,
  Crown,
  Megaphone,
  ShieldCheck,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import { Badge, Button, Card } from "@/components/shared";
import { CharacterCarousel } from "./filmstrip/CharacterCarousel";
import {
  CLUB_DEPARTMENTS,
  CLUB_LEADERSHIP_OVERVIEW,
  type ClubDepartment,
} from "./homeData";

const DEPARTMENT_ICONS: Record<ClubDepartment["id"], typeof Megaphone> = {
  "truyen-thong": Megaphone,
  "su-kien": CalendarCheck,
  "hoc-thuat": BookOpenCheck,
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ""}${parts[parts.length - 1][0] ?? ""}`.toUpperCase();
}

export function StatsStrip() {
  const [leadershipOpen, setLeadershipOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<ClubDepartment["id"] | null>(null);

  const selectedDepartment =
    CLUB_DEPARTMENTS.find((dept) => dept.id === selectedId) ?? null;

  const handleToggle = (id: ClubDepartment["id"]) => {
    setSelectedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="cac-ban-chuyen-mon"
      className="border-y border-primary-border/60 bg-gradient-to-b from-primary-light/70 to-surface py-10 md:py-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Khối trên: Gộp chung Ban Cố vấn & Chủ Nhiệm NDEC thành 1 mục */}
        <div className="mb-10">
          <div className="mb-5">
            <h2 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
              Ban Cố vấn &amp; Điều hành NDEC
            </h2>
            <p className="mt-1 text-sm text-muted">
              Chọn để xem thông tin Ban Cố vấn, Chủ Nhiệm NDEC và định hướng hoạt động của Câu lạc bộ.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setLeadershipOpen((prev) => !prev)}
            aria-expanded={leadershipOpen}
            className="group w-full text-left focus:outline-none"
          >
            <Card
              className={`p-5 transition-all md:p-6 ${
                leadershipOpen
                  ? "border-primary bg-surface ring-2 ring-primary/20 shadow-md"
                  : "border-primary-border/80 bg-surface shadow-sm hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-md"
              }`}
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-4">
                  <span
                    className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      leadershipOpen
                        ? "bg-primary text-white"
                        : "bg-primary-light text-primary group-hover:bg-primary group-hover:text-white"
                    }`}
                  >
                    <ShieldCheck className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-bold text-ink sm:text-xl">
                        {CLUB_LEADERSHIP_OVERVIEW.name}
                      </h3>
                      <Badge variant={leadershipOpen ? "primary" : "accent"}>
                        {CLUB_LEADERSHIP_OVERVIEW.badgeText}
                      </Badge>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {CLUB_LEADERSHIP_OVERVIEW.shortDesc}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2 text-xs font-semibold text-primary">
                  <span>
                    {leadershipOpen ? "Đang mở chi tiết" : "Xem mô tả & nhân sự"}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      leadershipOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </div>
              </div>
            </Card>
          </button>

          {leadershipOpen && (
            <Card className="mt-4 border-primary-border bg-surface p-6 shadow-md md:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-5">
                <div className="max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="primary">
                      {CLUB_LEADERSHIP_OVERVIEW.badgeText}
                    </Badge>
                    <Badge variant="neutral">
                      {CLUB_LEADERSHIP_OVERVIEW.advisors.length +
                        CLUB_LEADERSHIP_OVERVIEW.executives.length}{" "}
                      thành viên
                    </Badge>
                  </div>
                  <h3 className="mt-3 text-2xl font-bold tracking-tight text-ink">
                    {CLUB_LEADERSHIP_OVERVIEW.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                    {CLUB_LEADERSHIP_OVERVIEW.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setLeadershipOpen(false)}
                  aria-label="Đóng chi tiết Ban Cố vấn & Chủ Nhiệm NDEC"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted transition-colors hover:bg-surface-muted hover:text-ink"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Vai trò &amp; trách nhiệm chính
                </h4>
                <ul className="mt-2.5 grid gap-2 sm:grid-cols-3">
                  {CLUB_LEADERSHIP_OVERVIEW.highlights.map((item) => (
                    <li
                      key={item}
                      className="rounded-xl border border-border bg-surface-muted px-3.5 py-2.5 text-xs leading-relaxed text-ink"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Chủ Nhiệm NDEC */}
              <div className="mt-6">
                <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
                  <Crown className="h-4 w-4 text-primary" aria-hidden="true" />
                  Chủ Nhiệm NDEC
                </h4>
                <div className="mt-3 grid gap-4 sm:grid-cols-2">
                  {CLUB_LEADERSHIP_OVERVIEW.executives.map((member) => (
                    <div
                      key={member.name}
                      className="flex items-center gap-3.5 rounded-xl border border-primary-border bg-primary-light/60 p-4"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                        {getInitials(member.name)}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-ink">
                          {member.name}
                        </p>
                        <p className="truncate text-xs font-semibold text-primary">
                          {member.role}
                        </p>
                        <p className="truncate text-xs text-muted">{member.cohort}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Ban Cố vấn */}
              <div className="mt-6">
                <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
                  <ShieldCheck className="h-4 w-4 text-accent" aria-hidden="true" />
                  Ban Cố vấn ({CLUB_LEADERSHIP_OVERVIEW.advisors.length})
                </h4>
                <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {CLUB_LEADERSHIP_OVERVIEW.advisors.map((member) => (
                    <div
                      key={member.name}
                      className="flex items-center gap-3 rounded-xl border border-border bg-surface-muted p-3.5"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-white">
                        {getInitials(member.name)}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-ink">
                          {member.name}
                        </p>
                        <p className="truncate text-xs font-medium text-primary">
                          {member.role}
                        </p>
                        <p className="truncate text-xs text-muted">{member.cohort}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {/* Dải phim 3D Filmstrip giới thiệu Ban Cố vấn & Chủ Nhiệm */}
              <div className="mt-6">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
                    <Users className="h-4 w-4 text-primary" aria-hidden="true" />
                    Dải phim 3D nhân sự (Filmstrip)
                  </h4>
                  <span className="text-xs text-muted">
                    Di chuột hoặc kéo ngang để tương tác
                  </span>
                </div>
                <CharacterCarousel
                  speed={0.79}
                  scale={1.0}
                  opacity={1.0}
                  hue={0}
                  saturation={1.0}
                  brightness={1.0}
                />
              </div>
            </Card>
          )}
        </div>

        {/* Khối dưới: 3 Ban Chuyên Môn Tại NDEC */}
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
              3 Ban Chuyên Môn Tại NDEC
            </h2>
            <p className="mt-1 text-sm text-muted">
              Chọn từng ban để xem mô tả chi tiết, Trưởng ban, Phó ban và các thành viên đang tham gia.
            </p>
          </div>
        </div>

        {/* 3 mục: Ban Truyền thông, Ban Sự kiện, Ban Học thuật */}
        <div className="grid gap-5 md:grid-cols-3">
          {CLUB_DEPARTMENTS.map((dept) => {
            const Icon = DEPARTMENT_ICONS[dept.id];
            const isSelected = selectedId === dept.id;
            const totalMembers = dept.members.length + 2;

            return (
              <button
                key={dept.id}
                type="button"
                onClick={() => handleToggle(dept.id)}
                aria-expanded={isSelected}
                className="group text-left focus:outline-none"
              >
                <Card
                  className={`flex h-full flex-col justify-between p-5 transition-all ${
                    isSelected
                      ? "border-primary bg-surface ring-2 ring-primary/20 shadow-md"
                      : "border-primary-border/80 bg-surface shadow-sm hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-md"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-xl transition-colors ${
                          isSelected
                            ? "bg-primary text-white"
                            : "bg-primary-light text-primary group-hover:bg-primary group-hover:text-white"
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <Badge variant={isSelected ? "primary" : "neutral"}>
                        {totalMembers} thành viên
                      </Badge>
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-ink">{dept.name}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {dept.shortDesc}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs font-semibold text-primary">
                    <span>
                      {isSelected ? "Đang mở chi tiết" : "Xem mô tả & thành viên"}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        isSelected ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </Card>
              </button>
            );
          })}
        </div>

        {/* Khung chi tiết ban được mở khi người dùng chọn */}
        {selectedDepartment && (
          <Card className="mt-6 border-primary-border bg-surface p-6 shadow-md md:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-5">
              <div className="max-w-3xl">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="primary">Cơ cấu ban</Badge>
                  <Badge variant="accent">
                    {selectedDepartment.members.length + 2} nhân sự đang hoạt động
                  </Badge>
                </div>
                <h3 className="mt-3 text-2xl font-bold tracking-tight text-ink">
                  {selectedDepartment.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                  {selectedDepartment.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedId(null)}
                aria-label="Đóng chi tiết ban"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted transition-colors hover:bg-surface-muted hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Hoạt động chính */}
            <div className="mt-5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted">
                Nhiệm vụ & hoạt động chính
              </h4>
              <ul className="mt-2.5 grid gap-2 sm:grid-cols-3">
                {selectedDepartment.highlights.map((item) => (
                  <li
                    key={item}
                    className="rounded-xl border border-border bg-surface-muted px-3.5 py-2.5 text-xs leading-relaxed text-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Trưởng ban & Phó ban */}
            <div className="mt-6">
              <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
                <Crown className="h-4 w-4 text-primary" aria-hidden="true" />
                Ban điều hành
              </h4>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                <div className="flex items-center gap-3.5 rounded-xl border border-primary-border bg-primary-light/60 p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                    {getInitials(selectedDepartment.head.name)}
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-ink">
                        {selectedDepartment.head.name}
                      </span>
                      <Badge variant="primary">Trưởng ban</Badge>
                    </div>
                    <p className="mt-0.5 text-xs text-muted">
                      {selectedDepartment.head.cohort}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 rounded-xl border border-border bg-surface-muted p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-white">
                    {getInitials(selectedDepartment.deputy.name)}
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-ink">
                        {selectedDepartment.deputy.name}
                      </span>
                      <Badge variant="accent">Phó ban</Badge>
                    </div>
                    <p className="mt-0.5 text-xs text-muted">
                      {selectedDepartment.deputy.cohort}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Các thành viên đang tham gia trong ban */}
            <div className="mt-6">
              <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
                <Users className="h-4 w-4 text-primary" aria-hidden="true" />
                Thành viên đang tham gia ({selectedDepartment.members.length})
              </h4>
              <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {selectedDepartment.members.map((member) => (
                  <div
                    key={member.name}
                    className="flex items-center gap-3 rounded-xl border border-border bg-surface p-3"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-light text-xs font-bold text-primary">
                      {getInitials(member.name)}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-ink">
                        {member.name}
                      </p>
                      <p className="truncate text-xs text-muted">
                        {member.role} • {member.cohort}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
              <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                <UserCheck className="h-4 w-4 text-primary" aria-hidden="true" />
                Quan tâm đến {selectedDepartment.name}? Đăng ký ứng tuyển ngay cùng NDEC.
              </span>
              <Button href="/ung-tuyen" size="sm">
                Ứng tuyển vào {selectedDepartment.name}
              </Button>
            </div>
          </Card>
        )}
      </div>
    </section>
  );
}
