import { randomUUID } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { getCurrentMember } from "@/app/api/member-auth/session";
import { isNewsAdmin } from "@/content/posts/adminAuth";

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB
const MIME_TO_EXT: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};

export async function POST(request: Request) {
  const [member, isAdmin] = await Promise.all([
    getCurrentMember(),
    isNewsAdmin(),
  ]);

  if (!member && !isAdmin) {
    return NextResponse.json(
      { error: "Vui lòng đăng nhập thành viên CLB để tải ảnh lên." },
      { status: 401 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Không tìm thấy tệp hình ảnh hợp lệ." },
        { status: 400 }
      );
    }

    const ext = MIME_TO_EXT[file.type];
    if (!ext) {
      return NextResponse.json(
        {
          error:
            "Chỉ hỗ trợ định dạng ảnh JPG, PNG, WebP hoặc GIF.",
        },
        { status: 400 }
      );
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json(
        { error: "Dung lượng ảnh tối đa 5MB." },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const fileName = `${Date.now()}-${randomUUID().slice(0, 8)}.${ext}`;
    const uploadDir = path.join(
      process.cwd(),
      "public",
      "images",
      "tin-tuc",
      "uploads"
    );

    await fs.mkdir(uploadDir, { recursive: true });
    await fs.writeFile(path.join(uploadDir, fileName), buffer);

    return NextResponse.json({
      url: `/images/tin-tuc/uploads/${fileName}`,
    });
  } catch {
    return NextResponse.json(
      { error: "Không thể tải ảnh lên lúc này. Vui lòng thử lại." },
      { status: 500 }
    );
  }
}
