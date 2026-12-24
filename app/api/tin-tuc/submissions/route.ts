import { NextResponse } from "next/server";
import { getCurrentMember } from "@/app/api/member-auth/session";
import { NEWS_CATEGORIES, type NewsCategory } from "@/content/posts";
import { canModerateNews } from "@/content/posts/adminAuth";
import {
  createMemberSubmission,
  readSubmissions,
} from "@/content/posts/submissions";

function buildAutoSummary(paragraphs: string[]): string {
  const joined = paragraphs.join(" ").trim();
  if (joined.length <= 160) return joined;
  return `${joined.slice(0, 157).trimEnd()}...`;
}

export async function GET() {
  const [canModerate, member] = await Promise.all([
    canModerateNews(),
    getCurrentMember(),
  ]);

  if (!canModerate && !member) {
    return NextResponse.json(
      { error: "Vui lòng đăng nhập để xem danh sách bài viết." },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  const all = await readSubmissions();
  const submissions = canModerate
    ? all
    : all.filter((item) => item.authorStudentId === member?.studentId);

  return NextResponse.json(
    { submissions },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(request: Request) {
  const member = await getCurrentMember();
  if (!member) {
    return NextResponse.json(
      {
        error:
          "Bạn cần đăng nhập tài khoản thành viên CLB NDEC để đăng bài.",
      },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const body = (await request.json().catch(() => ({}))) as {
      title?: unknown;
      category?: unknown;
      summary?: unknown;
      content?: unknown;
      tags?: unknown;
      coverImage?: unknown;
      coverAlt?: unknown;
    };

    const title = typeof body.title === "string" ? body.title.trim() : "";
    const rawContent =
      typeof body.content === "string" ? body.content.trim() : "";
    const rawSummary =
      typeof body.summary === "string" ? body.summary.trim() : "";

    if (!title || !rawContent) {
      return NextResponse.json(
        { error: "Vui lòng nhập đầy đủ tiêu đề và nội dung bài viết." },
        { status: 400 }
      );
    }

    if (
      title.length > 200 ||
      rawSummary.length > 500 ||
      rawContent.length > 20_000
    ) {
      return NextResponse.json(
        {
          error:
            "Độ dài tiêu đề, tóm tắt hoặc nội dung vượt quá giới hạn cho phép.",
        },
        { status: 400 }
      );
    }

    const paragraphs = rawContent
      .split(/\n+/)
      .map((p) => p.trim())
      .filter(Boolean);

    if (paragraphs.length === 0) {
      return NextResponse.json(
        { error: "Nội dung bài viết không được để trống." },
        { status: 400 }
      );
    }

    const category: NewsCategory = NEWS_CATEGORIES.includes(
      body.category as NewsCategory
    )
      ? (body.category as NewsCategory)
      : "Hoạt động CLB";

    const tags =
      typeof body.tags === "string"
        ? body.tags
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean)
            .slice(0, 8)
        : undefined;

    const primaryAffiliation = member.affiliations[0];
    const authorRole = primaryAffiliation
      ? `${primaryAffiliation.role} • ${primaryAffiliation.department}`
      : `Thành viên CLB • ${member.className}`;

    const submission = await createMemberSubmission({
      title,
      category,
      summary: rawSummary || buildAutoSummary(paragraphs),
      content: paragraphs,
      tags,
      coverImage:
        typeof body.coverImage === "string" ? body.coverImage : undefined,
      coverAlt: typeof body.coverAlt === "string" ? body.coverAlt : undefined,
      author: member.name,
      authorRole,
      authorStudentId: member.studentId,
    });

    return NextResponse.json(
      {
        submission,
        message:
          "Đã gửi bài viết thành công! Bài viết đang chờ Admin kiểm duyệt trước khi hiển thị công khai.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Không thể gửi bài viết lúc này. Vui lòng thử lại." },
      { status: 500 }
    );
  }
}
