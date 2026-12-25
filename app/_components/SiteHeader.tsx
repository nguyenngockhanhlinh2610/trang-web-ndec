"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/shared/Button";
import { ThemeToggle } from "./ThemeToggle";

const mainLinks = [
  { href: "/", label: "Trang chủ" },
  { href: "/gioi-thieu", label: "Giới thiệu" },
  { href: "/ve-nganh-kinh-te-so", label: "Ngành Kinh tế số" },
  { href: "/tin-tuc", label: "Tin tức" },
  { href: "/su-kien", label: "Sự kiện" },
  { href: "/cuoc-thi", label: "Cuộc thi" },
];

const joinSubLinks = [
  { href: "/dieu-le-clb", label: "Điều lệ CLB" },
  { href: "/ung-tuyen", label: "Ứng tuyển thành viên" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileGroupOpen, setMobileGroupOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const isJoinActive = joinSubLinks.some((item) => isActive(item.href));

  // Đóng dropdown desktop khi bấm ra ngoài hoặc nhấn phím Escape
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Tự đóng menu khi chuyển trang
  useEffect(() => {
    setDropdownOpen(false);
    setMenuOpen(false);
  }, [pathname]);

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
          {/* Menu máy tính (>= 768px): tinh gọn không biểu tượng trước chữ */}
          <nav
            className="hidden items-center gap-0.5 md:flex xl:gap-1"
            aria-label="Điều hướng chính"
          >
            {mainLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center whitespace-nowrap rounded-lg px-2 py-1.5 text-xs font-medium transition-colors lg:px-2.5 lg:py-2 lg:text-[13px] xl:px-3 xl:text-sm ${
                  isActive(item.href)
                    ? "bg-primary-light font-semibold text-primary"
                    : "text-muted hover:bg-surface-muted hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            ))}

            {/* Menu xổ xuống: Gia nhập (Điều lệ CLB & Ứng tuyển) */}
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setDropdownOpen((prev) => !prev)}
                aria-haspopup="menu"
                aria-expanded={dropdownOpen}
                className={`inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-lg px-2 py-1.5 text-xs font-medium transition-colors lg:px-2.5 lg:py-2 lg:text-[13px] xl:px-3 xl:text-sm ${
                  isJoinActive
                    ? "bg-primary-light font-semibold text-primary"
                    : "text-muted hover:bg-surface-muted hover:text-ink"
                }`}
              >
                <span>Gia nhập</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {dropdownOpen && (
                <div
                  role="menu"
                  aria-label="Menu Gia nhập"
                  className="absolute right-0 top-full z-50 mt-2 w-52 rounded-xl border border-border bg-surface p-1.5 shadow-lg"
                >
                  {joinSubLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      role="menuitem"
                      onClick={() => setDropdownOpen(false)}
                      className={`block rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                        isActive(item.href)
                          ? "bg-primary-light font-semibold text-primary"
                          : "text-muted hover:bg-surface-muted hover:text-ink"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Nút chuyển đổi chế độ sáng/tối — bản desktop nằm bên trái nút Đăng nhập */}
            <div className="ml-1 hidden shrink-0 md:flex md:items-center lg:ml-1.5">
              <ThemeToggle />
            </div>
            <div className="ml-1.5 shrink-0 lg:ml-2">
              <Button
                href="/dang-nhap"
                size="sm"
                className="whitespace-nowrap px-3 text-xs lg:px-3.5 lg:text-sm"
              >
                Đăng nhập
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
            {mainLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center rounded-xl px-4 py-2.5 text-sm font-medium ${
                  isActive(item.href)
                    ? "bg-primary-light font-semibold text-primary"
                    : "text-muted hover:bg-surface-muted hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            ))}

            {/* Nhóm xổ xuống trên mobile: Gia nhập */}
            <div>
              <button
                type="button"
                onClick={() => setMobileGroupOpen((prev) => !prev)}
                aria-expanded={mobileGroupOpen}
                className={`flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-left text-sm font-medium ${
                  isJoinActive
                    ? "bg-primary-light font-semibold text-primary"
                    : "text-muted hover:bg-surface-muted hover:text-ink"
                }`}
              >
                <span>Gia nhập</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                    mobileGroupOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              {mobileGroupOpen && (
                <div className="mt-1 flex flex-col gap-1 pl-4">
                  {joinSubLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center rounded-xl px-4 py-2 text-sm font-medium ${
                        isActive(item.href)
                          ? "bg-primary-light font-semibold text-primary"
                          : "text-muted hover:bg-surface-muted hover:text-ink"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-2 border-t border-border pt-2">
              <Button
                href="/dang-nhap"
                className="w-full"
                onClick={() => setMenuOpen(false)}
              >
                Đăng nhập
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
