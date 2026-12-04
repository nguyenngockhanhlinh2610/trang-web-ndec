"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "./Button";

const navLinks = [
  { href: "/", label: "Trang chủ" },
  { href: "/tin-tuc", label: "Tin tức" },
  { href: "/su-kien", label: "Sự kiện" },
  { href: "/cuoc-thi", label: "Cuộc thi" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2.5 text-sm font-bold tracking-tight text-ink sm:text-base"
        >
          <Image
            src="/images/shared/logoclb.png.png"
            alt="Logo CLB NDEC - Câu Lạc Bộ Kinh tế số"
            width={40}
            height={40}
            className="h-9 w-9 shrink-0 rounded-xl object-contain"
            priority
          />
          <span className="truncate">CLB NDEC - Câu Lạc Bộ Kinh tế số</span>
        </Link>

        {/* Menu máy tính */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Điều hướng chính">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                isActive(item.href)
                  ? "bg-primary-light text-primary font-semibold"
                  : "text-muted hover:bg-surface-muted hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <div className="ml-3">
            <Button href="/ung-tuyen" size="sm">
              Ứng tuyển CLB
            </Button>
          </div>
        </nav>

        {/* Nút mở menu điện thoại */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-muted hover:bg-surface-muted hover:text-ink md:hidden"
          aria-label={mobileOpen ? "Đóng menu" : "Mở menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Menu điện thoại */}
      {mobileOpen && (
        <div className="border-t border-border bg-surface px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Menu di động">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-xl px-4 py-2.5 text-sm font-medium ${
                  isActive(item.href)
                    ? "bg-primary-light text-primary font-semibold"
                    : "text-muted hover:bg-surface-muted hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 pt-2 border-t border-border">
              <Button
                href="/ung-tuyen"
                className="w-full"
                onClick={() => setMobileOpen(false)}
              >
                Ứng tuyển thành viên CLB
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
