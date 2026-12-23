"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Clock,
  ExternalLink,
  GraduationCap,
  Loader2,
  Megaphone,
  MessageCircle,
  MessageSquare,
  Send,
  Sparkles,
  ThumbsUp,
  Users,
} from "lucide-react";
import { Badge, Button, Card, Section } from "@/components/shared";
import {
  CLUB_LINKS,
  COMPETITION_INTERESTS,
  DEPARTMENTS,
  RECRUITMENT_PERIOD,
  RECRUITMENT_STEPS,
  detectCohortFromMssv,
} from "./recruitmentData";

interface FormValues {
  fullName: string;
  mssv: string;
  faculty: string;
  majorClass: string;
  studentYear: string;
  email: string;
  phone: string;
  department: string;
  competitionInterest: string;
  selfIntro: string;
  profileLink: string;
  reason: string;
  joinedZalo: string;
  followedFanpage: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

interface SubmittedSummary {
  applicationId: string;
  fullName: string;
  mssv: string;
  cohortLabel: string;
  studentYear: string;
  email: string;
  department: string;
}

const INITIAL_VALUES: FormValues = {
  fullName: "",
  mssv: "",
  faculty: "Khoa Quản trị Kinh doanh",
  majorClass: "",
  studentYear: "",
  email: "",
  phone: "",
  department: "",
  competitionInterest: "",
  selfIntro: "",
  profileLink: "",
  reason: "",
  joinedZalo: "Chưa tham gia",
  followedFanpage: "Đã follow",
};

const MSSV_REGEX = /^\d{10}$/;
const PHONE_REGEX = /^0\d{9}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function DepartmentIcon({ id }: { id: string }) {
  switch (id) {
    case "truyen-thong":
      return <Megaphone className="h-5 w-5" />;
    case "hoc-thuat":
      return <BookOpen className="h-5 w-5" />;
    default:
      return <CalendarDays className="h-5 w-5" />;
  }
}

function StepIcon({ step }: { step: string }) {
  switch (step) {
    case "01":
      return <ClipboardList className="h-5 w-5" />;
    case "02":
      return <MessageSquare className="h-5 w-5" />;
    default:
      return <Sparkles className="h-5 w-5" />;
  }
}

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Vui lòng nhập họ và tên của bạn.";
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = "Họ và tên cần có ít nhất 2 ký tự.";
  }

  const cleanMssv = values.mssv.trim().replace(/\s+/g, "");
  if (!cleanMssv) {
    errors.mssv = "Vui lòng nhập Mã số sinh viên (10 chữ số).";
  } else if (!MSSV_REGEX.test(cleanMssv)) {
    errors.mssv = "MSSV NTTU phải gồm đúng 10 chữ số (VD: 2500012345).";
  }

  if (!values.faculty.trim()) {
    errors.faculty = "Vui lòng nhập Khoa bạn đang theo học.";
  }

  if (!values.majorClass.trim()) {
    errors.majorClass = "Vui lòng nhập Ngành học / Lớp (VD: 25DKTS1A - K25).";
  }

  if (!values.email.trim()) {
    errors.email = "Vui lòng nhập địa chỉ email.";
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = "Email chưa đúng định dạng (VD: 2500012345@nttu.edu.vn).";
  }

  const compactPhone = values.phone.trim().replace(/[\s.-]/g, "");
  if (!compactPhone) {
    errors.phone = "Vui lòng nhập số điện thoại / Zalo (10 chữ số).";
  } else if (!PHONE_REGEX.test(compactPhone)) {
    errors.phone = "SĐT phải gồm đúng 10 chữ số và bắt đầu bằng số 0 (VD: 0912345678).";
  }

  if (!values.department.trim()) {
    errors.department = "Vui lòng chọn 1 trong 3 Ban bạn muốn ứng tuyển.";
  }

  if (!values.selfIntro.trim()) {
    errors.selfIntro = "Vui lòng giới thiệu ngắn gọn về bản thân bạn.";
  }

  const trimmedLink = values.profileLink.trim();
  if (
    trimmedLink &&
    !/^(https?:\/\/|www\.|fb\.com|facebook\.com)/i.test(trimmedLink)
  ) {
    errors.profileLink =
      "Đường dẫn nên bắt đầu bằng https:// hoặc link Facebook/CV hợp lệ.";
  }

  if (!values.reason.trim()) {
    errors.reason = "Vui lòng chia sẻ lý do bạn muốn tham gia CLB Kinh tế Số NDEC.";
  }

  return errors;
}

