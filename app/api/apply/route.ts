import { NextResponse } from "next/server";
import { detectCohortFromMssv } from "@/app/ung-tuyen/_components/recruitmentData";

const VALID_DEPARTMENTS = [
  "Ban Truyền thông",
  "Ban Học thuật",
  "Ban Sự kiện",
] as const;

type DepartmentName = (typeof VALID_DEPARTMENTS)[number];

interface ApplyPayload {
  fullName?: unknown;
  mssv?: unknown;
  faculty?: unknown;
  majorClass?: unknown;
  studentYear?: unknown;
  email?: unknown;
  phone?: unknown;
  department?: unknown;
  competitionInterest?: unknown;
  selfIntro?: unknown;
  profileLink?: unknown;
  reason?: unknown;
  joinedZalo?: unknown;
  followedFanpage?: unknown;
}

const MSSV_REGEX = /^\d{10}$/;
const PHONE_REGEX = /^0\d{9}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Form Google chính thức quản lý đơn ứng tuyển CLB NDEC (https://forms.gle/apBB5ertXMA1fv3L8)
const GOOGLE_FORM_ACTION_URL =
  process.env.APPLY_GOOGLE_FORM_URL ||
  "https://docs.google.com/forms/d/e/1FAIpQLScOiUrelD4RaPLZrgugcaHgfRIvPO8HAEAvLMP2wCiPOdB01g/formResponse";

const GOOGLE_FORM_ENTRIES = {
  fullName: "entry.431760986",
  mssv: "entry.1212994965",
  faculty: "entry.1276855167",
  major: "entry.848904256",
  studentYear: "entry.1100446401",
  selfIntro: "entry.477709553",
  competitionInterest: "entry.809941591",
  reason: "entry.1431754333",
  email: "entry.1295845081",
  zaloPhone: "entry.804703281",
  joinedZalo: "entry.697257575",
  followedFanpage: "entry.954824604",
} as const;

const STANDARD_GOOGLE_YEARS = new Set([
  "Sinh viên năm 1",
  "Sinh viên năm 2",
  "Sinh viên năm 3",
]);

function normalizeString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

interface ApplicationRecord {
  applicationId: string;
  submittedAt: string;
  fullName: string;
  mssv: string;
  cohortLabel: string;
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

async function submitToGoogleForm(data: ApplicationRecord): Promise<boolean> {
  const formBody = new URLSearchParams();
  formBody.append(GOOGLE_FORM_ENTRIES.fullName, data.fullName);
  formBody.append(GOOGLE_FORM_ENTRIES.mssv, data.mssv);
  formBody.append(GOOGLE_FORM_ENTRIES.faculty, data.faculty);
  formBody.append(
    GOOGLE_FORM_ENTRIES.major,
    `${data.majorClass} (${data.cohortLabel})`
  );

  if (STANDARD_GOOGLE_YEARS.has(data.studentYear)) {
    formBody.append(GOOGLE_FORM_ENTRIES.studentYear, data.studentYear);
  } else {
    formBody.append(GOOGLE_FORM_ENTRIES.studentYear, "__other_option__");
    formBody.append(
      `${GOOGLE_FORM_ENTRIES.studentYear}.other_option_response`,
      data.studentYear
    );
  }

  const enrichedIntro = [
    `[Mã hồ sơ: ${data.applicationId}] [Ban đăng ký: ${data.department}]`,
    data.selfIntro,
    data.profileLink ? `Link Facebook/CV: ${data.profileLink}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  formBody.append(GOOGLE_FORM_ENTRIES.selfIntro, enrichedIntro);

  if (data.competitionInterest) {
    formBody.append(
      GOOGLE_FORM_ENTRIES.competitionInterest,
      data.competitionInterest
    );
  }

  formBody.append(GOOGLE_FORM_ENTRIES.reason, data.reason);
  formBody.append(GOOGLE_FORM_ENTRIES.email, data.email);
  formBody.append(GOOGLE_FORM_ENTRIES.zaloPhone, data.phone);
  formBody.append(
    GOOGLE_FORM_ENTRIES.joinedZalo,
    data.joinedZalo === "Đã tham gia" ? "Đã tham gia" : "Chưa tham gia"
  );
  formBody.append(
    GOOGLE_FORM_ENTRIES.followedFanpage,
    data.followedFanpage === "Đã follow" ? "Đã follow" : "Chưa follow"
  );

  const response = await fetch(GOOGLE_FORM_ACTION_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
    },
    body: formBody.toString(),
    redirect: "manual",
  });

  // Google Forms trả về 200 (trang xác nhận) hoặc 302/303 khi nhận bản ghi hợp lệ
  return response.status >= 200 && response.status < 400;
}

async function sendOptionalWebhookBackup(data: ApplicationRecord): Promise<void> {
  const web3formsKey = process.env.WEB3FORMS_ACCESS_KEY;
  if (!web3formsKey) return;

  try {
    await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: web3formsKey,
        subject: `[NDEC] Đơn ứng tuyển mới - ${data.fullName} (${data.mssv} - ${data.department})`,
        from_name: "Cổng Ứng Tuyển CLB NDEC",
        replyto: data.email,
        "Mã hồ sơ": data.applicationId,
        "Họ và tên": data.fullName,
        MSSV: data.mssv,
        Khóa: data.cohortLabel,
        Khoa: data.faculty,
        "Ngành / Lớp": data.majorClass,
        "Năm học": data.studentYear,
        "Ban ứng tuyển": data.department,
        Email: data.email,
        "SĐT / Zalo": data.phone,
        "Giới thiệu bản thân": data.selfIntro,
        "Lý do tham gia": data.reason,
        "Thời gian gửi": data.submittedAt,
      }),
    });
  } catch {
    // Email backup không làm gián đoạn luồng đồng bộ Google Form chính
  }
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
  const mssv = normalizeString(body.mssv).replace(/\s+/g, "");
  const faculty = normalizeString(body.faculty);
  const majorClass = normalizeString(body.majorClass);
  const email = normalizeString(body.email);
  const compactPhone = normalizeString(body.phone).replace(/[\s.-]/g, "");
  const department = normalizeString(body.department);
  const competitionInterest = normalizeString(body.competitionInterest);
  const selfIntro = normalizeString(body.selfIntro);
  const profileLink = normalizeString(body.profileLink);
  const reason = normalizeString(body.reason);
  const joinedZalo = normalizeString(body.joinedZalo) || "Chưa tham gia";
  const followedFanpage =
    normalizeString(body.followedFanpage) || "Chưa follow";

  const detected = detectCohortFromMssv(mssv);
  const studentYear =
    normalizeString(body.studentYear) ||
    detected?.googleFormYearOption ||
    "Sinh viên năm 1";
  const cohortLabel = detected?.cohortLabel || "NTTU";

  const errors: Record<string, string> = {};

  if (!fullName) {
    errors.fullName = "Vui lòng nhập họ và tên của bạn.";
  } else if (fullName.length < 2) {
    errors.fullName = "Họ và tên cần có ít nhất 2 ký tự.";
  }

  if (!mssv) {
    errors.mssv = "Vui lòng nhập Mã số sinh viên (10 chữ số).";
  } else if (!MSSV_REGEX.test(mssv)) {
    errors.mssv = "MSSV Trường ĐH Nguyễn Tất Thành phải gồm đúng 10 chữ số (VD: 2500012345).";
  }

  if (!faculty) {
    errors.faculty = "Vui lòng nhập Khoa bạn đang theo học (VD: Khoa Quản trị Kinh doanh).";
  }

  if (!majorClass) {
    errors.majorClass = "Vui lòng nhập Ngành học / Lớp (VD: Kinh tế số - 25DKTS1A).";
  }

  if (!email) {
    errors.email = "Vui lòng nhập địa chỉ email.";
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = "Địa chỉ email chưa đúng định dạng (VD: 2500012345@nttu.edu.vn).";
  }

  if (!compactPhone) {
    errors.phone = "Vui lòng nhập số điện thoại / Zalo (10 chữ số).";
  } else if (!PHONE_REGEX.test(compactPhone)) {
    errors.phone = "Số điện thoại phải gồm đúng 10 chữ số, bắt đầu bằng số 0 (VD: 0912345678).";
  }

  if (!department) {
    errors.department = "Vui lòng chọn 1 trong 3 Ban bạn muốn ứng tuyển.";
  } else if (!VALID_DEPARTMENTS.includes(department as DepartmentName)) {
    errors.department = "Ban bạn chọn không hợp lệ (Ban Truyền thông, Ban Học thuật, Ban Sự kiện).";
  }

  if (!selfIntro) {
    errors.selfIntro = "Vui lòng giới thiệu ngắn gọn về bản thân bạn.";
  }

  if (
    profileLink &&
    !/^(https?:\/\/|www\.|fb\.com|facebook\.com)/i.test(profileLink)
  ) {
    errors.profileLink =
      "Đường dẫn nên bắt đầu bằng https:// hoặc link Facebook/CV hợp lệ.";
  }

  if (!reason) {
    errors.reason = "Vui lòng chia sẻ lý do bạn muốn tham gia CLB Kinh tế Số NDEC.";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      {
        success: false,
        message: "Vui lòng kiểm tra lại các thông tin còn thiếu hoặc chưa đúng định dạng.",
        errors,
      },
      { status: 400 }
    );
  }

  const submittedAt = new Date().toLocaleString("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
  });
  const applicationId = `NDEC-${cohortLabel}-${Date.now().toString(36).toUpperCase().slice(-5)}`;

  const record: ApplicationRecord = {
    applicationId,
    submittedAt,
    fullName,
    mssv,
    cohortLabel,
    faculty,
    majorClass,
    studentYear,
    email,
    phone: compactPhone,
    department,
    competitionInterest,
    selfIntro,
    profileLink,
    reason,
    joinedZalo,
    followedFanpage,
  };

  let syncedToGoogleForm = false;
  try {
    syncedToGoogleForm = await submitToGoogleForm(record);
  } catch {
    syncedToGoogleForm = false;
  }

  if (!syncedToGoogleForm) {
    return NextResponse.json(
      {
        success: false,
        message:
          "Không thể đồng bộ đơn ứng tuyển về Google Form/Sheet của CLB lúc này. Vui lòng thử lại sau ít giây.",
      },
      { status: 502 }
    );
  }

  await sendOptionalWebhookBackup(record);

  return NextResponse.json(
    {
      success: true,
      syncedToGoogleForm: true,
      message:
        "Gửi đơn ứng tuyển thành công! Dữ liệu đã được lưu tự động vào bảng tổng hợp Google Form/Sheet của CLB Kinh tế Số NDEC.",
      applicationId,
      submittedAt,
      data: {
        fullName,
        mssv,
        cohortLabel,
        studentYear,
        faculty,
        majorClass,
        email,
        phone: compactPhone,
        department,
      },
    },
    { status: 200 }
  );
}
