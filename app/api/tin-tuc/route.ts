import { NextResponse } from "next/server";
import { NEWS_CATEGORIES, type NewsCategory } from "@/content/posts";
import { canModerateNews } from "@/content/posts/adminAuth";
import {
  buildNewsPostFromInput,
  getAllNewsPostsAsync,
  readSyncedPosts,
  writeSyncedPosts,
} from "@/content/posts/store";

export async function GET() {
  const posts = await getAllNewsPostsAsync();
  const facebookConfigured = Boolean(
    process.env.FACEBOOK_PAGE_ID && process.env.FACEBOOK_PAGE_ACCESS_TOKEN
  );

  return NextResponse.json({
    posts,
    facebookConfigured,
  });
}

export async function POST(request: Request) {
  if (!(await canModerateNews())) {
    return NextResponse.json(
      {
        error:
          "Chỉ Admin hoặc Trưởng/Phó Ban Truyền thông mới có quyền đăng bài trực tiếp.",
      },
      { status: 401 }
    );
  }

  try {
    const body = (await request.json()) as {
      title?: string;
      category?: NewsCategory;
      summary?: string;
      content?: string;
      author?: string;
      tags?: string;
      publishToFacebook?: boolean;
      facebookPageId?: string;
      facebookAccessToken?: string;
      siteUrl?: string;
    };

    const title = body.title?.trim() ?? "";
    const summary = body.summary?.trim() ?? "";
    const rawContent = body.content?.trim() ?? "";

    if (!title || !summary || !rawContent) {
      return NextResponse.json(
        { error: "Vui lòng nhập đầy đủ tiêu đề, tóm tắt và nội dung bài viết." },
        { status: 400 }
      );
    }

    const category: NewsCategory = NEWS_CATEGORIES.includes(
      body.category as NewsCategory
    )
      ? (body.category as NewsCategory)
      : "Hoạt động CLB";

    const paragraphs = rawContent
      .split(/\n+/)
      .map((p) => p.trim())
      .filter(Boolean);

    const tags = body.tags
      ? body.tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean)
      : undefined;

    const newPost = buildNewsPostFromInput({
      title,
      category,
      summary,
      content: paragraphs,
      author: body.author,
      tags,
      source: "web",
    });

    let facebookResult: {
      attempted: boolean;
      success: boolean;
      postId?: string;
      error?: string;
    } = { attempted: false, success: false };

    if (body.publishToFacebook) {
      const pageId =
        body.facebookPageId?.trim() || process.env.FACEBOOK_PAGE_ID;
      const accessToken =
        body.facebookAccessToken?.trim() ||
        process.env.FACEBOOK_PAGE_ACCESS_TOKEN;

      if (!pageId || !accessToken) {
        facebookResult = {
          attempted: true,
          success: false,
          error:
            "Chưa có FACEBOOK_PAGE_ID hoặc FACEBOOK_PAGE_ACCESS_TOKEN. Bài viết chỉ được lưu trên web.",
        };
      } else {
        facebookResult.attempted = true;
        const message = `${newPost.title}\n\n${newPost.summary}\n\n${newPost.content.join("\n\n")}`;
        const payload = new URLSearchParams({
          message,
          access_token: accessToken,
        });

        const baseUrl = body.siteUrl?.trim().replace(/\/$/, "");
        if (baseUrl && !baseUrl.includes("localhost")) {
          payload.set("link", `${baseUrl}/tin-tuc/${newPost.slug}`);
        }

        const fbResponse = await fetch(
          `https://graph.facebook.com/v21.0/${encodeURIComponent(pageId)}/feed`,
          {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: payload.toString(),
          }
        );

        const fbJson = (await fbResponse.json()) as {
          id?: string;
          error?: { message?: string };
        };

        if (fbResponse.ok && fbJson.id) {
          newPost.facebookPostId = fbJson.id;
          facebookResult = {
            attempted: true,
            success: true,
            postId: fbJson.id,
          };
        } else {
          facebookResult = {
            attempted: true,
            success: false,
            error:
              fbJson.error?.message ||
              "Không thể đăng lên Facebook Graph API.",
          };
        }
      }
    }

    const existing = await readSyncedPosts();
    await writeSyncedPosts([newPost, ...existing]);

    return NextResponse.json(
      {
        post: newPost,
        facebook: facebookResult,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Đã xảy ra lỗi khi xử lý yêu cầu đăng bài." },
      { status: 500 }
    );
  }
}
