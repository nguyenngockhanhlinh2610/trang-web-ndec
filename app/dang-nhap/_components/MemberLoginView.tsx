"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  AlertCircle,
  Award,
  CalendarCheck,
  CheckCircle2,
  CreditCard,
  Eye,
  EyeOff,
  IdCard,
  Lock,
  LogIn,
  LogOut,
  QrCode,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { Badge, Button, Card, Section } from "@/components/shared";
import type { PublicMemberProfile } from "@/app/api/member-auth/membersData";
import { generateQrMatrix } from "./qrCode";

interface CheckInEventOption {
  id: string;
  title: string;
  label: string;
  code: string;
  points: number;
}

interface AttendanceRecord {
  id: string;
  title: string;
  code: string;
  checkedInAt: string;
  method: string;
  status: string;
  points: number;
}

const CHECKIN_EVENTS: CheckInEventOption[] = [
  {
    id: "ndec-ai-2026",
    title: "Sinh hoạt chuyên đề: Ứng dụng AI & Kinh tế số",
    label: "[NDEC2026] Sinh hoạt chuyên đề: Ứng dụng AI & Kinh tế số",
    code: "NDEC2026",
    points: 10,
  },
  {
    id: "onchain-campus-2",
    title: "Onchain Campus #2: Cơ hội trong ngành Kinh tế số",
    label: "[ONCHAIN2] Onchain Campus #2: Cơ hội trong ngành Kinh tế số",
    code: "ONCHAIN2",
    points: 15,
  },
  {
    id: "ndec-meeting-12",
    title: "Sinh hoạt định kỳ các Ban chuyên môn",
    label: "[NDEC12] Sinh hoạt định kỳ các Ban chuyên môn",
    code: "NDEC12",
    points: 10,
  },
];

function getCohortCode(className: string): string {
  const match = className.match(/^(\d{2})/);
  return match ? `K${match[1]}` : "K25";
}

function formatNowCheckIn(): string {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, "0");
  const min = String(now.getMinutes()).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const yyyy = now.getFullYear();
  return `${hh}:${min} • ${dd}/${mm}/${yyyy}`;
}

function MemberQrSvg({ value }: { value: string }) {
  const modules = useMemo(() => generateQrMatrix(value), [value]);
  const size = modules.length;
  const quietZone = 3;
  const viewSize = size + quietZone * 2;

  return (
    <svg
      viewBox={`${-quietZone} ${-quietZone} ${viewSize} ${viewSize}`}
      shapeRendering="crispEdges"
      className="h-28 w-28 sm:h-32 sm:w-32"
      role="img"
      aria-label={`Mã QR thành viên ${value}`}
    >
      <rect
        x={-quietZone}
        y={-quietZone}
        width={viewSize}
        height={viewSize}
        fill="#ffffff"
      />
      {modules.map((row, r) =>
        row.map((filled, c) =>
          filled ? (
            <rect
              key={`${r}-${c}`}
              x={c}
              y={r}
              width={1}
              height={1}
              fill="#0f172a"
            />
          ) : null
        )
      )}
    </svg>
  );
}

