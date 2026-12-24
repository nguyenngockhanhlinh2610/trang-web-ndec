import { randomUUID } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import type { NewsCategory } from "./index";
import {
  buildNewsPostFromInput,
  readSyncedPosts,
  writeSyncedPosts,
  type SyncedNewsPost,
} from "./store";

export type SubmissionStatus = "pending" | "approved" | "rejected";

export interface MemberPostSubmission {
  id: string;
  status: SubmissionStatus;
  title: string;
  category: NewsCategory;
  summary: string;
  content: string[];
  tags: string[];
  coverImage: string;
  coverAlt: string;
  author: string;
  authorRole: string;
  authorStudentId: string;
  createdAt: string;
  createdAtLabel: string;
  reviewedAt?: string;
  reviewedAtLabel?: string;
  rejectionNote?: string;
  approvedSlug?: string;
}

const SUBMISSIONS_FILE_PATH = path.join(
  process.cwd(),
  "content",
  "posts",
  "member-submissions.json"
);

let writeQueue: Promise<void> = Promise.resolve();

function formatVietnameseDateTime(date: Date): string {
  const hh = String(date.getHours()).padStart(2, "0");
  const min = String(date.getMinutes()).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const yyyy = date.getFullYear();
  return `${hh}:${min} • ${dd}/${mm}/${yyyy}`;
}

function sanitizeImageUrl(rawUrl: string | undefined): string {
  if (!rawUrl) return "/images/shared/logo-ndec.png";
  const trimmed = rawUrl.trim();
  if (!trimmed) return "/images/shared/logo-ndec.png";
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
  } catch {
    return "/images/shared/logo-ndec.png";
  }
  return "/images/shared/logo-ndec.png";
}

export async function readSubmissions(): Promise<MemberPostSubmission[]> {
  try {
    const raw = await fs.readFile(SUBMISSIONS_FILE_PATH, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as MemberPostSubmission[]) : [];
  } catch {
    return [];
  }
}

export async function writeSubmissions(
  items: MemberPostSubmission[]
): Promise<void> {
  const nextWrite = writeQueue.then(async () => {
    await fs.mkdir(path.dirname(SUBMISSIONS_FILE_PATH), { recursive: true });
    await fs.writeFile(
      SUBMISSIONS_FILE_PATH,
      JSON.stringify(items, null, 2),
      "utf-8"
    );
  });
  writeQueue = nextWrite.catch(() => {});
  return nextWrite;
}

export async function getPendingSubmissionsCount(): Promise<number> {
  const items = await readSubmissions();
  return items.filter((item) => item.status === "pending").length;
}

export async function createMemberSubmission(input: {
  title: string;
  category: NewsCategory;
  summary: string;
  content: string[];
  tags?: string[];
  coverImage?: string;
  coverAlt?: string;
  author: string;
  authorRole: string;
  authorStudentId: string;
}): Promise<MemberPostSubmission> {
  const now = new Date();
  const submission: MemberPostSubmission = {
    id: randomUUID(),
    status: "pending",
    title: input.title.trim(),
    category: input.category,
    summary: input.summary.trim(),
    content: input.content,
    tags: input.tags?.length ? input.tags : ["Thành viên NDEC", input.category],
    coverImage: sanitizeImageUrl(input.coverImage),
    coverAlt:
      input.coverAlt?.trim() || `Ảnh bài viết thành viên: ${input.title.trim()}`,
    author: input.author,
    authorRole: input.authorRole,
    authorStudentId: input.authorStudentId,
    createdAt: now.toISOString(),
    createdAtLabel: formatVietnameseDateTime(now),
  };

  const existing = await readSubmissions();
  await writeSubmissions([submission, ...existing]);
  return submission;
}

export async function approveMemberSubmission(
  id: string
): Promise<{
  submission: MemberPostSubmission;
  publishedPost: SyncedNewsPost;
} | null> {
  const items = await readSubmissions();
  const index = items.findIndex((item) => item.id === id);
  if (index === -1) return null;

  const target = items[index];
  if (target.status !== "pending") {
    return null;
  }

  const publishedPost = buildNewsPostFromInput({
    title: target.title,
    category: target.category,
    summary: target.summary,
    content: target.content,
    author: target.author,
    authorRole: target.authorRole,
    tags: target.tags,
    coverImage: target.coverImage,
    source: "web",
  });

  const existingPosts = await readSyncedPosts();
  await writeSyncedPosts([publishedPost, ...existingPosts]);

  const now = new Date();
  const updated: MemberPostSubmission = {
    ...target,
    status: "approved",
    reviewedAt: now.toISOString(),
    reviewedAtLabel: formatVietnameseDateTime(now),
    approvedSlug: publishedPost.slug,
  };

  items[index] = updated;
  await writeSubmissions(items);

  return { submission: updated, publishedPost };
}

export async function rejectMemberSubmission(
  id: string,
  rejectionNote?: string
): Promise<MemberPostSubmission | null> {
  const items = await readSubmissions();
  const index = items.findIndex((item) => item.id === id);
  if (index === -1) return null;

  const target = items[index];
  if (target.status !== "pending") {
    return null;
  }

  const now = new Date();
  const updated: MemberPostSubmission = {
    ...target,
    status: "rejected",
    reviewedAt: now.toISOString(),
    reviewedAtLabel: formatVietnameseDateTime(now),
    rejectionNote: rejectionNote?.trim() || undefined,
  };

  items[index] = updated;
  await writeSubmissions(items);
  return updated;
}

export async function deleteMemberSubmission(id: string): Promise<boolean> {
  const items = await readSubmissions();
  const filtered = items.filter((item) => item.id !== id);
  if (filtered.length === items.length) return false;
  await writeSubmissions(filtered);
  return true;
}
