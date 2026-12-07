import { NextResponse } from "next/server";

const VALID_DEPARTMENTS = [
  "Ban Chuyên môn",
  "Ban Truyền thông",
  "Ban Sự kiện",
  "Ban Đối ngoại",
] as const;

type DepartmentName = (typeof VALID_DEPARTMENTS)[number];

interface ApplyPayload {
  fullName?: unknown;
  email?: unknown;
  phone?: unknown;
  schoolClassCohort?: unknown;
  department?: unknown;
  profileLink?: unknown;
  reason?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^(0|\+84)[0-9]{8,10}$/;

function normalizeString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  let body: ApplyPayload;

  try {
    body = (await request.json()) as ApplyPayload;
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Dữ liệu gửi lên không đúng định dạng JSON.",
      },
      { status: 400 }
    );
  }

  const fullName = normalizeString(body.fullName);
  const email = normalizeString(body.email);
  const phone = normalizeString(body.phone);
  const schoolClassCohort = normalizeString(body.schoolClassCohort);
  const department = normalizeString(body.department);
  const profileLink = normalizeString(body.profileLink);
  const reason = normalizeString(body.reason);

  const errors: Record<string, string> = {};

  if (!fullName) {
    errors.fullName = "Vui lòng nhập họ và tên của bạn.";
  } else if (fullName.length < 2) {
    errors.fullName = "Họ và tên cần có ít nhất 2 ký tự.";
  }

  if (!email) {
    errors.email = "Vui lòng nhập địa chỉ email.";
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = "Địa chỉ email không đúng định dạng (ví dụ: ten@email.com).";
  }

  const compactPhone = phone.replace(/[\s.-]/g, "");
  if (!phone) {
    errors.phone = "Vui lòng nhập số điện thoại liên hệ.";
  } else if (!PHONE_REGEX.test(compactPhone)) {
    errors.phone = "Số điện thoại chưa hợp lệ (ví dụ: 0912345678).";
  }

  if (!schoolClassCohort) {
    errors.schoolClassCohort = "Vui lòng nhập Trường / Lớp / Khóa của bạn.";
  }

  if (!department) {
    errors.department = "Vui lòng chọn Ban bạn muốn tham gia.";
  } else if (!VALID_DEPARTMENTS.includes(department as DepartmentName)) {
    errors.department = "Ban bạn chọn không nằm trong danh sách đang tuyển.";
  }

  if (profileLink && !/^(https?:\/\/|www\.|fb\.com|facebook\.com)/i.test(profileLink)) {
    errors.profileLink =
      "Đường dẫn nên bắt đầu bằng https:// hoặc link Facebook/CV hợp lệ.";
  }

  if (!reason) {
    errors.reason = "Vui lòng chia sẻ lý do bạn muốn tham gia CLB NDEC.";
  } else if (reason.length < 15) {
    errors.reason = "Hãy viết thêm một chút nhé (tối thiểu 15 ký tự).";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      {
        success: false,
        message: "Vui lòng kiểm tra lại các thông tin còn thiếu hoặc chưa hợp lệ.",
        errors,
      },
      { status: 400 }
    );
  }

  const submittedAt = new Date().toISOString();
  const applicationId = `NDEC-${Date.now().toString(36).toUpperCase()}`;

  return NextResponse.json(
    {
      success: true,
      message:
        "Gửi đơn ứng tuyển thành công! Cảm ơn bạn đã đăng ký tham gia Câu lạc bộ NDEC.",
      applicationId,
      submittedAt,
      data: {
        fullName,
        email,
        phone: compactPhone,
        schoolClassCohort,
        department,
        profileLink,
        reason,
      },
    },
    { status: 200 }
  );
}
