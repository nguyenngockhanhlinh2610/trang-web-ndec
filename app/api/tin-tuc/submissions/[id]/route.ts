import { NextResponse } from "next/server";
import { getCurrentMember } from "@/app/api/member-auth/session";
import { canModerateNews } from "@/content/posts/adminAuth";
import {
  approveMemberSubmission,
  deleteMemberSubmission,
  readSubmissions,
  rejectMemberSubmission,
} from "@/content/posts/submissions";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: Request, { params }: RouteParams) {
  if (!(await canModerateNews())) {
    return NextResponse.json(
      {
        error:
          "Chỉ Admin hoặc Trưởng/Phó Ban Truyền thông mới có quyền kiểm duyệt bài viết.",
      },
      { status: 401 }
    );
  }

  const { id } = await params;
  const body = (await request.json().catch(() => ({}))) as {
    action?: unknown;
    rejectionNote?: unknown;
  };

  if (body.action === "approve") {
    const result = await approveMemberSubmission(id);
    if (!result) {
      return NextResponse.json(
        { error: "Không tìm thấy bài viết chờ duyệt hợp lệ." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      submission: result.submission,
      publishedPost: result.publishedPost,
      message: `Đã duyệt và đăng bài "${result.publishedPost.title}" lên trang Tin tức.`,
    });
  }

  if (body.action === "reject") {
    const note =
      typeof body.rejectionNote === "string" ? body.rejectionNote : undefined;
    const updated = await rejectMemberSubmission(id, note);
    if (!updated) {
      return NextResponse.json(
        { error: "Không tìm thấy bài viết chờ duyệt hợp lệ." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      submission: updated,
      message: `Đã từ chối bài viết "${updated.title}".`,
    });
  }

  return NextResponse.json(
    { error: "Hành động kiểm duyệt không hợp lệ." },
    { status: 400 }
  );
}

export async function DELETE(_request: Request, { params }: RouteParams) {
  const [canModerate, member] = await Promise.all([
    canModerateNews(),
    getCurrentMember(),
  ]);

  if (!canModerate && !member) {
    return NextResponse.json(
      { error: "Bạn không có quyền xóa bài viết này." },
      { status: 401 }
    );
  }

  const { id } = await params;
  const all = await readSubmissions();
  const target = all.find((item) => item.id === id);

  if (!target) {
    return NextResponse.json(
      { error: "Không tìm thấy bài viết." },
      { status: 404 }
    );
  }

  if (!canModerate) {
    if (target.authorStudentId !== member?.studentId) {
      return NextResponse.json(
        { error: "Bạn chỉ có thể xóa bài viết của chính mình." },
        { status: 403 }
      );
    }
    if (target.status === "approved") {
      return NextResponse.json(
        { error: "Bài viết đã được duyệt đăng, không thể tự xóa tại đây." },
        { status: 400 }
      );
    }
  }

  await deleteMemberSubmission(id);
  return NextResponse.json({ deleted: true });
}
