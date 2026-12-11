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
const DEFAULT_RECEIVER_EMAIL = "2500011610@nttu.edu.vn";

function normalizeString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

interface ApplicationRecord {
  applicationId: string;
  submittedAt: string;
  fullName: string;
  email: string;
  phone: string;
  schoolClassCohort: string;
  department: string;
  profileLink: string;
  reason: string;
}

async function sendViaWeb3Forms(
  accessKey: string,
  data: ApplicationRecord
): Promise<boolean> {
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key: accessKey,
      subject: `[NDEC] Đơn ứng tuyển mới - ${data.fullName} (${data.department})`,
      from_name: "Cổng Ứng Tuyển CLB NDEC",
      replyto: data.email,
      "Mã đơn": data.applicationId,
      "Họ và tên": data.fullName,
      Email: data.email,
      "Số điện thoại": data.phone,
      "Trường / Lớp / Khóa": data.schoolClassCohort,
      "Ban ứng tuyển": data.department,
      "Link Facebook / CV": data.profileLink || "Không cung cấp",
      "Lý do tham gia": data.reason,
      "Thời gian gửi": data.submittedAt,
    }),
  });

  if (!response.ok) return false;
  const result = (await response.json()) as { success?: boolean };
  return Boolean(result.success);
}

async function sendViaResend(
  apiKey: string,
  receiverEmail: string,
  data: ApplicationRecord
): Promise<boolean> {
  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0f172a;">
      <h2 style="color: #1d4ed8;">Đơn ứng tuyển thành viên CLB NDEC mới</h2>
      <p><strong>Mã đơn:</strong> ${escapeHtml(data.applicationId)}</p>
      <p><strong>Thời gian gửi:</strong> ${escapeHtml(data.submittedAt)}</p>
      <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
      <p><strong>Họ và tên:</strong> ${escapeHtml(data.fullName)}</p>
      <p><strong>Email ứng viên:</strong> ${escapeHtml(data.email)}</p>
      <p><strong>Số điện thoại:</strong> ${escapeHtml(data.phone)}</p>
      <p><strong>Trường / Lớp / Khóa:</strong> ${escapeHtml(data.schoolClassCohort)}</p>
      <p><strong>Ban ứng tuyển:</strong> ${escapeHtml(data.department)}</p>
      <p><strong>Link Facebook / CV:</strong> ${escapeHtml(data.profileLink || "Không cung cấp")}</p>
      <p><strong>Lý do muốn tham gia CLB:</strong></p>
      <p style="background: #f8fafc; padding: 12px; border-radius: 8px; white-space: pre-line;">${escapeHtml(data.reason)}</p>
    </div>
  `;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.RESEND_FROM_EMAIL || "CLB NDEC <onboarding@resend.dev>",
      to: [receiverEmail],
      reply_to: data.email,
      subject: `[NDEC] Đơn ứng tuyển mới - ${data.fullName} (${data.department})`,
      html,
    }),
  });

  return response.ok;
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

  if (
    profileLink &&
    !/^(https?:\/\/|www\.|fb\.com|facebook\.com)/i.test(profileLink)
  ) {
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

  const submittedAt = new Date().toLocaleString("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
  });
  const applicationId = `NDEC-${Date.now().toString(36).toUpperCase()}`;
  const receiverEmail =
    process.env.APPLY_RECEIVER_EMAIL || DEFAULT_RECEIVER_EMAIL;

  const record: ApplicationRecord = {
    applicationId,
    submittedAt,
    fullName,
    email,
    phone: compactPhone,
    schoolClassCohort,
    department,
    profileLink,
    reason,
  };

  const web3formsKey = process.env.WEB3FORMS_ACCESS_KEY;
  const resendKey = process.env.RESEND_API_KEY;

  if (!web3formsKey && !resendKey) {
    return NextResponse.json(
      {
        success: false,
        message:
          "Hệ thống gửi email chưa được cấu hình khóa API (WEB3FORMS_ACCESS_KEY hoặc RESEND_API_KEY). Vui lòng liên hệ Ban Quản trị CLB.",
      },
      { status: 503 }
    );
  }

  try {
    const sent = web3formsKey
      ? await sendViaWeb3Forms(web3formsKey, record)
      : await sendViaResend(resendKey!, receiverEmail, record);

    if (!sent) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Không thể gửi email đơn ứng tuyển lúc này. Vui lòng thử lại sau ít phút.",
        },
        { status: 502 }
      );
    }
  } catch {
    return NextResponse.json(
      {
        success: false,
        message:
          "Có lỗi kết nối khi gửi đơn ứng tuyển. Vui lòng thử lại sau ít phút.",
      },
      { status: 502 }
    );
  }

  return NextResponse.json(
    {
      success: true,
      message:
        "Gửi đơn ứng tuyển thành công! Thông tin của bạn đã được chuyển về email Ban Nhân sự CLB NDEC.",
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
