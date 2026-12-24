"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  Award,
  CalendarCheck2,
  CheckCircle2,
  CreditCard,
  Eye,
  EyeOff,
  GraduationCap,
  IdCard,
  Loader2,
  Lock,
  LogIn,
  LogOut,
  QrCode,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { Button, Card, Section } from "@/components/shared";
import { detectCohortFromMssv } from "@/app/ung-tuyen/_components/recruitmentData";
import {
  ACTIVE_ATTENDANCE_EVENTS,
  TEST_ACCOUNTS_PREVIEW,
  buildMemberQrPayload,
  type AttendanceRecord,
  type MemberProfile,
} from "./memberData";
import { MemberQrSvg } from "./MemberQrSvg";

const STORAGE_KEY_PREFIX = "ndec_extra_attendance_";

export function DangNhapPortal() {
  const [member, setMember] = useState<MemberProfile | null>(null);
  const [checkingSession, setCheckingSession] = useState(true);

  // Form đăng nhập
  const [mssv, setMssv] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  // Điểm danh sự kiện
  const [eventCode, setEventCode] = useState("NDEC2026");
  const [extraAttendance, setExtraAttendance] = useState<AttendanceRecord[]>(
    []
  );
  const [checkInLoading, setCheckInLoading] = useState(false);
  const [checkInSuccess, setCheckInSuccess] = useState<string | null>(null);
  const [checkInError, setCheckInError] = useState<string | null>(null);

  const detectedCohortOnLogin = detectCohortFromMssv(mssv);

  // Kiểm tra phiên đăng nhập thật từ HttpOnly Cookie khi mở / tải lại trang
  useEffect(() => {
    let active = true;
    async function loadSession() {
      try {
        const res = await fetch("/api/auth/me", { cache: "no-store" });
        const data = (await res.json()) as {
          authenticated?: boolean;
          member?: MemberProfile | null;
        };
        if (active && data.authenticated && data.member) {
          setMember(data.member);
        }
      } catch {
        // Bỏ qua lỗi mạng khi kiểm tra session lần đầu
      } finally {
        if (active) setCheckingSession(false);
      }
    }
    loadSession();
    return () => {
      active = false;
    };
  }, []);

  // Tải lịch sử điểm danh bổ sung của thành viên trên trình duyệt hiện tại
  useEffect(() => {
    if (!member) {
      setExtraAttendance([]);
      return;
    }
    try {
      const saved = window.localStorage.getItem(
        `${STORAGE_KEY_PREFIX}${member.mssv}`
      );
      if (saved) {
        setExtraAttendance(JSON.parse(saved) as AttendanceRecord[]);
      } else {
        setExtraAttendance([]);
      }
    } catch {
      setExtraAttendance([]);
    }
  }, [member]);

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoginError(null);

    const cleanMssv = mssv.trim().replace(/\s+/g, "");
    if (!/^\d{10}$/.test(cleanMssv)) {
      setLoginError("MSSV phải gồm đúng 10 chữ số (VD: 2500012345).");
      return;
    }
    if (!password.trim()) {
      setLoginError("Vui lòng nhập mật khẩu (mặc định: ndec@ngaythangnamsinh).");
      return;
    }

    setIsLoggingIn(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mssv: cleanMssv, password: password.trim() }),
      });

      const data = (await res.json()) as {
        success?: boolean;
        message?: string;
        member?: MemberProfile;
      };

      if (!res.ok || !data.success || !data.member) {
        setLoginError(
          data.message || "Đăng nhập không thành công. Vui lòng kiểm tra lại."
        );
        return;
      }

      setMember(data.member);
      setPassword("");
      setCheckInSuccess(null);
      setCheckInError(null);
    } catch {
      setLoginError("Không thể kết nối máy chủ xác thực. Vui lòng thử lại.");
    } finally {
      setIsLoggingIn(false);
    }
  }

  async function handleLogout() {
    setIsLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } finally {
      setMember(null);
      setMssv("");
      setPassword("");
      setCheckInSuccess(null);
      setCheckInError(null);
      setIsLoggingOut(false);
    }
  }

  async function handleCheckIn(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!member) return;
    setCheckInError(null);
    setCheckInSuccess(null);

    const trimmedCode = eventCode.trim().toUpperCase();
    const combined = [...extraAttendance, ...member.attendanceHistory];
    if (combined.some((item) => item.eventCode === trimmedCode)) {
      setCheckInError(`Bạn đã điểm danh phiên mã "${trimmedCode}" trước đó rồi.`);
      return;
    }

    setCheckInLoading(true);
    try {
      const res = await fetch("/api/attendance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventCode: trimmedCode,
          method: "Mã phiên sự kiện",
        }),
      });
      const data = (await res.json()) as {
        success?: boolean;
        message?: string;
        record?: AttendanceRecord;
      };

      if (!res.ok || !data.success || !data.record) {
        setCheckInError(
          data.message || "Điểm danh chưa thành công. Vui lòng kiểm tra lại mã."
        );
        return;
      }

      const updated = [data.record, ...extraAttendance];
      setExtraAttendance(updated);
      try {
        window.localStorage.setItem(
          `${STORAGE_KEY_PREFIX}${member.mssv}`,
          JSON.stringify(updated)
        );
      } catch {
        // Bỏ qua nếu trình duyệt chặn localStorage
      }
      setCheckInSuccess(
        data.message || "Điểm danh thành công và đã cập nhật vào lịch sử!"
      );
    } catch {
      setCheckInError("Lỗi kết nối khi gửi điểm danh. Vui lòng thử lại.");
    } finally {
      setCheckInLoading(false);
    }
  }

  function fillTestAccount(testMssv: string, testPassword: string) {
    setMssv(testMssv);
    setPassword(testPassword);
    setLoginError(null);
  }

  if (checkingSession) {
    return (
      <Section className="py-20">
        <div className="mx-auto flex max-w-md flex-col items-center justify-center gap-3 text-center text-muted">
          <Loader2 className="h-7 w-7 animate-spin text-[#11A0BF]" />
          <p className="text-sm font-medium">
            Đang kiểm tra phiên đăng nhập Cổng Thành viên NDEC...
          </p>
        </div>
      </Section>
    );
  }

  // =========================================================================
  // TRẠNG THÁI 1: ĐÃ ĐĂNG NHẬP -> CỔNG THÀNH VIÊN SỐ V1 + THẺ QR + ĐIỂM DANH
  // =========================================================================
  if (member) {
    const memberCohort = detectCohortFromMssv(member.mssv);
    const allAttendance = [...extraAttendance, ...member.attendanceHistory];
    const totalPoints = allAttendance.reduce((sum, item) => sum + item.points, 0);
    const qrPayload = buildMemberQrPayload(member);

    return (
      <Section className="bg-gradient-to-b from-[#022156]/10 via-[#11A0BF]/5 to-surface-muted py-10 md:py-14">
        <div className="space-y-8">
          {/* Màn hình chào mừng thành viên */}
          <div className="flex flex-col gap-4 rounded-2xl border border-[#11A0BF]/35 bg-surface p-6 shadow-xs sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#11A0BF]/40 bg-[#11A0BF]/10 px-3 py-1 text-xs font-semibold text-[#11A0BF]">
                <Sparkles className="h-3.5 w-3.5" />
                Cổng Thành Viên Nội Bộ NDEC v1
              </span>
              <h1 className="mt-2.5 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                Xin chào, {member.fullName}!
              </h1>
              <p className="mt-1 text-sm text-muted">
                MSSV{" "}
                <span className="font-semibold text-ink">{member.mssv}</span> •{" "}
                {member.classCode}
                {memberCohort
                  ? ` (${memberCohort.cohortLabel} – ${memberCohort.studyYearLabel})`
                  : ""}{" "}
                •{" "}
                <span className="font-semibold text-[#11A0BF]">
                  {member.department}
                </span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="rounded-xl border border-border bg-surface-muted px-4 py-2 text-center">
                <p className="text-[11px] font-medium text-muted">Sự kiện</p>
                <p className="text-lg font-bold text-ink">
                  {allAttendance.length}
                </p>
              </div>
              <div className="rounded-xl border border-[#11A0BF]/35 bg-[#11A0BF]/10 px-4 py-2 text-center">
                <p className="text-[11px] font-semibold text-[#11A0BF]">
                  Điểm tích cực
                </p>
                <p className="text-lg font-bold text-[#11A0BF]">
                  {totalPoints} đ
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="border-red-300 text-red-600 hover:!border-red-500 hover:!bg-red-50 hover:!text-red-700"
              >
                {isLoggingOut ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <LogOut className="h-4 w-4" />
                )}
                <span>Đăng xuất</span>
              </Button>
            </div>
          </div>

          {/* Hàng chính: Thẻ Thành Viên Số QR (#022156 + #11A0BF) & Điểm danh sự kiện */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* THẺ THÀNH VIÊN SỐ NDEC TÍCH HỢP MÃ QR */}
            <div className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-3xl border-2 border-[#11A0BF] bg-[#022156] p-6 text-white shadow-xl sm:p-7">
                {/* Vầng sáng trang trí màu nhấn #11A0BF */}
                <div
                  className="pointer-events-none absolute -top-20 -right-20 h-60 w-60 rounded-full bg-[#11A0BF]/25 blur-3xl"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-[#11A0BF]/15 blur-3xl"
                  aria-hidden="true"
                />

                {/* Thanh tiêu đề thẻ */}
                <div className="relative flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#11A0BF]/60 bg-white/10 p-1.5 backdrop-blur-xs">
                      <img
                        src="/images/shared/logo-ndec.png"
                        alt="Logo Câu lạc bộ Kinh tế số NDEC"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-widest text-[#11A0BF]">
                        Thẻ Thành Viên Số • NTTU
                      </p>
                      <h2 className="text-base font-bold text-white sm:text-lg">
                        CLB Kinh Tế Số (NDEC)
                      </h2>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#11A0BF] bg-[#11A0BF]/20 px-3 py-1 text-xs font-bold text-[#7CE6FF]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {member.department}
                  </span>
                </div>

                {/* Nội dung thẻ + Mã QR */}
                <div className="relative mt-5 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
                  <div className="min-w-0 flex-1 space-y-3">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-slate-300">
                        Họ và tên thành viên
                      </p>
                      <p className="mt-0.5 text-xl font-bold tracking-tight text-white sm:text-2xl">
                        {member.fullName}
                      </p>
                      <p className="text-xs font-medium text-[#7CE6FF]">
                        {member.role}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-1">
                      <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-2">
                        <p className="text-[10px] uppercase tracking-wider text-slate-300">
                          Định danh MSSV
                        </p>
                        <p className="mt-0.5 font-mono text-sm font-bold tracking-wide text-white">
                          {member.mssv}
                        </p>
                      </div>
                      <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-2">
                        <p className="text-[10px] uppercase tracking-wider text-slate-300">
                          Lớp / Khóa
                        </p>
                        <p className="mt-0.5 text-sm font-bold text-white">
                          {member.classCode}
                          {memberCohort ? ` • ${memberCohort.cohortLabel}` : ""}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs text-slate-300">
                      <span>{member.faculty}</span>
                      <span>•</span>
                      <span>{member.joinedTerm}</span>
                    </div>
                  </div>

                  {/* Khu vực Mã QR định danh */}
                  <div className="flex shrink-0 flex-col items-center self-center rounded-2xl border border-[#11A0BF]/70 bg-white/10 p-3 backdrop-blur-xs sm:self-auto">
                    <MemberQrSvg value={qrPayload} size={136} />
                    <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold tracking-wider text-[#7CE6FF]">
                      <QrCode className="h-3.5 w-3.5" />
                      {member.cardSerial}
                    </span>
                    <span className="text-[10px] text-slate-300">
                      Quét QR để điểm danh sự kiện
                    </span>
                  </div>
                </div>

                {/* Chân thẻ */}
                <div className="relative mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-3 text-[11px] text-slate-300">
                  <span className="inline-flex items-center gap-1.5">
                    <CreditCard className="h-3.5 w-3.5 text-[#11A0BF]" />
                    Mã định danh QR: <code className="text-white">{qrPayload}</code>
                  </span>
                  <span className="font-semibold text-[#7CE6FF]">
                    Hiệu lực: Đang hoạt động
                  </span>
                </div>
              </div>
            </div>

            {/* KHUNG ĐIỂM DANH SỰ KIỆN NHANH */}
            <div className="lg:col-span-5">
              <Card className="flex h-full flex-col justify-between border-[#11A0BF]/35 p-6">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#11A0BF]/15 text-[#11A0BF]">
                      <CalendarCheck2 className="h-5 w-5" />
                    </span>
                    <div>
                      <h2 className="text-lg font-bold text-ink">
                        Điểm danh sự kiện CLB
                      </h2>
                      <p className="text-xs text-muted">
                        Dùng mã phiên tại sự kiện hoặc đưa mã QR Thẻ số cho Ban
                        Sự kiện quét
                      </p>
                    </div>
                  </div>

                  <form onSubmit={handleCheckIn} className="mt-5 space-y-4">
                    <div>
                      <label
                        htmlFor="checkin-event-select"
                        className="mb-1.5 block text-xs font-semibold text-ink"
                      >
                        Sự kiện đang mở điểm danh
                      </label>
                      <select
                        id="checkin-event-select"
                        value={eventCode}
                        onChange={(e) => {
                          setEventCode(e.target.value);
                          setCheckInError(null);
                          setCheckInSuccess(null);
                        }}
                        className="w-full rounded-xl border border-border bg-surface-muted px-3.5 py-2.5 text-sm text-ink outline-none focus:border-[#11A0BF] focus:bg-surface"
                      >
                        {ACTIVE_ATTENDANCE_EVENTS.map((ev) => (
                          <option key={ev.code} value={ev.code}>
                            [{ev.code}] {ev.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="checkin-code"
                        className="mb-1.5 block text-xs font-semibold text-ink"
                      >
                        Mã xác nhận phiên điểm danh
                      </label>
                      <input
                        id="checkin-code"
                        type="text"
                        value={eventCode}
                        onChange={(e) => {
                          setEventCode(e.target.value.toUpperCase());
                          setCheckInError(null);
                          setCheckInSuccess(null);
                        }}
                        placeholder="Nhập mã sự kiện (VD: NDEC2026)"
                        className="w-full rounded-xl border border-border bg-surface-muted px-3.5 py-2.5 font-mono text-sm font-semibold uppercase text-ink outline-none focus:border-[#11A0BF] focus:bg-surface"
                      />
                    </div>

                    {checkInError && (
                      <p className="rounded-xl border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                        {checkInError}
                      </p>
                    )}

                    {checkInSuccess && (
                      <p className="flex items-start gap-2 rounded-xl border border-[#11A0BF]/40 bg-[#11A0BF]/10 px-3.5 py-2.5 text-xs font-semibold text-[#11A0BF]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{checkInSuccess}</span>
                      </p>
                    )}

                    <Button
                      type="submit"
                      disabled={checkInLoading}
                      className="w-full !bg-[#11A0BF] hover:!bg-[#0d8ba6] !text-white"
                    >
                      {checkInLoading ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Đang ghi nhận...</span>
                        </>
                      ) : (
                        <>
                          <UserCheck className="h-4 w-4" />
                          <span>Xác nhận điểm danh ngay</span>
                        </>
                      )}
                    </Button>
                  </form>
                </div>

                <p className="mt-4 rounded-xl border border-border bg-surface-muted px-3.5 py-2.5 text-[11px] leading-relaxed text-muted">
                  Dữ liệu điểm danh theo MSSV được chuẩn hóa sẵn để đồng bộ trực
                  tiếp về Form/Sheet tổng hợp điểm danh của CLB NDEC.
                </p>
              </Card>
            </div>
          </div>

          {/* BẢNG LỊCH SỬ THAM GIA SỰ KIỆN */}
          <Card className="overflow-hidden border-[#11A0BF]/30 p-0">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-6 py-4">
              <div className="flex items-center gap-2.5">
                <Award className="h-5 w-5 text-[#11A0BF]" />
                <div>
                  <h2 className="text-lg font-bold text-ink">
                    Lịch sử tham gia &amp; điểm danh sự kiện
                  </h2>
                  <p className="text-xs text-muted">
                    Ghi nhận tự động theo MSSV {member.mssv} • Tổng{" "}
                    {allAttendance.length} hoạt động ({totalPoints} điểm tích
                    cực)
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-[#11A0BF]/40 bg-[#11A0BF]/10 px-3 py-1 text-xs font-semibold text-[#11A0BF]">
                {member.joinedTerm}
              </span>
            </div>

            {/* Bảng trên máy tính */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-border bg-surface-muted text-xs font-semibold uppercase tracking-wider text-muted">
                  <tr>
                    <th className="px-6 py-3.5">Sự kiện / Hoạt động CLB</th>
                    <th className="px-4 py-3.5">Mã phiên</th>
                    <th className="px-4 py-3.5">Thời gian check-in</th>
                    <th className="px-4 py-3.5">Hình thức</th>
                    <th className="px-4 py-3.5 text-center">Trạng thái</th>
                    <th className="px-6 py-3.5 text-right">Điểm CLB</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {allAttendance.map((item) => (
                    <tr
                      key={item.id}
                      className="transition-colors hover:bg-surface-muted/60"
                    >
                      <td className="px-6 py-4 font-semibold text-ink">
                        {item.eventTitle}
                      </td>
                      <td className="px-4 py-4 font-mono text-xs font-semibold text-muted">
                        {item.eventCode}
                      </td>
                      <td className="px-4 py-4 text-xs text-muted">
                        {item.checkedInAt}
                      </td>
                      <td className="px-4 py-4 text-xs text-ink">
                        {item.method}
                      </td>
                      <td className="px-4 py-4 text-center">
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#11A0BF]/40 bg-[#11A0BF]/10 px-2.5 py-0.5 text-xs font-semibold text-[#11A0BF]">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {item.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right font-bold text-[#11A0BF]">
                        +{item.points} đ
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Danh sách thẻ gọn trên điện thoại */}
            <div className="divide-y divide-border md:hidden">
              {allAttendance.map((item) => (
                <div key={item.id} className="space-y-2 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-bold text-ink">
                      {item.eventTitle}
                    </p>
                    <span className="shrink-0 font-bold text-xs text-[#11A0BF]">
                      +{item.points} đ
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                    <span className="font-mono font-semibold">
                      {item.eventCode}
                    </span>
                    <span>•</span>
                    <span>{item.checkedInAt}</span>
                    <span>•</span>
                    <span>{item.method}</span>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#11A0BF]/40 bg-[#11A0BF]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#11A0BF]">
                    <CheckCircle2 className="h-3 w-3" />
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </Section>
    );
  }

  // =========================================================================
  // TRẠNG THÁI 2: FORM ĐĂNG NHẬP BẰNG MSSV & MẬT KHẨU MẶC ĐỊNH
  // =========================================================================
  return (
    <Section className="bg-gradient-to-b from-[#022156]/10 via-[#11A0BF]/5 to-surface-muted py-12 md:py-16">
      <div className="mx-auto max-w-lg">
        <Card className="border-[#11A0BF]/35 p-6 shadow-md sm:p-8">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#11A0BF]/40 bg-[#11A0BF]/10 px-3.5 py-1 text-xs font-semibold text-[#11A0BF]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Cổng Thành Viên Nội Bộ CLB NDEC
            </span>
            <h1 className="mt-4 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Đăng nhập bằng MSSV
            </h1>
            <p className="mt-2 text-sm text-muted">
              Mở Thẻ Thành Viên Số tích hợp mã QR và điểm danh các sự kiện của
              CLB Kinh tế Số – ĐH Nguyễn Tất Thành.
            </p>
          </div>

          <form onSubmit={handleLogin} noValidate className="mt-6 space-y-4">
            {loginError && (
              <div
                role="alert"
                className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-xs font-medium text-red-700"
              >
                {loginError}
              </div>
            )}

            {/* MSSV */}
            <div>
              <label
                htmlFor="login-mssv"
                className="block text-sm font-semibold text-ink"
              >
                Mã số sinh viên (MSSV – 10 số)
              </label>
              <div className="relative mt-1.5">
                <IdCard className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted" />
                <input
                  id="login-mssv"
                  type="text"
                  inputMode="numeric"
                  maxLength={10}
                  value={mssv}
                  onChange={(e) => {
                    setMssv(e.target.value.replace(/\D/g, "").slice(0, 10));
                    setLoginError(null);
                  }}
                  placeholder="VD: 2500012345"
                  className="w-full rounded-xl border border-border bg-surface-muted py-2.5 pr-4 pl-10 text-sm text-ink outline-none transition-colors focus:border-[#11A0BF] focus:bg-surface"
                />
              </div>
              {detectedCohortOnLogin && (
                <div className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-[#11A0BF]/40 bg-[#11A0BF]/10 px-2.5 py-1 text-xs font-semibold text-[#11A0BF]">
                  <GraduationCap className="h-3.5 w-3.5 shrink-0" />
                  <span>
                    Nhận diện: Khóa {detectedCohortOnLogin.cohortLabel} (
                    {detectedCohortOnLogin.entryYear}) •{" "}
                    {detectedCohortOnLogin.studyYearLabel}
                  </span>
                </div>
              )}
            </div>

            {/* Mật khẩu mặc định */}
            <div>
              <label
                htmlFor="login-password"
                className="block text-sm font-semibold text-ink"
              >
                Mật khẩu mặc định
              </label>
              <div className="relative mt-1.5">
                <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted" />
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setLoginError(null);
                  }}
                  placeholder="ndec@ngaythangnamsinh (VD: ndec@15082007)"
                  className="w-full rounded-xl border border-border bg-surface-muted py-2.5 pr-11 pl-10 text-sm text-ink outline-none transition-colors focus:border-[#11A0BF] focus:bg-surface"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                  className="absolute top-1/2 right-3 -translate-y-1/2 rounded-lg p-1 text-muted hover:text-ink"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              <p className="mt-1.5 text-xs text-muted">
                Quy ước mật khẩu mặc định cho thành viên CLB:{" "}
                <code className="rounded bg-surface-muted px-1.5 py-0.5 font-semibold text-[#11A0BF]">
                  ndec@ngaythangnamsinh
                </code>
              </p>
            </div>

            <Button
              type="submit"
              size="lg"
              disabled={isLoggingIn}
              className="w-full !bg-[#022156] hover:!bg-[#03317a] !text-white"
            >
              {isLoggingIn ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Đang xác thực...</span>
                </>
              ) : (
                <>
                  <LogIn className="h-4 w-4" />
                  <span>Đăng nhập Cổng Thành viên</span>
                </>
              )}
            </Button>
          </form>

          {/* Tài khoản test nhanh cho Ban Điều hành / Kiểm thử */}
          <div className="mt-6 rounded-2xl border border-[#11A0BF]/35 bg-[#11A0BF]/5 p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#11A0BF]">
              Tài khoản test nhanh (Bấm để điền sẵn)
            </p>
            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {TEST_ACCOUNTS_PREVIEW.map((acc) => (
                <button
                  key={acc.mssv}
                  type="button"
                  onClick={() => fillTestAccount(acc.mssv, acc.password)}
                  className="rounded-xl border border-border bg-surface p-2.5 text-left transition-all hover:border-[#11A0BF] hover:shadow-xs"
                >
                  <p className="truncate text-xs font-bold text-ink">
                    {acc.fullName}
                  </p>
                  <p className="text-[11px] font-medium text-[#11A0BF]">
                    {acc.department} • {acc.classCode}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-muted">
                    {acc.mssv} / {acc.password}
                  </p>
                </button>
              ))}
            </div>
          </div>

          <p className="mt-5 text-center text-xs text-muted">
            Chưa là thành viên CLB NDEC?{" "}
            <Link
              href="/ung-tuyen"
              className="font-semibold text-[#11A0BF] underline hover:opacity-80"
            >
              Đăng ký ứng tuyển ngay tại đây
            </Link>
          </p>
        </Card>
      </div>
    </Section>
  );
}
