"use client";

import { useState } from "react";
import {
  BookOpenCheck,
  CalendarCheck,
  ChevronDown,
  Crown,
  Megaphone,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import { Badge, Button, Card } from "@/components/shared";
import { CLUB_DEPARTMENTS, type ClubDepartment } from "./homeData";
import { ScrollReveal } from "./ScrollReveal";
import { SectionHeaderBox } from "./SectionHeaderBox";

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

function formatMemberMeta(member: {
  studentId?: string;
  gender?: string;
}): string {
  return [
    member.studentId ? `MSSV: ${member.studentId}` : null,
    member.gender ?? null,
  ]
    .filter(Boolean)
    .join(" • ");
}

export function StatsStrip() {
  const [selectedId, setSelectedId] = useState<ClubDepartment["id"] | null>(null);

  const selectedDepartment =
    CLUB_DEPARTMENTS.find((dept) => dept.id === selectedId) ?? null;

  const leadershipMembers = selectedDepartment
    ? [
        { ...selectedDepartment.head, badgeLabel: "Trưởng ban", isPrimary: true },
        ...(selectedDepartment.deputy
          ? [
              {
                ...selectedDepartment.deputy,
                badgeLabel: "Phó ban",
                isPrimary: false,
              },
            ]
          : []),
        ...selectedDepartment.members
          .filter((member) => member.role !== "Thành viên")
          .map((member) => ({
            ...member,
            badgeLabel: member.role,
            isPrimary: false,
          })),
      ]
    : [];

  const regularMembers = selectedDepartment
    ? selectedDepartment.members.filter((member) => member.role === "Thành viên")
    : [];

  const handleToggle = (id: ClubDepartment["id"]) => {
    setSelectedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="cac-ban-chuyen-mon"
      className="border-y border-primary-border/60 bg-gradient-to-b from-primary-light/70 to-surface py-10 md:py-12"
    >
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20">
        {/* 3 Ban Chuyên Môn Tại NDEC */}
        <ScrollReveal>
          <SectionHeaderBox
            icon={<Users className="h-5 w-5" aria-hidden="true" />}
            title="3 Ban Chuyên Môn Tại NDEC"
            subtitle="Chọn từng ban để xem mô tả chi tiết, Trưởng ban, Phó ban và các thành viên đang tham gia."
          />
        </ScrollReveal>

        {/* 3 mục: Ban Truyền thông, Ban Sự kiện, Ban Học thuật */}
        <div className="grid gap-5 md:grid-cols-3">
          {CLUB_DEPARTMENTS.map((dept, index) => {
            const Icon = DEPARTMENT_ICONS[dept.id];
            const isSelected = selectedId === dept.id;
            const totalMembers =
              dept.members.length + 1 + (dept.deputy ? 1 : 0);

            return (
              <ScrollReveal key={dept.id} delay={index * 120} className="h-full">
                <button
                  type="button"
                  onClick={() => handleToggle(dept.id)}
                  aria-expanded={isSelected}
                  className="group h-full w-full text-left focus:outline-none"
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
              </ScrollReveal>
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
                    {selectedDepartment.members.length +
                      1 +
                      (selectedDepartment.deputy ? 1 : 0)}{" "}
                    nhân sự đang hoạt động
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
                Nhiệm vụ &amp; hoạt động chính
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

            {/* Ban điều hành (Trưởng ban, Phó ban, Phó Chủ nhiệm) */}
            <div className="mt-6">
              <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
                <Crown className="h-4 w-4 text-primary" aria-hidden="true" />
                Ban điều hành ({leadershipMembers.length})
              </h4>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                {leadershipMembers.map((leader) => {
                  const meta = formatMemberMeta(leader);
                  return (
                    <div
                      key={`${selectedDepartment.id}-leader-${leader.studentId ?? leader.name}`}
                      className={
                        leader.isPrimary
                          ? "flex items-center gap-3.5 rounded-xl border border-primary-border bg-primary-light/60 p-4"
                          : "flex items-center gap-3.5 rounded-xl border border-border bg-surface-muted p-4"
                      }
                    >
                      <div
                        className={
                          leader.isPrimary
                            ? "flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border border-primary-border bg-primary text-sm font-bold text-white"
                            : "flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-accent text-sm font-bold text-white"
                        }
                      >
                        {leader.avatar ? (
                          <img
                            src={leader.avatar}
                            alt={`Chân dung ${leader.name}`}
                            className="h-full w-full object-cover object-top"
                          />
                        ) : (
                          getInitials(leader.name)
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-bold text-ink">
                            {leader.name}
                          </span>
                          <Badge variant={leader.isPrimary ? "primary" : "accent"}>
                            {leader.badgeLabel}
                          </Badge>
                        </div>
                        <p className="mt-0.5 text-xs text-muted">
                          {leader.cohort}
                        </p>
                        {meta && (
                          <p className="mt-0.5 text-[11px] text-muted/80">
                            {meta}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Các thành viên đang tham gia trong ban */}
            <div className="mt-6">
              <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
                <Users className="h-4 w-4 text-primary" aria-hidden="true" />
                Thành viên đang tham gia ({regularMembers.length})
              </h4>
              <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {regularMembers.map((member) => {
                  const meta = formatMemberMeta(member);
                  return (
                    <div
                      key={`${selectedDepartment.id}-${member.studentId ?? member.name}`}
                      className="flex items-center gap-3 rounded-xl border border-border bg-surface p-3"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-light text-xs font-bold text-primary">
                        {getInitials(member.name)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-ink">
                          {member.name}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-muted">
                          {member.cohort}
                        </p>
                        {meta && (
                          <p className="mt-0.5 truncate text-[11px] text-muted/80">
                            {meta}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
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
