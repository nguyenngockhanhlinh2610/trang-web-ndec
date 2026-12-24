import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import {
  getCurrentMember,
  isCommunicationsLead,
} from "@/app/api/member-auth/session";

export const ADMIN_COOKIE_NAME = "ndec_news_admin";
const SESSION_TTL_SECONDS = 60 * 60 * 24; // 24 hours

function getAdminPassword(): string {
  return process.env.NEWS_ADMIN_PASSWORD?.trim() || "ndec-admin-2026";
}

function getSigningSecret(): string {
  return (
    process.env.NEWS_ADMIN_SECRET?.trim() ||
    process.env.NEWS_ADMIN_PASSWORD?.trim() ||
    "ndec-news-admin-local-secret"
  );
}

function signPayload(payload: string): string {
  return createHmac("sha256", getSigningSecret())
    .update(payload)
    .digest("hex");
}

export function verifyAdminPassword(inputPassword: string): boolean {
  const expected = Buffer.from(getAdminPassword(), "utf-8");
  const actual = Buffer.from(inputPassword.trim(), "utf-8");
  if (expected.length !== actual.length) return false;
  return timingSafeEqual(expected, actual);
}

export function createAdminSessionToken(): string {
  const expiresAt = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const payload = `admin.${expiresAt}`;
  const signature = signPayload(payload);
  return `${payload}.${signature}`;
}

export function verifyAdminSessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;

  const [role, expiresRaw, signature] = parts;
  if (role !== "admin") return false;

  const expiresAt = Number(expiresRaw);
  if (!Number.isFinite(expiresAt) || expiresAt < Math.floor(Date.now() / 1000)) {
    return false;
  }

  const expectedSig = signPayload(`${role}.${expiresRaw}`);
  const expectedBuf = Buffer.from(expectedSig, "utf-8");
  const actualBuf = Buffer.from(signature, "utf-8");
  if (expectedBuf.length !== actualBuf.length) return false;

  return timingSafeEqual(expectedBuf, actualBuf);
}

export async function isNewsAdmin(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminSessionToken(token);
}

export async function canModerateNews(): Promise<boolean> {
  if (await isNewsAdmin()) return true;
  const member = await getCurrentMember();
  return isCommunicationsLead(member);
}