export function MemberLoginView() {
  const [studentId, setStudentId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [member, setMember] = useState<PublicMemberProfile | null>(null);

  const [selectedEventId, setSelectedEventId] = useState(CHECKIN_EVENTS[0].id);
  const [sessionCode, setSessionCode] = useState(CHECKIN_EVENTS[0].code);
  const [attendanceHistory, setAttendanceHistory] = useState<AttendanceRecord[]>(
    []
  );
  const [checkInFeedback, setCheckInFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/member-auth", { cache: "no-store" })
      .then((res) => res.json())
      .then((data: { authenticated?: boolean; member?: PublicMemberProfile }) => {
        if (!active) return;
        if (data.authenticated && data.member) {
          setMember(data.member);
        }
      })
      .catch(() => {
        // Bỏ qua lỗi kiểm tra phiên ban đầu
      })
      .finally(() => {
        if (active) setCheckingSession(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!member) return;
    try {
      const saved = localStorage.getItem(`ndec_attendance_${member.studentId}`);
      if (saved) {
        const parsed = JSON.parse(saved) as unknown;
        if (Array.isArray(parsed)) {
          setAttendanceHistory(parsed as AttendanceRecord[]);
          return;
        }
      }
      setAttendanceHistory([]);
    } catch {
      setAttendanceHistory([]);
    }
  }, [member]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!studentId.trim() || !password.trim()) {
      setError("Vui lòng nhập đầy đủ MSSV và mật khẩu.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/member-auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentId: studentId.trim(),
          password: password.trim(),
        }),
      });

      const data = (await res.json()) as {
        authenticated?: boolean;
        member?: PublicMemberProfile;
        error?: string;
      };

      if (!res.ok || !data.authenticated || !data.member) {
        setError(
          data.error || "Đăng nhập không thành công. Vui lòng kiểm tra lại."
        );
        return;
      }

      setMember(data.member);
      setPassword("");
      setCheckInFeedback(null);
    } catch {
      setError("Không thể kết nối máy chủ. Vui lòng thử lại sau.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    setLoading(true);
    try {
      await fetch("/api/member-auth", { method: "DELETE" });
      setMember(null);
      setStudentId("");
      setPassword("");
      setError(null);
      setCheckInFeedback(null);
    } finally {
      setLoading(false);
    }
  };

  const handleCheckIn = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!member) return;
    setCheckInFeedback(null);

    const targetEvent = CHECKIN_EVENTS.find((ev) => ev.id === selectedEventId);
    if (!targetEvent) return;

    const normalizedInput = sessionCode.trim().toUpperCase();
    if (!normalizedInput) {
      setCheckInFeedback({
        type: "error",
        text: "Vui lòng nhập mã xác nhận phiên điểm danh.",
      });
      return;
    }

    if (normalizedInput !== targetEvent.code) {
      setCheckInFeedback({
        type: "error",
        text: `Mã phiên chưa đúng cho sự kiện này (gợi ý: ${targetEvent.code}).`,
      });
      return;
    }

    if (attendanceHistory.some((item) => item.id === targetEvent.id)) {
      setCheckInFeedback({
        type: "success",
        text: `MSSV ${member.studentId} đã điểm danh sự kiện này trước đó.`,
      });
      return;
    }

    const newRecord: AttendanceRecord = {
      id: targetEvent.id,
      title: targetEvent.title,
      code: targetEvent.code,
      checkedInAt: formatNowCheckIn(),
      method: "Mã phiên sự kiện",
      status: "Đã điểm danh",
      points: targetEvent.points,
    };

    const updated = [...attendanceHistory, newRecord];
    setAttendanceHistory(updated);
    try {
      localStorage.setItem(
        `ndec_attendance_${member.studentId}`,
        JSON.stringify(updated)
      );
    } catch {
      // Bỏ qua nếu trình duyệt chặn localStorage
    }

    setCheckInFeedback({
      type: "success",
      text: `Điểm danh thành công "${targetEvent.title}" (+${targetEvent.points} đ).`,
    });
  };

  if (checkingSession) {
    return (
      <Section className="py-16">
        <div className="mx-auto max-w-md">
          <Card className="p-8 text-center">
            <p className="text-sm text-muted">Đang kiểm tra phiên đăng nhập...</p>
          </Card>
        </div>
      </Section>
    );
  }

  if (member) {
    const primaryAffiliation = member.affiliations[0];
    const departmentList = member.affiliations
      .map((item) => item.department)
      .join(", ");
    const cohortCode = getCohortCode(member.className);
    const shortCardCode = `NDEC-${cohortCode}-${member.studentId.slice(-4)}`;
    const qrPayload = `NDEC|${member.studentId}|${cohortCode}|${shortCardCode}`;
    const totalPoints = attendanceHistory.reduce(
      (sum, item) => sum + item.points,
      0
    );

    return (
      <Section className="py-10 sm:py-12">
        <div className="space-y-6">
          {/* Thanh chào mừng thành viên */}
          <Card className="border-primary-border/80 bg-surface p-5 shadow-sm sm:p-6">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div>
                <Badge variant="primary">
                  <Sparkles className="mr-1 h-3.5 w-3.5" />
                  Cổng Thành Viên Nội Bộ NDEC v1
                </Badge>
                <h1 className="mt-2.5 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                  Xin chào, {member.name}!
                </h1>
                <p className="mt-1 text-sm text-muted">
                  MSSV <strong className="text-ink">{member.studentId}</strong>{" "}
                  • {member.className} ({cohortCode} – Sinh viên{" "}
                  {member.year.toLowerCase()}) •{" "}
                  <span className="font-semibold text-primary">
                    {departmentList}
                  </span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="rounded-xl border border-border bg-surface-muted px-4 py-2 text-center">
                  <p className="text-[11px] font-medium text-muted">Sự kiện</p>
                  <p className="text-base font-bold text-ink">
                    {attendanceHistory.length}
                  </p>
                </div>
                <div className="rounded-xl border border-primary-border bg-primary-light px-4 py-2 text-center">
                  <p className="text-[11px] font-medium text-primary">
                    Điểm tích cực
                  </p>
                  <p className="text-base font-bold text-primary">
                    {totalPoints} đ
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={loading}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-surface px-4 py-2.5 text-xs font-semibold text-red-600 transition-colors hover:bg-red-50 disabled:opacity-60"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Đăng xuất</span>
                </button>
              </div>
            </div>
          </Card>

          {/* Thẻ thành viên số & Điểm danh sự kiện */}
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Thẻ Thành Viên Số */}
            <div className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-2xl border border-primary-border bg-gradient-to-br from-slate-900 via-blue-950 to-sky-900 p-6 text-white shadow-lg sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10">
                      <IdCard className="h-5 w-5 text-sky-300" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-200">
                        Thẻ Thành Viên Số • NTTU
                      </p>
                      <p className="text-sm font-bold text-white sm:text-base">
                        CLB Kinh Tế Số (NDEC)
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-sky-100">
                    <ShieldCheck className="h-3.5 w-3.5 text-sky-300" />
                    {primaryAffiliation?.department ?? "Thành viên NDEC"}
                  </span>
                </div>

                <div className="mt-6 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-200/80">
                      Họ và tên thành viên
                    </p>
                    <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      {member.name}
                    </h2>
                    <p className="mt-1 text-sm font-semibold text-sky-300">
                      {primaryAffiliation?.role ?? "Thành viên"}
                    </p>

                    <div className="mt-5 grid grid-cols-2 gap-3">
                      <div className="rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5">
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-sky-200/80">
                          Định danh MSSV
                        </p>
                        <p className="mt-0.5 text-sm font-bold text-white">
                          {member.studentId}
                        </p>
                      </div>
                      <div className="rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5">
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-sky-200/80">
                          Lớp / Khóa
                        </p>
                        <p className="mt-0.5 text-sm font-bold text-white">
                          {member.className} • {cohortCode}
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 text-xs text-sky-100/80">
                      Khoa Quản trị Kinh doanh • Nhiệm kỳ 2026 – 2027
                    </p>
                  </div>

                  {/* Mã QR Thẻ số */}
                  <div className="flex shrink-0 flex-col items-center rounded-2xl border border-white/20 bg-white/10 p-3.5 backdrop-blur-sm">
                    <div className="overflow-hidden rounded-xl bg-white p-2 shadow-sm">
                      <MemberQrSvg value={qrPayload} />
                    </div>
                    <p className="mt-2.5 flex items-center gap-1 text-xs font-bold tracking-wide text-white">
                      <QrCode className="h-3.5 w-3.5 text-sky-300" />
                      {shortCardCode}
                    </p>
                    <p className="mt-0.5 text-[10px] text-sky-200/90">
                      Quét QR để điểm danh sự kiện
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-4 text-[11px] text-sky-100/80">
                  <span className="flex items-center gap-1.5">
                    <CreditCard className="h-3.5 w-3.5 text-sky-300" />
                    Mã định danh QR:{" "}
                    <strong className="font-mono text-white">{qrPayload}</strong>
                  </span>
                  <span>
                    Hiệu lực:{" "}
                    <strong className="text-sky-300">Đang hoạt động</strong>
                  </span>
                </div>
              </div>
            </div>

            {/* Điểm danh sự kiện CLB */}
            <div className="lg:col-span-5">
              <Card className="flex h-full flex-col justify-between p-6">
                <div>
                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
                      <CalendarCheck className="h-5 w-5" />
                    </span>
                    <div>
                      <h2 className="text-lg font-bold text-ink">
                        Điểm danh sự kiện CLB
                      </h2>
                      <p className="mt-0.5 text-xs leading-relaxed text-muted">
                        Dùng mã phiên tại sự kiện hoặc đưa mã QR Thẻ số cho Ban
                        Sự kiện quét.
                      </p>
                    </div>
                  </div>

                  <form onSubmit={handleCheckIn} className="mt-5 space-y-4">
                    <div>
                      <label
                        htmlFor="checkin-event"
                        className="block text-xs font-semibold text-ink"
                      >
                        Sự kiện đang mở điểm danh
                      </label>
                      <select
                        id="checkin-event"
                        value={selectedEventId}
                        onChange={(e) => {
                          const nextId = e.target.value;
                          setSelectedEventId(nextId);
                          const found = CHECKIN_EVENTS.find(
                            (ev) => ev.id === nextId
                          );
                          if (found) setSessionCode(found.code);
                          setCheckInFeedback(null);
                        }}
                        className="mt-1.5 w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-ink outline-none focus:border-primary"
                      >
                        {CHECKIN_EVENTS.map((ev) => (
                          <option key={ev.id} value={ev.id}>
                            {ev.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="checkin-code"
                        className="block text-xs font-semibold text-ink"
                      >
                        Mã xác nhận phiên điểm danh
                      </label>
                      <input
                        id="checkin-code"
                        type="text"
                        value={sessionCode}
                        onChange={(e) => setSessionCode(e.target.value)}
                        placeholder="Nhập mã phiên (vd: NDEC2026)"
                        className="mt-1.5 w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm font-semibold text-ink uppercase outline-none focus:border-primary"
                      />
                    </div>

                    {checkInFeedback && (
                      <div
                        role="status"
                        className={`flex items-start gap-2 rounded-xl border p-3 text-xs ${
                          checkInFeedback.type === "success"
                            ? "border-primary-border bg-primary-light text-primary"
                            : "border-red-200 bg-red-50 text-red-700"
                        }`}
                      >
                        {checkInFeedback.type === "success" ? (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                        ) : (
                          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        )}
                        <span>{checkInFeedback.text}</span>
                      </div>
                    )}

                    <Button type="submit" className="w-full">
                      <UserCheck className="h-4 w-4" />
                      <span>Xác nhận điểm danh ngay</span>
                    </Button>
                  </form>
                </div>

                <p className="mt-5 rounded-xl border border-border bg-surface-muted p-3 text-xs text-muted">
                  Dữ liệu điểm danh theo MSSV được chuẩn hóa sẵn để đồng bộ
                  trực tiếp về Form/Sheet tổng hợp điểm danh của CLB NDEC.
                </p>
              </Card>
            </div>
          </div>

          {/* Lịch sử tham gia & điểm danh sự kiện */}
          <Card className="p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
              <div className="flex items-start gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
                  <Award className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="text-base font-bold text-ink sm:text-lg">
                    Lịch sử tham gia &amp; điểm danh sự kiện
                  </h2>
                  <p className="text-xs text-muted">
                    Ghi nhận tự động theo MSSV {member.studentId} • Tổng{" "}
                    {attendanceHistory.length} hoạt động ({totalPoints} điểm
                    tích cực)
                  </p>
                </div>
              </div>
              <Badge variant="primary">Nhiệm kỳ 2026 – 2027</Badge>
            </div>

            {attendanceHistory.length === 0 ? (
              <div className="mt-4 rounded-xl border border-dashed border-border bg-surface-muted px-4 py-8 text-center">
                <p className="text-sm font-medium text-ink">
                  Chưa có hoạt động điểm danh nào được ghi nhận.
                </p>
                <p className="mt-1 text-xs text-muted">
                  Khi bạn thực hiện điểm danh sự kiện thực tế, lịch sử tham gia
                  và điểm tích cực sẽ hiển thị tại đây.
                </p>
              </div>
            ) : (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[640px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-border text-[11px] font-semibold uppercase tracking-wider text-muted">
                      <th className="py-3 pr-4">Sự kiện / Hoạt động CLB</th>
                      <th className="px-3 py-3">Mã phiên</th>
                      <th className="px-3 py-3">Thời gian check-in</th>
                      <th className="px-3 py-3">Hình thức</th>
                      <th className="px-3 py-3">Trạng thái</th>
                      <th className="py-3 pl-3 text-right">Điểm CLB</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {attendanceHistory.map((item) => (
                      <tr key={item.id}>
                        <td className="py-3.5 pr-4 font-semibold text-ink">
                          {item.title}
                        </td>
                        <td className="px-3 py-3.5 font-mono text-xs text-muted">
                          {item.code}
                        </td>
                        <td className="px-3 py-3.5 text-xs text-muted">
                          {item.checkedInAt}
                        </td>
                        <td className="px-3 py-3.5 text-xs text-muted">
                          {item.method}
                        </td>
                        <td className="px-3 py-3.5">
                          <span className="inline-flex items-center gap-1 rounded-full border border-primary-border bg-primary-light px-2.5 py-1 text-xs font-semibold text-primary">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            {item.status}
                          </span>
                        </td>
                        <td className="py-3.5 pl-3 text-right font-bold text-primary">
                          +{item.points} đ
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        </div>
      </Section>
    );
  }

  return (
    <Section className="py-16">
      <div className="mx-auto max-w-md">
        <Card className="p-6 sm:p-8">
          <div className="text-center">
            <Badge>Cổng nội bộ CLB NDEC</Badge>
            <h1 className="mt-4 text-2xl font-bold tracking-tight text-ink">
              Đăng nhập thành viên
            </h1>
            <p className="mt-2 text-sm text-muted">
              Sử dụng <strong>MSSV</strong> và mật khẩu theo định dạng{" "}
              <code>ndec@ngaythangnamsinh</code>.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="login-mssv"
                className="block text-sm font-medium text-ink"
              >
                Mã số sinh viên (MSSV)
              </label>
              <div className="relative mt-1.5">
                <IdCard className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted" />
                <input
                  id="login-mssv"
                  type="text"
                  inputMode="numeric"
                  autoComplete="username"
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  placeholder="Ví dụ: 2500011610"
                  className="w-full rounded-xl border border-border bg-surface py-2.5 pr-4 pl-10 text-sm text-ink outline-none focus:border-primary"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-sm font-medium text-ink"
              >
                Mật khẩu
              </label>
              <div className="relative mt-1.5">
                <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted" />
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="ndec@06022007"
                  className="w-full rounded-xl border border-border bg-surface py-2.5 pr-10 pl-10 text-sm text-ink outline-none focus:border-primary"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-muted hover:text-ink"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              <p className="mt-1 text-xs text-muted">
                Mật khẩu mặc định: <code>ndec@DDMMYYYY</code> (ví dụ:{" "}
                <code>ndec@06022007</code>).
              </p>
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <Button type="submit" className="w-full" disabled={loading}>
              <LogIn className="h-4 w-4" />
              <span>{loading ? "Đang xác thực..." : "Đăng nhập"}</span>
            </Button>
          </form>

          <p className="mt-5 rounded-xl bg-primary-light p-3 text-center text-xs text-primary">
            Dành riêng cho thành viên chính thức thuộc Ban Chủ nhiệm và 3 Ban
            chuyên môn CLB NDEC.
          </p>
        </Card>
      </div>
    </Section>
  );
}
