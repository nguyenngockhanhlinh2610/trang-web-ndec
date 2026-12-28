import { NextResponse } from "next/server";
import {
  findMemberByMssv,
  toPublicProfile,
} from "@/app/dang-nhap/_components/memberData";
import {
  MEMBER_SESSION_COOKIE,
  createSessionToken,
} from "../_session";

interface LoginPayload {
  mssv?: unknown;
  password?: unknown;
}

const MSSV_REGEX = /^\d{10}$/;

export async function POST(request: Request) {
  let body: LoginPayload;

  try {
    body = (await request.json()) as LoginPayload;
  } catch {
    return NextResponse.json(
      { success: false, message: "Dữ liệu đăng nhập không hợp lệ." },
      { status: 400 }
    );
  }

  const mssv = typeof body.mssv === "string" ? body.mssv.trim().replace(/\s+/g, "") : "";
  const password = typeof body.password === "string" ? body.password.trim() : "";

  if (!mssv || !MSSV_REGEX.test(mssv)) {
    return NextResponse.json(
      {
        success: false,
        message: "MSSV phải gồm đúng 10 chữ số (VD: 2500012345).",
      },
      { status: 400 }
    );
  }

  if (!password) {
    return NextResponse.json(
      {
        success: false,
        message: "Vui lòng nhập mật khẩu (mặc định: ndec@ngaythangnamsinh).",
      },
      { status: 400 }
    );
  }

  const account = findMemberByMssv(mssv);
  if (!account || account.defaultPassword.toLowerCase() !== password.toLowerCase()) {
    return NextResponse.json(
      {
        success: false,
        message:
          "MSSV hoặc mật khẩu chưa chính xác. Vui lòng kiểm tra lại (mật khẩu mặc định có dạng ndec@ddmmyyyy).",
      },
      { status: 401 }
    );
  }

  const token = createSessionToken(account.mssv);
  const response = NextResponse.json(
    {
      success: true,
      message: `Chào mừng ${account.fullName} quay trở lại Cổng Thành viên CLB NDEC!`,
      member: toPublicProfile(account),
    },
    { status: 200 }
  );

  response.cookies.set(MEMBER_SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  return response;
}
