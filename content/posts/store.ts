import { promises as fs } from "node:fs";
import path from "node:path";
import {
  NEWS_POSTS,
  type NewsCategory,
  type NewsPost,
} from "./index";

export interface SyncedNewsPost extends NewsPost {
  facebookPostId?: string;
  facebookPermalink?: string;
  source?: "web" | "facebook";
}

const SYNCED_FILE_PATH = path.join(
  process.cwd(),
  "content",
  "posts",
  "synced-posts.json"
);

function toSlug(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 72);
}

export function formatVietnameseDate(date: Date): string {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
}

export async function readSyncedPosts(): Promise<SyncedNewsPost[]> {
  try {
    const raw = await fs.readFile(SYNCED_FILE_PATH, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SyncedNewsPost[]) : [];
  } catch {
    return [];
  }
}

export async function writeSyncedPosts(
  posts: SyncedNewsPost[]
): Promise<void> {
  await fs.mkdir(path.dirname(SYNCED_FILE_PATH), { recursive: true });
  await fs.writeFile(
    SYNCED_FILE_PATH,
    JSON.stringify(posts, null, 2),
    "utf-8"
  );
}

export async function getAllNewsPostsAsync(): Promise<SyncedNewsPost[]> {
  const synced = await readSyncedPosts();
  const seenSlugs = new Set(synced.map((p) => p.slug));
  const staticPosts: SyncedNewsPost[] = NEWS_POSTS.filter(
    (p) => !seenSlugs.has(p.slug)
  );
  return [...synced, ...staticPosts];
}

export async function getNewsPostBySlugAsync(
  slug: string
): Promise<SyncedNewsPost | undefined> {
  const all = await getAllNewsPostsAsync();
  return all.find((post) => post.slug === slug);
}

export async function getRelatedNewsPostsAsync(
  currentSlug: string,
  category: NewsCategory,
  limit = 3
): Promise<SyncedNewsPost[]> {
  const all = await getAllNewsPostsAsync();
  const sameCategory = all.filter(
    (post) => post.slug !== currentSlug && post.category === category
  );
  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }
  const others = all.filter(
    (post) => post.slug !== currentSlug && post.category !== category
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function buildNewsPostFromInput(input: {
  title: string;
  category: NewsCategory;
  summary: string;
  content: string[];
  author?: string;
  authorRole?: string;
  tags?: string[];
  highlights?: string[];
  coverImage?: string;
  facebookPostId?: string;
  facebookPermalink?: string;
  source?: "web" | "facebook";
  publishedAt?: string;
}): SyncedNewsPost {
  const baseSlug = toSlug(input.title) || `tin-tuc-${Date.now()}`;
  const slug = `${baseSlug}-${Date.now().toString(36).slice(-4)}`;
  const wordCount = input.content.join(" ").split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(wordCount / 180));

  return {
    slug,
    title: input.title.trim(),
    category: input.category,
    publishedAt: input.publishedAt ?? formatVietnameseDate(new Date()),
    readTime: `${minutes} phút đọc`,
    author: input.author?.trim() || "Ban Truyền thông NDEC",
    authorRole: input.authorRole?.trim() || "Câu lạc bộ Kinh tế Số NDEC",
    coverImage: input.coverImage?.trim() || "/images/tin-tuc/ai-du-lieu-2026.svg",
    coverAlt: `Ảnh minh họa bài viết: ${input.title.trim()}`,
    summary: input.summary.trim(),
    highlights:
      input.highlights && input.highlights.length > 0
        ? input.highlights
        : [input.summary.trim()],
    content: input.content,
    tags:
      input.tags && input.tags.length > 0
        ? input.tags
        : [input.category, "NDEC"],
    facebookPostId: input.facebookPostId,
    facebookPermalink: input.facebookPermalink,
    source: input.source ?? "web",
  };
}

export function mapFacebookPostToNewsPost(fbPost: {
  id: string;
  message?: string;
  created_time?: string;
  full_picture?: string;
  permalink_url?: string;
}): SyncedNewsPost | null {
  const rawMessage = fbPost.message?.trim();
  if (!rawMessage) return null;

  const lines = rawMessage
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);

  const title =
    lines[0].length > 110 ? `${lines[0].slice(0, 107)}...` : lines[0];
  const summary =
    lines[1] ??
    (rawMessage.length > 160 ? `${rawMessage.slice(0, 157)}...` : rawMessage);
  const content = lines.length > 1 ? lines.slice(1) : [rawMessage];

  const publishedAt = fbPost.created_time
    ? formatVietnameseDate(new Date(fbPost.created_time))
    : formatVietnameseDate(new Date());

  return buildNewsPostFromInput({
    title,
    category: "Hoạt động CLB",
    summary,
    content,
    author: "Fanpage CLB NDEC",
    authorRole: "Đồng bộ từ Facebook Page",
    coverImage: fbPost.full_picture || "/images/tin-tuc/ndec-onboarding-day.svg",
    tags: ["Facebook Page", "CLB NDEC"],
    facebookPostId: fbPost.id,
    facebookPermalink: fbPost.permalink_url,
    source: "facebook",
    publishedAt,
  });
}