export function UngTuyenView() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedInfo, setSubmittedInfo] = useState<SubmittedSummary | null>(
    null
  );

  const detectedCohort = detectCohortFromMssv(values.mssv);

  function handleFieldChange(field: keyof FormValues, value: string) {
    setValues((prev) => {
      const next = { ...prev, [field]: value };
      if (field === "mssv") {
        const autoCohort = detectCohortFromMssv(value);
        if (autoCohort) {
          next.studentYear = autoCohort.studyYearLabel;
        }
      }
      return next;
    });

    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (serverError) {
      setServerError(null);
    }
  }

  function handleSelectDepartmentFromCard(departmentName: string) {
    handleFieldChange("department", departmentName);
    setSubmittedInfo(null);
    const formEl = document.getElementById("form-ung-tuyen");
    if (formEl) {
      formEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError(null);

    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          studentYear:
            values.studentYear ||
            detectedCohort?.studyYearLabel ||
            "Sinh viên năm 1",
        }),
      });

      const result = (await response.json()) as {
        success?: boolean;
        message?: string;
        errors?: FormErrors;
        applicationId?: string;
        data?: {
          fullName?: string;
          mssv?: string;
          cohortLabel?: string;
          studentYear?: string;
          email?: string;
          department?: string;
        };
      };

      if (!response.ok || !result.success) {
        if (result.errors) {
          setErrors(result.errors);
        }
        setServerError(
          result.message || "Có lỗi xảy ra khi gửi đơn. Vui lòng thử lại."
        );
        return;
      }

      setSubmittedInfo({
        applicationId: result.applicationId || "NDEC-NEW",
        fullName: result.data?.fullName || values.fullName.trim(),
        mssv: result.data?.mssv || values.mssv.trim(),
        cohortLabel: result.data?.cohortLabel || detectedCohort?.cohortLabel || "NTTU",
        studentYear:
          result.data?.studentYear ||
          detectedCohort?.studyYearLabel ||
          "Sinh viên năm 1",
        email: result.data?.email || values.email.trim(),
        department: result.data?.department || values.department,
      });
      setValues(INITIAL_VALUES);
      setErrors({});

      const successBox = document.getElementById("ung-tuyen-success-box");
      if (successBox) {
        successBox.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    } catch {
      setServerError(
        "Không thể kết nối tới máy chủ. Vui lòng kiểm tra mạng và thử lại."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function getInputClassName(hasError: boolean) {
    return `w-full rounded-xl border px-3.5 py-2.5 text-sm text-ink outline-none transition-colors ${
      hasError
        ? "border-red-500 bg-red-500/5 focus:border-red-600 focus:bg-surface"
        : "border-border bg-surface-muted focus:border-[#11A0BF] focus:bg-surface"
    }`;
  }

  return (
    <>
      {/* PHẦN 1: MỞ ĐẦU, THỜI GIAN NHẬN ĐƠN & 3 BƯỚC TUYỂN THÀNH VIÊN */}
      <Section className="bg-gradient-to-b from-[#022156]/10 via-[#11A0BF]/10 to-surface-muted pt-12 pb-12 md:pt-16 md:pb-14">
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#11A0BF]/40 bg-[#11A0BF]/10 px-3.5 py-1 text-xs font-semibold text-[#11A0BF]">
            <Users className="h-3.5 w-3.5" />
            {RECRUITMENT_PERIOD.batch}
          </span>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            Chào mừng bạn đến với{" "}
            <span className="text-[#11A0BF]">CLB Kinh tế Số NDEC</span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Chi hội trực thuộc Khoa Quản trị Kinh doanh – Trường Đại học Nguyễn
            Tất Thành (NTTU). Sân chơi học thuật, thực hành công nghệ, kinh tế
            và kinh doanh số dành cho sinh viên năng động, sẵn sàng bứt phá!
          </p>

          {/* Hộp thời gian nhận đơn */}
          <div className="mx-auto mt-6 inline-flex flex-col items-center gap-2 rounded-2xl border border-[#11A0BF]/35 bg-surface px-5 py-3.5 text-sm shadow-xs sm:flex-row sm:gap-4">
            <span className="inline-flex items-center gap-2 font-semibold text-[#11A0BF]">
              <Calendar className="h-4 w-4 shrink-0" />
              {RECRUITMENT_PERIOD.deadlineText}
            </span>
            <span
              className="hidden h-4 w-px bg-border sm:inline-block"
              aria-hidden="true"
            />
            <span className="inline-flex items-center gap-1.5 text-muted">
              <Clock className="h-4 w-4 shrink-0 text-[#11A0BF]" />
              {RECRUITMENT_PERIOD.interviewNote}
            </span>
          </div>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              href="#form-ung-tuyen"
              size="lg"
              className="!bg-[#022156] hover:!bg-[#03317a] !text-white"
            >
              Điền đơn ứng tuyển ngay
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              href="#cac-ban"
              variant="outline"
              size="lg"
              className="border-[#11A0BF]/50 hover:!border-[#11A0BF] hover:!text-[#11A0BF]"
            >
              Khám phá 3 Ban đang tuyển
            </Button>
          </div>
        </div>

        {/* Quy trình 3 bước tuyển thành viên */}
        <div className="mt-12">
          <div className="mb-6 text-center">
            <h2 className="text-xl font-bold text-ink sm:text-2xl">
              Quy trình 3 bước gia nhập CLB NDEC
            </h2>
            <p className="mt-1.5 text-sm text-muted">
              Đơn nộp trực tiếp trên web sẽ tự động đồng bộ về bảng quản lý CLB
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {RECRUITMENT_STEPS.map((item, idx) => (
              <Card
                key={item.step}
                className="relative flex flex-col justify-between border-[#11A0BF]/30"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#11A0BF]/15 text-[#11A0BF]">
                      <StepIcon step={item.step} />
                    </div>
                    <Badge variant="accent">Bước {item.step}</Badge>
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs font-semibold text-[#11A0BF]">
                  <span>{item.time}</span>
                  {idx < RECRUITMENT_STEPS.length - 1 && (
                    <span className="hidden items-center gap-1 text-muted md:inline-flex">
                      Tiếp theo
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      {/* PHẦN 2: GIỚI THIỆU 3 BAN ĐANG TUYỂN */}
      <Section
        id="cac-ban"
        title="3 Ban chuyên môn đang tuyển thành viên"
        subtitle="Thống nhất cơ cấu 3 Ban chính thức của CLB Kinh tế Số NDEC (Đại học Nguyễn Tất Thành). Chọn Ban phù hợp với định hướng của bạn!"
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {DEPARTMENTS.map((dept) => {
            const isSelected = values.department === dept.name;
            return (
              <Card
                key={dept.id}
                hoverable
                className={`flex flex-col justify-between ${
                  isSelected
                    ? "border-[#11A0BF] ring-2 ring-[#11A0BF]/30"
                    : ""
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#022156] text-white shadow-xs ring-2 ring-[#11A0BF]/40">
                        <DepartmentIcon id={dept.id} />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-ink">
                          {dept.name}
                        </h3>
                        <p className="text-xs font-semibold text-[#11A0BF]">
                          {dept.shortTag}
                        </p>
                      </div>
                    </div>

                    {isSelected && <Badge variant="accent">Đã chọn</Badge>}
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {dept.summary}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {dept.highlights.map((task) => (
                      <li
                        key={task}
                        className="flex items-start gap-2 text-sm text-ink"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#11A0BF]" />
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-border pt-4">
                  <Button
                    variant={isSelected ? "primary" : "secondary"}
                    size="sm"
                    className={`w-full ${
                      isSelected
                        ? "!bg-[#11A0BF] hover:!bg-[#0d8ba6] !text-white"
                        : ""
                    }`}
                    onClick={() => handleSelectDepartmentFromCard(dept.name)}
                  >
                    {isSelected
                      ? `Đang chọn ${dept.name}`
                      : `Ứng tuyển ${dept.name}`}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </Section>

      {/* PHẦN 3: BIỂU MẪU (FORM) ĐĂNG KÝ THÔNG MINH & ĐỒNG BỘ GOOGLE FORM CLB */}
      <Section
        id="form-ung-tuyen"
        title="Biểu mẫu ứng tuyển thành viên CLB NDEC"
        subtitle="Dữ liệu sau khi gửi sẽ tự động đồng bộ trực tiếp về bảng tổng hợp đăng ký của CLB Kinh tế Số – Trường ĐH Nguyễn Tất Thành."
        className="bg-[#11A0BF]/5"
      >
        <div className="mx-auto max-w-3xl">
          {submittedInfo && (
            <div
              id="ung-tuyen-success-box"
              role="status"
              aria-live="polite"
              className="mb-6 overflow-hidden rounded-2xl border-2 border-[#11A0BF] bg-surface shadow-lg"
            >
              <div className="bg-[#022156] px-6 py-4 text-white sm:px-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#11A0BF]">
                    <CheckCircle2 className="h-4 w-4" />
                    Đã đồng bộ về Google Sheet/Form CLB
                  </span>
                  <span className="rounded-full border border-[#11A0BF]/60 bg-[#11A0BF]/20 px-3 py-0.5 text-xs font-bold text-white">
                    Mã hồ sơ: {submittedInfo.applicationId}
                  </span>
                </div>
                <h3 className="mt-2 text-xl font-bold text-white">
                  Chào mừng {submittedInfo.fullName} ứng tuyển vào CLB NDEC!
                </h3>
              </div>

              <div className="p-6 sm:p-8">
                <p className="text-sm leading-relaxed text-muted">
                  Hồ sơ của sinh viên{" "}
                  <span className="font-semibold text-ink">
                    {submittedInfo.fullName}
                  </span>{" "}
                  (MSSV:{" "}
                  <span className="font-semibold text-ink">
                    {submittedInfo.mssv}
                  </span>{" "}
                  • {submittedInfo.cohortLabel} – {submittedInfo.studentYear})
                  đăng ký vào{" "}
                  <span className="font-semibold text-[#11A0BF]">
                    {submittedInfo.department}
                  </span>{" "}
                  đã được tiếp nhận. CLB sẽ liên hệ lịch phỏng vấn qua email{" "}
                  <span className="font-semibold text-ink">
                    {submittedInfo.email}
                  </span>{" "}
                  và Zalo trong thời gian sớm nhất.
                </p>

                <div className="mt-5 rounded-xl border border-[#11A0BF]/30 bg-[#11A0BF]/10 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#11A0BF]">
                    Bước tiếp theo không thể bỏ lỡ
                  </p>
                  <div className="mt-3 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={CLUB_LINKS.zaloGroupUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#11A0BF] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#0d8ba6]"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" />
                      <span>Tham gia Nhóm Zalo CLB</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                    </a>
                    <a
                      href={CLUB_LINKS.fanpageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#022156] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#03317a]"
                    >
                      <ThumbsUp className="h-4 w-4 shrink-0" />
                      <span>Follow Fanpage CLB NDEC</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                    </a>
                  </div>
                </div>

                <div className="mt-5 flex justify-end border-t border-border pt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSubmittedInfo(null)}
                  >
                    Đóng thông báo
                  </Button>
                </div>
              </div>
            </div>
          )}

          <Card className="border-[#11A0BF]/30 p-6 sm:p-8">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {serverError && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
                >
                  {serverError}
                </div>
              )}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Họ và tên */}
                <div>
                  <label
                    htmlFor="apply-fullName"
                    className="mb-1.5 block text-sm font-semibold text-ink"
                  >
                    Họ và tên <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="apply-fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    value={values.fullName}
                    onChange={(e) =>
                      handleFieldChange("fullName", e.target.value)
                    }
                    placeholder="Nguyễn Minh Anh"
                    aria-invalid={Boolean(errors.fullName)}
                    className={getInputClassName(Boolean(errors.fullName))}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* MSSV (10 số) + Tự động nhận diện Khóa/Năm học */}
                <div>
                  <label
                    htmlFor="apply-mssv"
                    className="mb-1.5 block text-sm font-semibold text-ink"
                  >
                    MSSV (10 chữ số) <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="apply-mssv"
                    name="mssv"
                    type="text"
                    inputMode="numeric"
                    maxLength={10}
                    value={values.mssv}
                    onChange={(e) =>
                      handleFieldChange(
                        "mssv",
                        e.target.value.replace(/\D/g, "").slice(0, 10)
                      )
                    }
                    placeholder="VD: 2500012345"
                    aria-invalid={Boolean(errors.mssv)}
                    className={getInputClassName(Boolean(errors.mssv))}
                  />
                  {detectedCohort && !errors.mssv && (
                    <div className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-[#11A0BF]/40 bg-[#11A0BF]/10 px-2.5 py-1 text-xs font-semibold text-[#11A0BF]">
                      <GraduationCap className="h-3.5 w-3.5 shrink-0" />
                      <span>
                        Tự nhận diện: Khóa {detectedCohort.cohortLabel} (
                        {detectedCohort.entryYear}) •{" "}
                        {detectedCohort.studyYearLabel}
                      </span>
                    </div>
                  )}
                  {errors.mssv && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.mssv}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Khoa */}
                <div>
                  <label
                    htmlFor="apply-faculty"
                    className="mb-1.5 block text-sm font-semibold text-ink"
                  >
                    Khoa đang theo học (NTTU){" "}
                    <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="apply-faculty"
                    name="faculty"
                    type="text"
                    value={values.faculty}
                    onChange={(e) =>
                      handleFieldChange("faculty", e.target.value)
                    }
                    placeholder="VD: Khoa Quản trị Kinh doanh"
                    aria-invalid={Boolean(errors.faculty)}
                    className={getInputClassName(Boolean(errors.faculty))}
                  />
                  {errors.faculty && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.faculty}
                    </p>
                  )}
                </div>

                {/* Ngành học / Lớp */}
                <div>
                  <label
                    htmlFor="apply-majorClass"
                    className="mb-1.5 block text-sm font-semibold text-ink"
                  >
                    Ngành học / Lớp – Khóa{" "}
                    <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="apply-majorClass"
                    name="majorClass"
                    type="text"
                    value={values.majorClass}
                    onChange={(e) =>
                      handleFieldChange("majorClass", e.target.value)
                    }
                    placeholder="VD: Kinh tế số - 25DKTS1A - K25"
                    aria-invalid={Boolean(errors.majorClass)}
                    className={getInputClassName(Boolean(errors.majorClass))}
                  />
                  {errors.majorClass && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.majorClass}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Email */}
                <div>
                  <label
                    htmlFor="apply-email"
                    className="mb-1.5 block text-sm font-semibold text-ink"
                  >
                    Email <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="apply-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => handleFieldChange("email", e.target.value)}
                    placeholder="2500012345@nttu.edu.vn"
                    aria-invalid={Boolean(errors.email)}
                    className={getInputClassName(Boolean(errors.email))}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Số điện thoại / Zalo (10 chữ số) */}
                <div>
                  <label
                    htmlFor="apply-phone"
                    className="mb-1.5 block text-sm font-semibold text-ink"
                  >
                    Số điện thoại / Zalo (10 số){" "}
                    <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="apply-phone"
                    name="phone"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    autoComplete="tel"
                    value={values.phone}
                    onChange={(e) =>
                      handleFieldChange(
                        "phone",
                        e.target.value.replace(/\D/g, "").slice(0, 10)
                      )
                    }
                    placeholder="0912345678"
                    aria-invalid={Boolean(errors.phone)}
                    className={getInputClassName(Boolean(errors.phone))}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Chọn Ban muốn vào */}
                <div>
                  <label
                    htmlFor="apply-department"
                    className="mb-1.5 block text-sm font-semibold text-ink"
                  >
                    Chọn Ban muốn vào <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="apply-department"
                    name="department"
                    value={values.department}
                    onChange={(e) =>
                      handleFieldChange("department", e.target.value)
                    }
                    aria-invalid={Boolean(errors.department)}
                    className={getInputClassName(Boolean(errors.department))}
                  >
                    <option value="">-- Chọn 1 trong 3 Ban CLB NDEC --</option>
                    {DEPARTMENTS.map((dept) => (
                      <option key={dept.id} value={dept.name}>
                        {dept.name}
                      </option>
                    ))}
                  </select>
                  {errors.department && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.department}
                    </p>
                  )}
                </div>

                {/* Sinh viên năm mấy (tự điền theo MSSV, vẫn cho chỉnh) */}
                <div>
                  <label
                    htmlFor="apply-studentYear"
                    className="mb-1.5 block text-sm font-semibold text-ink"
                  >
                    Sinh viên năm mấy
                  </label>
                  <select
                    id="apply-studentYear"
                    name="studentYear"
                    value={
                      values.studentYear ||
                      detectedCohort?.studyYearLabel ||
                      "Sinh viên năm 1"
                    }
                    onChange={(e) =>
                      handleFieldChange("studentYear", e.target.value)
                    }
                    className={getInputClassName(false)}
                  >
                    <option value="Sinh viên năm 1">Sinh viên năm 1</option>
                    <option value="Sinh viên năm 2">Sinh viên năm 2</option>
                    <option value="Sinh viên năm 3">Sinh viên năm 3</option>
                    <option value="Sinh viên năm 4">Sinh viên năm 4</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Cuộc thi quan tâm */}
                <div>
                  <label
                    htmlFor="apply-competition"
                    className="mb-1.5 block text-sm font-semibold text-ink"
                  >
                    Cuộc thi bạn đang quan tâm{" "}
                    <span className="font-normal text-muted">
                      (không bắt buộc)
                    </span>
                  </label>
                  <select
                    id="apply-competition"
                    name="competitionInterest"
                    value={values.competitionInterest}
                    onChange={(e) =>
                      handleFieldChange("competitionInterest", e.target.value)
                    }
                    className={getInputClassName(false)}
                  >
                    <option value="">-- Chọn lĩnh vực quan tâm --</option>
                    {COMPETITION_INTERESTS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Link Facebook hoặc CV */}
                <div>
                  <label
                    htmlFor="apply-profileLink"
                    className="mb-1.5 block text-sm font-semibold text-ink"
                  >
                    Link Facebook hoặc CV{" "}
                    <span className="font-normal text-muted">
                      (không bắt buộc)
                    </span>
                  </label>
                  <input
                    id="apply-profileLink"
                    name="profileLink"
                    type="url"
                    value={values.profileLink}
                    onChange={(e) =>
                      handleFieldChange("profileLink", e.target.value)
                    }
                    placeholder="https://facebook.com/... hoặc link CV"
                    aria-invalid={Boolean(errors.profileLink)}
                    className={getInputClassName(Boolean(errors.profileLink))}
                  />
                  {errors.profileLink && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.profileLink}
                    </p>
                  )}
                </div>
              </div>

              {/* Giới thiệu bản thân */}
              <div>
                <label
                  htmlFor="apply-selfIntro"
                  className="mb-1.5 block text-sm font-semibold text-ink"
                >
                  Giới thiệu ngắn về bản thân bạn{" "}
                  <span className="text-red-600">*</span>{" "}
                  <span className="font-normal text-xs text-muted">
                    (không giới hạn ký tự)
                  </span>
                </label>
                <textarea
                  id="apply-selfIntro"
                  name="selfIntro"
                  rows={3}
                  value={values.selfIntro}
                  onChange={(e) =>
                    handleFieldChange("selfIntro", e.target.value)
                  }
                  placeholder="Chia sẻ thoải mái về bản thân, sở thích hoặc kỹ năng của bạn (viết ngắn hay dài đều được)..."
                  aria-invalid={Boolean(errors.selfIntro)}
                  className={getInputClassName(Boolean(errors.selfIntro))}
                />
                {errors.selfIntro && (
                  <p className="mt-1.5 text-xs font-medium text-red-600">
                    {errors.selfIntro}
                  </p>
                )}
              </div>

              {/* Lý do muốn tham gia CLB */}
              <div>
                <label
                  htmlFor="apply-reason"
                  className="mb-1.5 block text-sm font-semibold text-ink"
                >
                  Lý do muốn tham gia CLB Kinh tế Số NDEC &amp; mong muốn của bạn{" "}
                  <span className="text-red-600">*</span>{" "}
                  <span className="font-normal text-xs text-muted">
                    (không giới hạn ký tự)
                  </span>
                </label>
                <textarea
                  id="apply-reason"
                  name="reason"
                  rows={4}
                  value={values.reason}
                  onChange={(e) => handleFieldChange("reason", e.target.value)}
                  placeholder="Chia sẻ lý do bạn muốn đồng hành cùng CLB NDEC và mong muốn khi vào Ban đã chọn (viết ngắn hay dài đều được)..."
                  aria-invalid={Boolean(errors.reason)}
                  className={getInputClassName(Boolean(errors.reason))}
                />
                {errors.reason && (
                  <p className="mt-1.5 text-xs font-medium text-red-600">
                    {errors.reason}
                  </p>
                )}
              </div>

              {/* Kết nối nhanh Zalo & Fanpage */}
              <div className="grid grid-cols-1 gap-4 rounded-xl border border-border bg-surface-muted p-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold text-ink">
                    Nhóm Zalo CLB NDEC{" "}
                    <a
                      href={CLUB_LINKS.zaloGroupUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#11A0BF] underline hover:opacity-80"
                    >
                      (Mở link nhóm)
                    </a>
                  </p>
                  <div className="mt-2 flex gap-4 text-xs text-ink">
                    <label className="inline-flex cursor-pointer items-center gap-1.5">
                      <input
                        type="radio"
                        name="joinedZalo"
                        value="Đã tham gia"
                        checked={values.joinedZalo === "Đã tham gia"}
                        onChange={(e) =>
                          handleFieldChange("joinedZalo", e.target.value)
                        }
                        className="accent-[#11A0BF]"
                      />
                      <span>Đã tham gia</span>
                    </label>
                    <label className="inline-flex cursor-pointer items-center gap-1.5">
                      <input
                        type="radio"
                        name="joinedZalo"
                        value="Chưa tham gia"
                        checked={values.joinedZalo === "Chưa tham gia"}
                        onChange={(e) =>
                          handleFieldChange("joinedZalo", e.target.value)
                        }
                        className="accent-[#11A0BF]"
                      />
                      <span>Chưa tham gia</span>
                    </label>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold text-ink">
                    Fanpage CLB Kinh Tế Số{" "}
                    <a
                      href={CLUB_LINKS.fanpageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#11A0BF] underline hover:opacity-80"
                    >
                      (Follow ngay)
                    </a>
                  </p>
                  <div className="mt-2 flex gap-4 text-xs text-ink">
                    <label className="inline-flex cursor-pointer items-center gap-1.5">
                      <input
                        type="radio"
                        name="followedFanpage"
                        value="Đã follow"
                        checked={values.followedFanpage === "Đã follow"}
                        onChange={(e) =>
                          handleFieldChange("followedFanpage", e.target.value)
                        }
                        className="accent-[#11A0BF]"
                      />
                      <span>Đã follow</span>
                    </label>
                    <label className="inline-flex cursor-pointer items-center gap-1.5">
                      <input
                        type="radio"
                        name="followedFanpage"
                        value="Chưa follow"
                        checked={values.followedFanpage === "Chưa follow"}
                        onChange={(e) =>
                          handleFieldChange("followedFanpage", e.target.value)
                        }
                        className="accent-[#11A0BF]"
                      />
                      <span>Chưa follow</span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-muted">
                  Đơn đăng ký được đẩy tự động về Google Form/Sheet quản lý của
                  CLB NDEC (NTTU).
                </p>
                <Button
                  type="submit"
                  size="lg"
                  disabled={isSubmitting}
                  className="w-full shrink-0 !bg-[#022156] hover:!bg-[#03317a] !text-white sm:w-auto"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Đang gửi...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Gửi đơn ứng tuyển
                    </>
                  )}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </Section>
    </>
  );
}
