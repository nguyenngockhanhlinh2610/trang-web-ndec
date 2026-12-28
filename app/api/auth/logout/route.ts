import { NextResponse } from "next/server";
import { MEMBER_SESSION_COOKIE } from "../_session";

export async function POST() {
  const response = NextResponse.json(
    {
      success: true,
      message: "Đã đăng xuất khỏi Cổng Thành viên CLB NDEC.",
    },
    { status: 200 }
  );

  response.cookies.set(MEMBER_SESSION_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });

  return response;
}
