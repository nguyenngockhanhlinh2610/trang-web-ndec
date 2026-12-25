"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  CalendarDays,
  GraduationCap,
  Home,
  Info,
  LogIn,
  Menu,
  Newspaper,
  Trophy,
  UserPlus,
  X,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/shared/Button";
import { ThemeToggle } from "./ThemeToggle";

const menuLinks = [
  { href: "/", label: "Trang chủ", mobileLabel: "Trang chủ", icon: Home },
  { href: "/gioi-thieu", label: "Giới thiệu", mobileLabel: "Giới thiệu", icon: Info },
  {
    href: "/ve-nganh-kinh-te-so",
    label: "Ngành Kinh tế số",
    mobileLabel: "Ngành Kinh tế số",
    icon: GraduationCap,
  },
  { href: "/dieu-le-clb", label: "Điều lệ CLB", mobileLabel: "Điều lệ CLB", icon: BookOpen },
  { href: "/tin-tuc", label: "Tin tức", mobileLabel: "Tin tức", icon: Newspaper },
  { href: "/su-kien", label: "Sự kiện", mobileLabel: "Sự kiện", icon: CalendarDays },
  { href: "/cuoc-thi", label: "Cuộc thi", mobileLabel: "Cuộc thi", icon: Trophy },
  { href: "/ung-tuyen", label: "Ứng tuyển", mobileLabel: "Ứng tuyển thành viên", icon: UserPlus },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/95 backdrop-blur">
      <div className="relative mx-auto flex h-16 w-full items-center justify-between gap-2 px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20">
        <Link
          href="/"
          className="flex min-w-0 shrink-0 items-center gap-1.5 sm:gap-2 xl:gap-2.5"
          aria-label="Trang chủ Câu lạc bộ Kinh tế số NDEC"
        >
          <Image
            src="/images/shared/logo-nttu.png"
            alt="Logo Trường Đại học Nguyễn Tất Thành"
            width={160}
            height={48}
            className="h-6 w-auto shrink-0 object-contain lg:h-8 xl:h-9"
            priority
          />
          <Image
            src="/images/shared/logo-fba.png"
            alt="Logo Khoa Quản trị Kinh doanh - Trường Đại học Nguyễn Tất Thành"
            width={140}
            height={48}
            className="h-6 w-auto shrink-0 object-contain lg:h-8 xl:h-9"
            priority
          />
          <Image
            src="/images/shared/logo-ndec.png"
            alt="Logo Câu lạc bộ Kinh tế số NDEC"
            width={64}
            height={64}
            className="h-9 w-9 shrink-0 object-contain lg:h-12 lg:w-12 xl:h-14 xl:w-14"
            priority
          />
        </Link>

        {/* Cụm điều hướng + nút chuyển giao diện sáng/tối + nút menu di động */}
        <div className="flex shrink-0 items-center gap-1.5 lg:gap-2">
          {/* Menu máy tính (>= 768px): hiển thị đầy đủ các trang, bỏ hẳn nút 3 gạch / drop menu */}
          <nav
            className="hidden items-center gap-0.5 md:flex xl:gap-1"
            aria-label="Điều hướng chính"
          >
            {menuLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-1.5 py-1.5 text-xs font-medium transition-colors lg:px-2 lg:py-2 lg:text-[13px] xl:px-2.5 xl:text-sm 2xl:px-3 ${
                    isActive(item.href)
                      ? "bg-primary-light font-semibold text-primary"
                      : "text-muted hover:bg-surface-muted hover:text-ink"
                  }`}
                >
                  <Icon className="hidden h-4 w-4 shrink-0 xl:block" aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
            {/* Nút chuyển đổi chế độ sáng/tối — bản desktop nằm bên trái nút Đăng nhập */}
            <div className="ml-1 hidden shrink-0 md:flex md:items-center lg:ml-1.5">
              <ThemeToggle />
            </div>
            <div className="ml-1.5 shrink-0 lg:ml-2">
              <Button
                href="/dang-nhap"
                size="sm"
                className="whitespace-nowrap px-2.5 text-xs lg:px-3 lg:text-sm"
              >
                <LogIn className="h-3.5 w-3.5 shrink-0 lg:h-4 lg:w-4" aria-hidden="true" />
                <span>Đăng nhập</span>
              </Button>
            </div>
          </nav>

          {/* Nút chuyển đổi sáng/tối trên điện thoại (< 768px) */}
          <div className="flex items-center md:hidden">
            <ThemeToggle />
          </div>

          {/* Nút 3 gạch chỉ hiển thị trên điện thoại (< 768px) */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg p-2 text-muted transition-colors hover:bg-surface-muted hover:text-ink md:hidden"
            aria-label={menuOpen ? "Đóng menu" : "Mở menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu điện thoại (< 768px) */}
      {menuOpen && (
        <div className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-border bg-surface px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Menu di động">
            {menuLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-sm font-medium ${
                    isActive(item.href)
                      ? "bg-primary-light font-semibold text-primary"
                      : "text-muted hover:bg-surface-muted hover:text-ink"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{item.mobileLabel}</span>
                </Link>
              );
            })}
            <div className="mt-2 border-t border-border pt-2">
              <Button
                href="/dang-nhap"
                className="w-full"
                onClick={() => setMenuOpen(false)}
              >
                <LogIn className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Đăng nhập</span>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
