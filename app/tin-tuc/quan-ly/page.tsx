import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { Badge, Button, Section } from "@/components/shared";
import { isNewsAdmin } from "@/content/posts/adminAuth";
import { AdminLoginGate } from "../_components/AdminLoginGate";
import { NewsStudio } from "../_components/NewsStudio";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Quản lý & Đồng bộ Facebook",
  description:
    "Đăng bài viết mới lên website NDEC và đồng bộ 2 chiều với Facebook Page.",
};

export default async function TinTucQuanLyPage() {
  const isAdmin = await isNewsAdmin();
  const envConfigured = Boolean(
    process.env.FACEBOOK_PAGE_ID && process.env.FACEBOOK_PAGE_ACCESS_TOKEN
  );

  return (
    <div className="min-h-screen bg-primary-light">
      <Section className="border-b border-primary-border bg-gradient-to-br from-primary-border/45 via-primary-light to-primary-border/35 pt-10 pb-10">
        <div className="mb-4">
          <Button href="/tin-tuc" variant="ghost" size="sm" className="-ml-3">
            <ArrowLeft className="h-4 w-4" />
            Quay lại trang Tin tức
          </Button>
        </div>

        <Badge variant="primary">Chỉ dành cho Admin</Badge>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-ink sm:text-4xl">
          Đăng bài &amp; Liên kết{" "}
          <span className="text-primary">Facebook Page</span>
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          Đăng bài viết mới lên website kèm tự động đăng Facebook Page, hoặc kéo
          bài viết mới từ Facebook Page về trang Tin tức.
        </p>
      </Section>

      <Section>
        {isAdmin ? (
          <NewsStudio envConfigured={envConfigured} />
        ) : (
          <AdminLoginGate />
        )}
      </Section>
    </div>
  );
}
