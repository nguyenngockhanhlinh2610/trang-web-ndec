import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  findMemberByStudentId,
  toPublicMemberProfile,
} from "./membersData";

const MEMBER_COOKIE_NAME = "ndec_member_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days
const MAX_FAILED_ATTEMPTS = 8;
const WINDOW_MS = 15 * 60 * 1000;
const loginAttempts = new Map<string, { count: number; resetAt: number }>();

function getSigningSecret(): string {
  return (
    process.env.MEMBER_AUTH_SECRET?.trim() ||
    process.env.NEWS_ADMIN_SECRET?.trim() ||
    "ndec-member-session-key-v1"
  );
}

function normalizeDob(raw: string): string | null {
  const cleaned = raw.trim();
  if (!cleaned) return null;

  // DD/MM/YYYY or D/M/YYYY or DD-MM-YYYY
  const dmyMatch = cleaned.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})$/);
  if (dmyMatch) {
    const day = dmyMatch[1].padStart(2, "0");
    const month = dmyMatch[2].padStart(2, "0");
    const year = dmyMatch[3];
    return `${day}/${month}/${year}`;
  }

  // YYYY-MM-DD (HTML date input format)
  const ymdMatch = cleaned.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (ymdMatch) {
    const year = ymdMatch[1];
    const month = ymdMatch[2].padStart(2, "0");
    const day = ymdMatch[3].padStart(2, "0");
    return `${day}/${month}/${year}`;
  }

  // DDMMYYYY (8 digits)
  const compactMatch = cleaned.match(/^(\d{2})(\d{2})(\d{4})$/);
  if (compactMatch) {
    return `${compactMatch[1]}/${compactMatch[2]}/${compactMatch[3]}`;
  }

  return null;
}

function extractDobFromPassword(rawPassword: string): string | null {
  const trimmed = rawPassword.trim();
  const match = trimmed.match(/^ndec@(.+)$/i);
  if (!match) return null;
  return normalizeDob(match[1]);
}

function signPayload(payload: string): string {
  return createHmac("sha256", getSigningSecret())
    .update(payload)
    .digest("hex");
}

function createMemberSessionToken(studentId: string): string {
  const expiresAt = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const payload = `${studentId}.${expiresAt}`;
  const signature = signPayload(payload);
  return `${payload}.${signature}`;
}

function verifyMemberSessionToken(token: string | undefined): string | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;

  const [studentId, expiresRaw, signature] = parts;
  if (!studentId) return null;

  const expiresAt = Number(expiresRaw);
  if (!Number.isFinite(expiresAt) || expiresAt < Math.floor(Date.now() / 1000)) {
    return null;
  }

  const expectedSig = signPayload(`${studentId}.${expiresRaw}`);
  const expectedBuf = Buffer.from(expectedSig, "utf-8");
  const actualBuf = Buffer.from(signature, "utf-8");
  if (expectedBuf.length !== actualBuf.length) return null;
  if (!timingSafeEqual(expectedBuf, actualBuf)) return null;

  return studentId;
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry || now >= entry.resetAt) {
    return { allowed: true, retryAfterSec: 0 };
  }
  if (entry.count >= MAX_FAILED_ATTEMPTS) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
    };
  }
  return { allowed: true, retryAfterSec: 0 };
}

function recordFailedAttempt(ip: string): void {
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry || now >= entry.resetAt) {
    loginAttempts.set(ip, { count: 1, resetAt: now + WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get(MEMBER_COOKIE_NAME)?.value;
  const studentId = verifyMemberSessionToken(token);

  if (!studentId) {
    return NextResponse.json(
      { authenticated: false },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  const member = findMemberByStudentId(studentId);
  if (!member) {
    return NextResponse.json(
      { authenticated: false },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  return NextResponse.json(
    { authenticated: true, member: toPublicMemberProfile(member) },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(request: Request) {
  const clientIp = getClientIp(request);
  const rateLimit = checkRateLimit(clientIp);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        error:
          "Bạn đã nhập sai quá nhiều lần. Vui lòng thử lại sau ít phút.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rateLimit.retryAfterSec),
          "Cache-Control": "no-store",
        },
      }
    );
  }

  try {
    const body = (await request.json().catch(() => ({}))) as {
      studentId?: unknown;
      password?: unknown;
    };

    const studentId =
      typeof body.studentId === "string" ? body.studentId.trim() : "";
    const rawPassword = typeof body.password === "string" ? body.password : "";
    const normalizedDob = extractDobFromPassword(rawPassword);

    if (!studentId || !rawPassword.trim()) {
      return NextResponse.json(
        { error: "Vui lòng nhập đầy đủ MSSV và mật khẩu." },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    const member = findMemberByStudentId(studentId);
    if (!member) {
      recordFailedAttempt(clientIp);
      return NextResponse.json(
        { error: "MSSV không có trong danh sách thành viên CLB NDEC." },
        { status: 401, headers: { "Cache-Control": "no-store" } }
      );
    }

    if (!member.dob) {
      return NextResponse.json(
        {
          error:
            "Tài khoản của bạn chưa có thông tin ngày sinh trong danh sách CLB. Vui lòng liên hệ Ban Chủ nhiệm để được cập nhật.",
        },
        { status: 403, headers: { "Cache-Control": "no-store" } }
      );
    }

    if (!normalizedDob || normalizedDob !== member.dob) {
      recordFailedAttempt(clientIp);
      return NextResponse.json(
        {
          error:
            "Mật khẩu không chính xác. Vui lòng nhập theo dạng ndec@DDMMYYYY.",
        },
        { status: 401, headers: { "Cache-Control": "no-store" } }
      );
    }

    loginAttempts.delete(clientIp);
    const token = createMemberSessionToken(member.studentId);
    const response = NextResponse.json(
      { authenticated: true, member: toPublicMemberProfile(member) },
      { headers: { "Cache-Control": "no-store" } }
    );

    response.cookies.set(MEMBER_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: SESSION_TTL_SECONDS,
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: "Không thể xử lý đăng nhập lúc này. Vui lòng thử lại." },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json(
    { authenticated: false },
    { headers: { "Cache-Control": "no-store" } }
  );
  response.cookies.set(MEMBER_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return response;
}
