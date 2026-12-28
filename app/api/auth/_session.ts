import crypto from "node:crypto";
import { cookies } from "next/headers";

export const MEMBER_SESSION_COOKIE = "ndec_member_session";

const SESSION_SECRET =
  process.env.NDEC_SESSION_SECRET || "ndec-nttu-member-portal-secret-2026";

function signValue(payload: string): string {
  return crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(payload)
    .digest("hex");
}

export function createSessionToken(mssv: string): string {
  const issuedAt = Date.now().toString();
  const raw = `${mssv}.${issuedAt}`;
  const sig = signValue(raw);
  return `${raw}.${sig}`;
}

export function verifySessionToken(token: string | undefined): string | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const [mssv, issuedAt, sig] = parts;
  if (!/^\d{10}$/.test(mssv)) return null;

  const expected = signValue(`${mssv}.${issuedAt}`);
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return null;

  return mssv;
}

export async function getAuthenticatedMssv(): Promise<string | null> {
  const store = await cookies();
  const token = store.get(MEMBER_SESSION_COOKIE)?.value;
  return verifySessionToken(token);
}
