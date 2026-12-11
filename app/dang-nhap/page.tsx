import type { Metadata } from "next";
import { Lock, LogIn, Mail } from "lucide-react";
import { Badge, Button, Card, Section } from "@/components/shared";

export const metadata: Metadata = {
  title: "Đăng nhập",
  description: "Cổng đăng nhập dành cho thành viên và quản trị viên CLB NDEC.",
};

export default function DangNhapPage() {
  return (
    <Section className="py-16">
      <div className="mx-auto max-w-md">
        <Card className="p-8">
          <div className="text-center">
            <Badge>Cổng nội bộ CLB NDEC</Badge>
            <h1 className="mt-4 text-2xl font-bold tracking-tight text-ink">
              Đăng nhập hệ thống
            </h1>
            <p className="mt-2 text-sm text-muted">
              Dành cho Ban Quản trị và Thành viên CLB Kinh tế số (NDEC).
            </p>
          </div>

          <form className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="block text-sm font-medium text-ink"
              >
                Email
              </label>
              <div className="relative mt-1.5">
                <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted" />
                <input
                  id="login-email"
                  type="email"
                  placeholder="tenban@nttu.edu.vn"
                  className="w-full rounded-xl border border-border bg-surface py-2.5 pr-4 pl-10 text-sm text-ink outline-none focus:border-primary"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-sm font-medium text-ink"
              >
                Mật khẩu
              </label>
              <div className="relative mt-1.5">
                <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted" />
                <input
                  id="login-password"
                  type="password"
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-border bg-surface py-2.5 pr-4 pl-10 text-sm text-ink outline-none focus:border-primary"
                />
              </div>
            </div>

            <Button type="button" className="w-full">
              <LogIn className="h-4 w-4" />
              <span>Đăng nhập</span>
            </Button>
          </form>

          <p className="mt-5 rounded-xl bg-primary-light p-3 text-center text-xs text-primary">
            Chức năng xác thực tài khoản đang được chuẩn bị kết nối với hệ thống
            quản trị.
          </p>
        </Card>
      </div>
    </Section>
  );
}
