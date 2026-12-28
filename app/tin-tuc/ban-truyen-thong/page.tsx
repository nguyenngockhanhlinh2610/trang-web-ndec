import type { Metadata } from "next";
import { ArrowLeft, LogIn, ShieldAlert, ShieldCheck } from "lucide-react";
import {
  getCurrentMember,
  isCommunicationsLead,
} from "@/app/api/member-auth/session";
import { Badge, Button, Card, Section } from "@/components/shared";
import { readSubmissions } from "@/content/posts/submissions";
import { ModerationQueue } from "../_components/ModerationQueue";
import { NewsStudio } from "../_components/NewsStudio";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Quản lý Tin tức — Ban Truyền thông",
  description:
    "Khu vực quản lý, kiểm duyệt và đăng bài tin tức dành riêng cho Trưởng ban và Phó ban Truyền thông CLB NDEC.",
};

export default async function BanTruyenThongQuanLyPage() {
  const member = await getCurrentMember();
  const hasAccess = isCommunicationsLead(member);
  const submissions = hasAccess ? await readSubmissions() : [];
  const envConfigured = Boolean(
    process.env.FACEBOOK_PAGE_ID && process.env.FACEBOOK_PAGE_ACCESS_TOKEN
  );

  const commsRole = member?.affiliations.find(
    (aff) =>
      aff.department === "Ban Truyền thông" &&
      (aff.role === "Trưởng ban Truyền thông" ||
        aff.role === "Phó ban Truyền thông")
  )?.role;

  return (
    <div className="min-h-screen bg-primary-light">
      <Section className="border-b border-primary-border bg-gradient-to-br from-primary-border/45 via-primary-light to-primary-border/35 pt-10 pb-10">
        <div className="mb-4">
          <Button href="/tin-tuc" variant="ghost" size="sm" className="-ml-3">
            <ArrowLeft className="h-4 w-4" />
            Quay lại trang Tin tức
          </Button>
        </div>

        <Badge variant="primary">Trưởng &amp; Phó Ban Truyền thông</Badge>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-ink sm:text-4xl">
          Quản lý Tin tức{" "}
          <span className="text-primary">Ban Truyền thông</span>
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          Kiểm duyệt bài viết do thành viên CLB gửi lên và đăng tin tức chính
          thức của Câu lạc bộ NDEC.
        </p>
      </Section>

      <Section>
        {!member ? (
          <div className="mx-auto max-w-lg">
            <Card className="text-center !p-8">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-primary-border bg-primary-light text-primary">
                <LogIn className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-ink">
                Vui lòng đăng nhập tài khoản thành viên
              </h2>
              <p className="mt-2 text-sm text-muted">
                Khu vực này dành riêng cho <strong>Trưởng ban</strong> và{" "}
                <strong>Phó ban Truyền thông</strong>. Hãy đăng nhập bằng MSSV
                của bạn để hệ thống xác nhận quyền truy cập.
              </p>
              <div className="mt-6 flex justify-center">
                <Button href="/dang-nhap">
                  <LogIn className="h-4 w-4" />
                  Đăng nhập thành viên
                </Button>
              </div>
            </Card>
          </div>
        ) : !hasAccess ? (
          <div className="mx-auto max-w-lg">
            <Card className="text-center !p-8">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-border bg-surface-muted text-accent">
                <ShieldAlert className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-ink">
                Không có quyền truy cập
              </h2>
              <p className="mt-2 text-sm text-muted">
                Bạn đang đăng nhập với tài khoản{" "}
                <strong>{member.name}</strong> ({member.studentId}). Khu vực này
                chỉ dành cho <strong>Trưởng ban</strong> và{" "}
                <strong>Phó ban Truyền thông</strong>.
              </p>
              <div className="mt-6 flex justify-center">
                <Button href="/tin-tuc" variant="outline">
                  Quay lại trang Tin tức
                </Button>
              </div>
            </Card>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-primary-border bg-surface px-5 py-3.5 shadow-xs">
              <div className="flex flex-wrap items-center gap-2.5 text-sm">
                <ShieldCheck className="h-5 w-5 text-primary" />
                <span className="font-medium text-ink">
                  Xin chào <strong className="text-primary">{member.name}</strong>
                </span>
                <Badge variant="primary">{commsRole}</Badge>
              </div>
              <span className="text-xs text-muted">
                MSSV: {member.studentId}
              </span>
            </div>

            <ModerationQueue initialSubmissions={submissions} />
            <NewsStudio envConfigured={envConfigured} hideAdminHeader />
          </div>
        )}
      </Section>
    </div>
  );
}
