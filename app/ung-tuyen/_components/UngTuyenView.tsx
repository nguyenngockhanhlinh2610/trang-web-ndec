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
  Handshake,
  Loader2,
  Megaphone,
  MessageSquare,
  Send,
  Sparkles,
  Users,
} from "lucide-react";
import { Badge, Button, Card, Section } from "@/components/shared";
import {
  DEPARTMENTS,
  RECRUITMENT_PERIOD,
  RECRUITMENT_STEPS,
} from "./recruitmentData";

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  schoolClassCohort: string;
  department: string;
  profileLink: string;
  reason: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

interface SubmittedSummary {
  applicationId: string;
  fullName: string;
  email: string;
  department: string;
}

const INITIAL_VALUES: FormValues = {
  fullName: "",
  email: "",
  phone: "",
  schoolClassCohort: "",
  department: "",
  profileLink: "",
  reason: "",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^(0|\+84)[0-9]{8,10}$/;

function DepartmentIcon({ id }: { id: string }) {
  switch (id) {
    case "chuyen-mon":
      return <BookOpen className="h-5 w-5" />;
    case "truyen-thong":
      return <Megaphone className="h-5 w-5" />;
    case "su-kien":
      return <CalendarDays className="h-5 w-5" />;
    default:
      return <Handshake className="h-5 w-5" />;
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

  if (!values.email.trim()) {
    errors.email = "Vui lòng nhập địa chỉ email.";
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = "Email chưa đúng định dạng (ví dụ: sinhvien@email.com).";
  }

  const compactPhone = values.phone.trim().replace(/[\s.-]/g, "");
  if (!values.phone.trim()) {
    errors.phone = "Vui lòng nhập số điện thoại liên hệ.";
  } else if (!PHONE_REGEX.test(compactPhone)) {
    errors.phone = "Số điện thoại chưa hợp lệ (ví dụ: 0912345678).";
  }

  if (!values.schoolClassCohort.trim()) {
    errors.schoolClassCohort = "Vui lòng nhập Trường / Lớp / Khóa của bạn.";
  }

  if (!values.department.trim()) {
    errors.department = "Vui lòng chọn Ban bạn muốn ứng tuyển.";
  }

  const trimmedLink = values.profileLink.trim();
  if (
    trimmedLink &&
    !/^(https?:\/\/|www\.|fb\.com|facebook\.com)/i.test(trimmedLink)
  ) {
    errors.profileLink =
      "Link nên bắt đầu bằng https:// hoặc đường dẫn Facebook/CV hợp lệ.";
  }

  if (!values.reason.trim()) {
    errors.reason = "Vui lòng chia sẻ lý do bạn muốn tham gia CLB NDEC.";
  } else if (values.reason.trim().length < 15) {
    errors.reason = "Hãy chia sẻ thêm một chút nhé (tối thiểu 15 ký tự).";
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

  function handleFieldChange(field: keyof FormValues, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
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
        body: JSON.stringify(values),
      });

      const result = (await response.json()) as {
        success?: boolean;
        message?: string;
        errors?: FormErrors;
        applicationId?: string;
        data?: {
          fullName?: string;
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
        email: result.data?.email || values.email.trim(),
        department: result.data?.department || values.department,
      });
      setValues(INITIAL_VALUES);
      setErrors({});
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
        ? "border-red-500 bg-red-50/40 focus:border-red-600 focus:bg-surface"
        : "border-border bg-surface-muted focus:border-primary focus:bg-surface"
    }`;
  }

  return (
    <>
      {/* PHẦN 1: MỞ ĐẦU, THỜI GIAN NHẬN ĐƠN & 3 BƯỚC TUYỂN THÀNH VIÊN */}
      <Section className="bg-gradient-to-b from-primary-light/80 via-primary-light/30 to-surface-muted pt-12 pb-12 md:pt-16 md:pb-14">
        <div className="mx-auto max-w-4xl text-center">
          <Badge className="gap-1.5">
            <Users className="h-3.5 w-3.5" />
            {RECRUITMENT_PERIOD.batch}
          </Badge>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            Chào mừng bạn đến với{" "}
            <span className="text-primary">CLB NDEC</span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Bạn yêu thích môi trường năng động, muốn học hỏi về kinh tế số, rèn
            luyện kỹ năng thực tế và kết bạn cùng những người đồng hành nhiệt
            huyết? Hãy nộp đơn để trở thành mảnh ghép tiếp theo của đại gia đình
            NDEC!
          </p>

          {/* Hộp thời gian nhận đơn */}
          <div className="mx-auto mt-6 inline-flex flex-col items-center gap-2 rounded-2xl border border-primary-border bg-surface px-5 py-3.5 text-sm shadow-xs sm:flex-row sm:gap-4">
            <span className="inline-flex items-center gap-2 font-semibold text-primary">
              <Calendar className="h-4 w-4 shrink-0" />
              {RECRUITMENT_PERIOD.deadlineText}
            </span>
            <span
              className="hidden h-4 w-px bg-primary-border sm:inline-block"
              aria-hidden="true"
            />
            <span className="inline-flex items-center gap-1.5 text-muted">
              <Clock className="h-4 w-4 shrink-0 text-accent" />
              {RECRUITMENT_PERIOD.interviewNote}
            </span>
          </div>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="#form-ung-tuyen" size="lg">
              Điền đơn ứng tuyển ngay
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="#cac-ban" variant="outline" size="lg">
              Tìm hiểu các Ban đang tuyển
            </Button>
          </div>
        </div>

        {/* 3 bước tuyển thành viên */}
        <div className="mt-12">
          <div className="mb-6 text-center">
            <h2 className="text-xl font-bold text-ink sm:text-2xl">
              Quy trình 3 bước gia nhập CLB NDEC
            </h2>
            <p className="mt-1.5 text-sm text-muted">
              Nhanh gọn, minh bạch và luôn có anh chị trong CLB đồng hành hỗ trợ
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {RECRUITMENT_STEPS.map((item, idx) => (
              <Card
                key={item.step}
                className="relative flex flex-col justify-between border-primary-border/70"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-light text-primary">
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

                <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs font-medium text-primary">
                  <span>Thời gian: {item.time}</span>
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

      {/* PHẦN 2: GIỚI THIỆU CÁC BAN ĐANG TUYỂN (2 CỘT MÁY TÍNH, 1 CỘT ĐIỆN THOẠI) */}
      <Section
        id="cac-ban"
        title="Các Ban đang tuyển thành viên"
        subtitle="Chọn một Ban phù hợp nhất với sở thích và định hướng phát triển của bạn. Bạn chưa có nhiều kinh nghiệm cũng đừng lo — chỉ cần tinh thần ham học hỏi!"
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {DEPARTMENTS.map((dept) => {
            const isSelected = values.department === dept.name;
            return (
              <Card
                key={dept.id}
                hoverable
                className={`flex flex-col justify-between ${
                  isSelected
                    ? "border-primary ring-2 ring-primary-border"
                    : ""
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-xs">
                        <DepartmentIcon id={dept.id} />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-ink">
                          {dept.name}
                        </h3>
                        <p className="text-xs font-medium text-accent">
                          {dept.shortTag}
                        </p>
                      </div>
                    </div>

                    {isSelected && <Badge>Đã chọn</Badge>}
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
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-border pt-4">
                  <Button
                    variant={isSelected ? "primary" : "secondary"}
                    size="sm"
                    className="w-full sm:w-auto"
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

      {/* PHẦN 3: BIỂU MẪU (FORM) ĐĂNG KÝ ỨNG TUYỂN */}
      <Section
        id="form-ung-tuyen"
        title="Biểu mẫu đăng ký ứng tuyển"
        subtitle="Điền đầy đủ các thông tin có dấu (*) bên dưới. Đơn của bạn sẽ được gửi trực tiếp tới Ban Nhân sự CLB NDEC."
        className="bg-primary-light/35"
      >
        <div className="mx-auto max-w-3xl">
          {submittedInfo && (
            <div
              role="status"
              aria-live="polite"
              className="mb-6 rounded-2xl border-2 border-primary bg-surface p-6 shadow-md sm:p-8"
            >
              <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary-light text-primary">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <div className="flex-1">
                  <Badge>Gửi đơn thành công</Badge>
                  <h3 className="mt-2 text-xl font-bold text-ink">
                    Cảm ơn {submittedInfo.fullName} đã ứng tuyển vào CLB NDEC!
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    Đơn đăng ký vào{" "}
                    <span className="font-semibold text-primary">
                      {submittedInfo.department}
                    </span>{" "}
                    (Mã hồ sơ:{" "}
                    <span className="font-semibold text-ink">
                      {submittedInfo.applicationId}
                    </span>
                    ) đã được tiếp nhận. CLB sẽ gửi lịch phỏng vấn qua email{" "}
                    <span className="font-semibold text-ink">
                      {submittedInfo.email}
                    </span>{" "}
                    trong thời gian sớm nhất.
                  </p>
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
          )}

          <Card className="p-6 sm:p-8">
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
                    placeholder="Nguyễn Văn A"
                    aria-invalid={Boolean(errors.fullName)}
                    className={getInputClassName(Boolean(errors.fullName))}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.fullName}
                    </p>
                  )}
                </div>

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
                    placeholder="sinhvien@example.edu.vn"
                    aria-invalid={Boolean(errors.email)}
                    className={getInputClassName(Boolean(errors.email))}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Số điện thoại */}
                <div>
                  <label
                    htmlFor="apply-phone"
                    className="mb-1.5 block text-sm font-semibold text-ink"
                  >
                    Số điện thoại <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="apply-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={values.phone}
                    onChange={(e) => handleFieldChange("phone", e.target.value)}
                    placeholder="0912 345 678"
                    aria-invalid={Boolean(errors.phone)}
                    className={getInputClassName(Boolean(errors.phone))}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* Trường / Lớp / Khóa */}
                <div>
                  <label
                    htmlFor="apply-school"
                    className="mb-1.5 block text-sm font-semibold text-ink"
                  >
                    Trường / Lớp / Khóa <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="apply-school"
                    name="schoolClassCohort"
                    type="text"
                    value={values.schoolClassCohort}
                    onChange={(e) =>
                      handleFieldChange("schoolClassCohort", e.target.value)
                    }
                    placeholder="VD: ĐH Kinh tế Quốc dân - K66 - Kinh tế số"
                    aria-invalid={Boolean(errors.schoolClassCohort)}
                    className={getInputClassName(
                      Boolean(errors.schoolClassCohort)
                    )}
                  />
                  {errors.schoolClassCohort && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.schoolClassCohort}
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
                    <option value="">-- Chọn Ban bạn muốn tham gia --</option>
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

              {/* Lý do muốn tham gia CLB */}
              <div>
                <label
                  htmlFor="apply-reason"
                  className="mb-1.5 block text-sm font-semibold text-ink"
                >
                  Lý do muốn tham gia CLB{" "}
                  <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="apply-reason"
                  name="reason"
                  rows={4}
                  value={values.reason}
                  onChange={(e) => handleFieldChange("reason", e.target.value)}
                  placeholder="Chia sẻ ngắn gọn điều khiến bạn hứng thú với CLB NDEC và mong muốn khi tham gia Ban bạn đã chọn..."
                  aria-invalid={Boolean(errors.reason)}
                  className={getInputClassName(Boolean(errors.reason))}
                />
                {errors.reason && (
                  <p className="mt-1.5 text-xs font-medium text-red-600">
                    {errors.reason}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-muted">
                  Thông tin của bạn chỉ được sử dụng cho công tác tuyển thành
                  viên CLB NDEC.
                </p>
                <Button
                  type="submit"
                  size="lg"
                  disabled={isSubmitting}
                  className="w-full shrink-0 sm:w-auto"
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
