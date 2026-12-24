import { NextResponse } from "next/server";
import {
  findMemberByMssv,
  toPublicProfile,
} from "@/app/dang-nhap/_components/memberData";
import { getAuthenticatedMssv } from "../_session";

export async function GET() {
  const mssv = await getAuthenticatedMssv();
  if (!mssv) {
    return NextResponse.json({ authenticated: false, member: null }, { status: 200 });
  }

  const account = findMemberByMssv(mssv);
  if (!account) {
    return NextResponse.json({ authenticated: false, member: null }, { status: 200 });
  }

  return NextResponse.json(
    {
      authenticated: true,
      member: toPublicProfile(account),
    },
    { status: 200 }
  );
}
