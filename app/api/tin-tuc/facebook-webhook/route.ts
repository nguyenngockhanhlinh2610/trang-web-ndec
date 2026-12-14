import { NextResponse } from "next/server";
import {
  mapFacebookPostToNewsPost,
  readSyncedPosts,
  writeSyncedPosts,
  type SyncedNewsPost,
} from "@/content/posts/store";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const mode = searchParams.get("hub.mode");
  const token = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");

  const expectedToken = process.env.FACEBOOK_VERIFY_TOKEN;

  if (mode === "subscribe" && expectedToken && token === expectedToken) {
    return new Response(challenge ?? "", { status: 200 });
  }

  return NextResponse.json({ error: "Xác thực webhook thất bại." }, { status: 403 });
}

interface WebhookChange {
  field?: string;
  value?: {
    item?: string;
    verb?: string;
    post_id?: string;
    message?: string;
    created_time?: number;
    link?: string;
  };
}

interface WebhookBody {
  object?: string;
  entry?: Array<{
    id?: string;
    changes?: WebhookChange[];
  }>;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as WebhookBody;

    if (body.object !== "page" || !Array.isArray(body.entry)) {
      return NextResponse.json({ received: true });
    }

    const existing = await readSyncedPosts();
    const existingFbIds = new Set(
      existing.map((p) => p.facebookPostId).filter(Boolean)
    );
    const newlyAdded: SyncedNewsPost[] = [];

    for (const entry of body.entry) {
      for (const change of entry.changes ?? []) {
        if (change.field !== "feed" || !change.value) continue;
        const { item, verb, post_id, message, created_time, link } =
          change.value;

        if (
          verb !== "add" ||
          !post_id ||
          !message ||
          !["status", "post", "photo"].includes(item ?? "")
        ) {
          continue;
        }

        if (existingFbIds.has(post_id)) continue;

        const mapped = mapFacebookPostToNewsPost({
          id: post_id,
          message,
          created_time: created_time
            ? new Date(created_time * 1000).toISOString()
            : undefined,
          permalink_url: link,
        });

        if (mapped) {
          newlyAdded.push(mapped);
          existingFbIds.add(post_id);
        }
      }
    }

    if (newlyAdded.length > 0) {
      await writeSyncedPosts([...newlyAdded, ...existing]);
    }

    return NextResponse.json({
      received: true,
      added: newlyAdded.length,
    });
  } catch {
    return NextResponse.json(
      { error: "Lỗi xử lý webhook Facebook." },
      { status: 500 }
    );
  }
}
