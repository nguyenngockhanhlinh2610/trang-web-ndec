import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import {
  findMemberByStudentId,
  toPublicMemberProfile,
  type PublicMemberProfile,
} from "./membersData";

export const MEMBER_COOKIE_NAME = "ndec_member_session";
export const MEMBER_SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

function getSigningSecret(): string {
  return (
    process.env.MEMBER_AUTH_SECRET?.trim() ||
    process.env.NEWS_ADMIN_SECRET?.trim() ||
    "ndec-member-session-key-v1"
  );
}

function signPayload(payload: string): string {
  return createHmac("sha256", getSigningSecret())
    .update(payload)
    .digest("hex");
}

export function createMemberSessionToken(studentId: string): string {
  const expiresAt =
    Math.floor(Date.now() / 1000) + MEMBER_SESSION_TTL_SECONDS;
  const payload = `${studentId}.${expiresAt}`;
  const signature = signPayload(payload);
  return `${payload}.${signature}`;
}

export function verifyMemberSessionToken(
  token: string | undefined
): string | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;

  const [studentId, expiresRaw, signature] = parts;
  if (!studentId) return null;

  const expiresAt = Number(expiresRaw);
  if (
    !Number.isFinite(expiresAt) ||
    expiresAt < Math.floor(Date.now() / 1000)
  ) {
    return null;
  }

  const expectedSig = signPayload(`${studentId}.${expiresRaw}`);
  const expectedBuf = Buffer.from(expectedSig, "utf-8");
  const actualBuf = Buffer.from(signature, "utf-8");
  if (expectedBuf.length !== actualBuf.length) return null;
  if (!timingSafeEqual(expectedBuf, actualBuf)) return null;

  return studentId;
}

export function isCommunicationsLead(
  member: PublicMemberProfile | null
): boolean {
  if (!member) return false;
  return member.affiliations.some(
    (aff) =>
      aff.department === "Ban Truyền thông" &&
      (aff.role === "Trưởng ban Truyền thông" ||
        aff.role === "Phó ban Truyền thông")
  );
}

export async function getCurrentMember(): Promise<PublicMemberProfile | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(MEMBER_COOKIE_NAME)?.value;
  const studentId = verifyMemberSessionToken(token);
  if (!studentId) return null;

  const member = findMemberByStudentId(studentId);
  if (!member) return null;

  return toPublicMemberProfile(member);
}
