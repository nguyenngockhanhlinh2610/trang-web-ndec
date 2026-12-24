import { NextResponse } from "next/server";
import {
  ACTIVE_ATTENDANCE_EVENTS,
  findMemberByMssv,
  type AttendanceRecord,
} from "@/app/dang-nhap/_components/memberData";
import { getAuthenticatedMssv } from "@/app/api/auth/_session";

interface AttendancePayload {
  eventCode?: unknown;
  method?: unknown;
}

export async function POST(request: Request) {
  const mssv = await getAuthenticatedMssv();
  if (!mssv) {
    return NextResponse.json(
      {
        success: false,
        message: "Vui lòng đăng nhập bằng MSSV để thực hiện điểm danh sự kiện.",
      },
      { status: 401 }
    );
  }

  const member = findMemberByMssv(mssv);
  if (!member) {
    return NextResponse.json(
      { success: false, message: "Không tìm thấy hồ sơ thành viên CLB." },
      { status: 404 }
    );
  }

  let body: AttendancePayload;
  try {
    body = (await request.json()) as AttendancePayload;
  } catch {
    return NextResponse.json(
      { success: false, message: "Dữ liệu điểm danh không hợp lệ." },
      { status: 400 }
    );
  }

  const rawCode =
    typeof body.eventCode === "string"
      ? body.eventCode.trim().toUpperCase()
      : "";
  const method =
    body.method === "Quét QR Thẻ số" ? "Quét QR Thẻ số" : "Mã phiên sự kiện";

  if (!rawCode) {
    return NextResponse.json(
      {
        success: false,
        message: "Vui lòng nhập mã sự kiện điểm danh (VD: NDEC2026).",
      },
      { status: 400 }
    );
  }

  const matchedEvent = ACTIVE_ATTENDANCE_EVENTS.find(
    (ev) => ev.code === rawCode
  );
  if (!matchedEvent) {
    return NextResponse.json(
      {
        success: false,
        message:
          "Mã sự kiện không khớp với phiên đang mở điểm danh (Thử mã test: NDEC2026 hoặc NDECWORKSHOP).",
      },
      { status: 404 }
    );
  }

  const now = new Date();
  const timeStr = now.toLocaleTimeString("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Ho_Chi_Minh",
  });
  const dateStr = now.toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "Asia/Ho_Chi_Minh",
  });

  const record: AttendanceRecord = {
    id: `ATT-${Date.now().toString(36).toUpperCase().slice(-6)}`,
    eventTitle: matchedEvent.title,
    eventCode: matchedEvent.code,
    date: dateStr,
    checkedInAt: `${timeStr} • ${dateStr}`,
    method,
    status: "Đã điểm danh",
    points: matchedEvent.points,
  };

  // Sẵn sàng đồng bộ trực tiếp sang Form điểm danh của Huy khi có biến môi trường ATTENDANCE_GOOGLE_FORM_URL
  const attendanceWebhook = process.env.ATTENDANCE_GOOGLE_FORM_URL;
  if (attendanceWebhook) {
    try {
      await fetch(attendanceWebhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mssv: member.mssv,
          fullName: member.fullName,
          department: member.department,
          classCode: member.classCode,
          ...record,
        }),
      });
    } catch {
      // Không chặn phản hồi giao diện nếu webhook điểm danh chưa kích hoạt
    }
  }

  return NextResponse.json(
    {
      success: true,
      message: `Điểm danh thành công sự kiện "${matchedEvent.title}" (+${matchedEvent.points} điểm tích cực CLB)!`,
      record,
    },
    { status: 200 }
  );
}
