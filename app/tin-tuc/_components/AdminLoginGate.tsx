"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, LogIn, ShieldCheck } from "lucide-react";
import { Badge, Button, Card } from "@/components/shared";

export function AdminLoginGate() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/tin-tuc/admin-auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        setError(data.error || "Đăng nhập thất bại.");
        return;
      }

      setPassword("");
      router.refresh();
    } catch {
      setError("Không thể kết nối đến máy chủ xác thực.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-md">
      <Card className="!p-8">
        <div className="text-center">
          <Badge variant="primary">
            <ShieldCheck className="mr-1.5 h-3.5 w-3.5" />
            Khu vực Quản trị viên
          </Badge>
          <h2 className="mt-4 text-2xl font-bold tracking-tight text-ink">
            Xác thực quyền Admin
          </h2>
          <p className="mt-2 text-sm text-muted">
            Chỉ quản trị viên (Admin) mới có quyền đăng bài mới và đồng bộ dữ
            liệu với Facebook Page.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="admin-password"
              className="mb-1.5 block text-sm font-semibold text-ink"
            >
              Mật khẩu Admin
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Nhập mật khẩu quản trị viên"
                className="w-full rounded-xl border border-border bg-surface py-2.5 pr-4 pl-10 text-sm text-ink placeholder:text-muted focus:border-primary focus:outline-none"
              />
            </div>
          </div>

          {error && (
            <p className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
              {error}
            </p>
          )}

          <Button type="submit" disabled={isSubmitting} className="w-full">
            <LogIn className="h-4 w-4" />
            {isSubmitting ? "Đang xác thực..." : "Mở khóa trang quản lý"}
          </Button>
        </form>
      </Card>
    </div>
  );
}
