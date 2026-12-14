import { NextResponse } from "next/server";
import { isNewsAdmin } from "@/content/posts/adminAuth";
import {
  mapFacebookPostToNewsPost,
  readSyncedPosts,
  writeSyncedPosts,
  type SyncedNewsPost,
} from "@/content/posts/store";

interface GraphApiPost {
  id: string;
  message?: string;
  created_time?: string;
  full_picture?: string;
  permalink_url?: string;
}

export async function POST(request: Request) {
  if (!(await isNewsAdmin())) {
    return NextResponse.json(
      {
        error:
          "Chỉ quản trị viên (Admin) mới có quyền đồng bộ bài viết từ Facebook.",
      },
      { status: 401 }
    );
  }

  try {
    const body = (await request.json().catch(() => ({}))) as {
      facebookPageId?: string;
      facebookAccessToken?: string;
      limit?: number;
    };

    const pageId =
      body.facebookPageId?.trim() || process.env.FACEBOOK_PAGE_ID;
    const accessToken =
      body.facebookAccessToken?.trim() ||
      process.env.FACEBOOK_PAGE_ACCESS_TOKEN;

    if (!pageId || !accessToken) {
      return NextResponse.json(
        {
          error:
            "Thiếu Page ID hoặc Page Access Token để đồng bộ từ Facebook Page.",
        },
        { status: 400 }
      );
    }

    const limit = Math.min(Math.max(Number(body.limit) || 10, 1), 25);
    const url = new URL(
      `https://graph.facebook.com/v21.0/${encodeURIComponent(pageId)}/posts`
    );
    url.searchParams.set(
      "fields",
      "id,message,created_time,full_picture,permalink_url"
    );
    url.searchParams.set("limit", String(limit));
    url.searchParams.set("access_token", accessToken);

    const fbResponse = await fetch(url.toString(), { cache: "no-store" });
    const fbJson = (await fbResponse.json()) as {
      data?: GraphApiPost[];
      error?: { message?: string };
    };

    if (!fbResponse.ok) {
      return NextResponse.json(
        {
          error:
            fbJson.error?.message ||
            "Không thể lấy danh sách bài viết từ Facebook Page.",
        },
        { status: 502 }
      );
    }

    const existing = await readSyncedPosts();
    const existingFbIds = new Set(
      existing.map((p) => p.facebookPostId).filter(Boolean)
    );

    const addedPosts: SyncedNewsPost[] = [];
    for (const item of fbJson.data ?? []) {
      if (existingFbIds.has(item.id)) continue;
      const mapped = mapFacebookPostToNewsPost(item);
      if (mapped) {
        addedPosts.push(mapped);
        existingFbIds.add(item.id);
      }
    }

    if (addedPosts.length > 0) {
      await writeSyncedPosts([...addedPosts, ...existing]);
    }

    return NextResponse.json({
      syncedCount: addedPosts.length,
      posts: addedPosts,
    });
  } catch {
    return NextResponse.json(
      { error: "Lỗi máy chủ khi đồng bộ bài viết từ Facebook." },
      { status: 500 }
    );
  }
}
