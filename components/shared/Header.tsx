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
import { Button } from "./Button";

const navLinks = [
  { href: "/", label: "Trang chủ", icon: Home },
  { href: "/gioi-thieu", label: "Giới thiệu", icon: Info },
  { href: "/tin-tuc", label: "Tin tức", icon: Newspaper },
  { href: "/su-kien", label: "Sự kiện", icon: CalendarDays },
  { href: "/cuoc-thi", label: "Học Thuật", icon: Trophy },
];

const drawerLinks = [
  ...navLinks,
  { href: "/ung-tuyen", label: "Ứng tuyển thành viên", icon: UserPlus },
  { href: "/dieu-le-clb", label: "Điều lệ CLB", icon: BookOpen },
  { href: "/ve-nganh-kinh-te-so", label: "Về ngành Kinh tế số", icon: GraduationCap },
];

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/95 backdrop-blur">
      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex min-w-0 shrink-0 items-center gap-2 sm:gap-3"
          aria-label="Trang chủ Câu lạc bộ Kinh tế số NDEC"
        >
          <Image
            src="/images/shared/logo-nttu.png"
            alt="Logo Trường Đại học Nguyễn Tất Thành"
            width={160}
            height={48}
            className="h-7 w-auto shrink-0 object-contain sm:h-9"
            priority
          />
          <Image
            src="/images/shared/logo-fba.png"
            alt="Logo Khoa Quản trị Kinh doanh - Trường Đại học Nguyễn Tất Thành"
            width={140}
            height={48}
            className="h-7 w-auto shrink-0 object-contain sm:h-9"
            priority
          />
          <Image
            src="/images/shared/logo-ndec.png"
            alt="Logo Câu lạc bộ Kinh tế số NDEC"
            width={64}
            height={64}
            className="h-12 w-12 shrink-0 object-contain sm:h-16 sm:w-16"
            priority
          />
        </Link>

        <div className="flex items-center gap-2">
          {/* Menu máy tính */}
          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Điều hướng chính"
          >
            {navLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive(item.href)
                      ? "bg-primary-light font-semibold text-primary"
                      : "text-muted hover:bg-surface-muted hover:text-ink"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
            <div className="ml-2 shrink-0">
              <Button href="/dang-nhap" size="sm" className="whitespace-nowrap">
                <LogIn className="h-4 w-4 shrink-0" />
                <span>Đăng nhập</span>
              </Button>
            </div>
          </nav>

          {/* Nút mở menu (điện thoại & laptop/PC) */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg p-2 text-muted transition-colors hover:bg-surface-muted hover:text-ink"
            aria-label={menuOpen ? "Đóng menu" : "Mở menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Menu thả xuống cho laptop/PC */}
        {menuOpen && (
          <div className="absolute right-4 top-full z-50 mt-2 hidden w-64 rounded-2xl border border-border bg-surface p-2 shadow-lg sm:right-6 lg:right-8 lg:block">
            <nav className="flex flex-col gap-1" aria-label="Menu mở rộng">
              {drawerLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive(item.href)
                        ? "bg-primary-light font-semibold text-primary"
                        : "text-muted hover:bg-surface-muted hover:text-ink"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
              <div className="mt-1 border-t border-border pt-2">
                <Button
                  href="/dang-nhap"
                  size="sm"
                  className="w-full"
                  onClick={() => setMenuOpen(false)}
                >
                  <LogIn className="h-4 w-4 shrink-0" />
                  <span>Đăng nhập</span>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>

      {/* Menu điện thoại */}
      {menuOpen && (
        <div className="border-t border-border bg-surface px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Menu di động">
            {drawerLinks.map((item) => {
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
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
            <div className="mt-2 border-t border-border pt-2">
              <Button
                href="/dang-nhap"
                className="w-full"
                onClick={() => setMenuOpen(false)}
              >
                <LogIn className="h-4 w-4 shrink-0" />
                <span>Đăng nhập</span>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
