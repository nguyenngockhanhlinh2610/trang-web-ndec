import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    { message: "API ứng tuyển đã sẵn sàng để triển khai." },
    { status: 200 }
  );
}
