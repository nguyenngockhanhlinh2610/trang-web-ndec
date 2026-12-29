"use client";

import { useState } from "react";
import { ChevronDown, Crown, ShieldCheck, Users, X } from "lucide-react";
import { Badge, Card, Section } from "@/components/shared";
import { CLUB_LEADERSHIP_OVERVIEW } from "@/app/(home)/_components/homeData";
import { ScrollReveal } from "@/app/(home)/_components/ScrollReveal";
import { SectionHeaderBox } from "@/app/(home)/_components/SectionHeaderBox";
import { Scene as CharacterWaveScene } from "@/app/(home)/_components/threeui/Scene";

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ""}${parts[parts.length - 1][0] ?? ""}`.toUpperCase();
}

export function LeadershipSection() {
  const [leadershipOpen, setLeadershipOpen] = useState(false);
  const [expandedAdvisor, setExpandedAdvisor] = useState<string | null>(null);

  return (
    <Section
      id="ban-co-van-dieu-hanh"
      className="border-t border-primary-border/60 bg-gradient-to-b from-primary-light/70 to-surface"
    >
      <ScrollReveal>
        <SectionHeaderBox
          icon={<ShieldCheck className="h-5 w-5" aria-hidden="true" />}
          title="Ban Cố vấn & Điều hành NDEC"
          subtitle="Chọn để xem thông tin Ban Cố vấn, Chủ Nhiệm NDEC và định hướng hoạt động của Câu lạc bộ."
        />
      </ScrollReveal>

      <ScrollReveal delay={120}>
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
      </ScrollReveal>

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
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border border-primary-border bg-primary text-sm font-bold text-white">
                    {member.avatar ? (
                      <img
                        src={member.avatar}
                        alt={`Chân dung ${member.name}`}
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      getInitials(member.name)
                    )}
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
            <h4 className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
              <ShieldCheck className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>
                Ban Cố vấn ({CLUB_LEADERSHIP_OVERVIEW.advisors.length}) — Nhiệm
                kỳ 1, năm học 2025 - 2026
              </span>
            </h4>
            <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {CLUB_LEADERSHIP_OVERVIEW.advisors.map((member) => {
                const isExpanded = expandedAdvisor === member.name;
                const hasLongBio = Boolean(member.bio && member.bio.length > 160);

                return (
                  <div
                    key={member.name}
                    className="flex flex-col rounded-xl border border-border bg-surface-muted p-4"
                  >
                    <div className="flex items-start gap-3.5">
                      {member.avatar ? (
                        <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border border-primary-border bg-surface">
                          <img
                            src={member.avatar}
                            alt={`Chân dung ${member.name}`}
                            className="h-full w-full object-cover object-top"
                          />
                        </div>
                      ) : (
                        <div
                          aria-label={`Chưa có hình ảnh của ${member.name}`}
                          className="h-14 w-14 shrink-0 rounded-full border border-dashed border-border bg-surface"
                        />
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-ink">
                          {member.name}
                        </p>
                        <p className="mt-0.5 text-xs font-medium text-primary">
                          {member.role}
                        </p>
                        <p className="mt-0.5 text-xs text-muted">
                          {member.cohort}
                        </p>
                        {member.email && (
                          <p className="mt-0.5 truncate text-[11px] text-accent">
                            {member.email}
                          </p>
                        )}
                      </div>
                    </div>

                    {member.bio && (
                      <div className="mt-3 border-t border-border/70 pt-3">
                        <p
                          className={`whitespace-pre-line text-xs leading-relaxed text-muted ${
                            hasLongBio && !isExpanded ? "line-clamp-4" : ""
                          }`}
                        >
                          {member.bio}
                        </p>
                        {hasLongBio && (
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedAdvisor((prev) =>
                                prev === member.name ? null : member.name
                              )
                            }
                            className="mt-1.5 cursor-pointer text-xs font-semibold text-primary transition-colors hover:text-primary-hover"
                          >
                            {isExpanded ? "Thu gọn" : "Xem thêm →"}
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Dải phim 3D Character Wave giới thiệu Ban Cố vấn & Điều hành */}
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
            <CharacterWaveScene />
          </div>
        </Card>
      )}
    </Section>
  );
}
