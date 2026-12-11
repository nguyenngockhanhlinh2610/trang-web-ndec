"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const quickLinks = [
  { href: "/", label: "Trang chủ" },
  { href: "/gioi-thieu", label: "Giới thiệu" },
  { href: "/tin-tuc", label: "Tin tức" },
  { href: "/su-kien", label: "Sự kiện" },
  { href: "/cuoc-thi", label: "Cuộc thi" },
  { href: "/ung-tuyen", label: "Ứng tuyển thành viên" },
];

export function Footer() {
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(true);

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 md:grid-cols-[1.15fr_0.55fr_1.5fr] lg:gap-10">
          <div>
            <div className="flex items-center gap-2.5 text-base font-bold text-ink">
              <Image
                src="/images/shared/logo-ndec.png"
                alt="Logo NDEC - Câu lạc bộ Kinh tế số"
                width={40}
                height={40}
                className="h-10 w-10 shrink-0 object-contain"
              />
              <span>Mô tả Câu Lạc Bộ</span>
            </div>
            <p className="mt-3 text-sm font-semibold text-ink">
              Câu lạc bộ Kinh tế số (NDEC)
            </p>
            <p className="mt-1.5 text-justify text-sm leading-relaxed text-muted">
              Trực thuộc Khoa Quản trị Kinh doanh, Trường Đại học Nguyễn Tất
              Thành — NDEC là cộng đồng dành cho sinh viên yêu thích kinh tế số,
              công nghệ, dữ liệu và đổi mới sáng tạo cùng học tập, trải nghiệm
              và phát triển. Là nơi kết nối giữa doanh nghiệp và sinh viên, giúp
              sinh viên được mở rộng kiến thức, giao lưu, học hỏi và có thêm
              nhiều kinh nghiệm thực chiến. Xây dựng môi trường hoạt động năng
              động, chuyên nghiệp, phát huy được năng lực cá nhân của mỗi sinh
              viên.
            </p>
          </div>

          <div className="md:pt-1.5">
            <button
              type="button"
              onClick={() => setIsCategoriesOpen((prev) => !prev)}
              aria-expanded={isCategoriesOpen}
              className="flex w-full items-center justify-between gap-2 text-left text-base font-semibold text-ink transition-colors hover:text-primary md:w-auto md:justify-start"
            >
              <span>Chuyên mục</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
                className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                  isCategoriesOpen ? "rotate-180" : "rotate-0"
                }`}
              >
                <path
                  fillRule="evenodd"
                  d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
            {isCategoriesOpen && (
              <ul className="mt-3 space-y-2">
                {quickLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted transition-colors hover:text-primary"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="md:pt-1.5">
            <h3 className="text-base font-semibold text-ink">Kết nối với CLB</h3>
            <p className="mt-3 text-xs font-semibold text-primary uppercase md:whitespace-nowrap">
              CLB Kinh tế số, Khoa QTKD, Trường Đại học Nguyễn Tất Thành
            </p>
            <ul className="mt-2.5 space-y-2 text-sm text-muted">
              <li className="flex items-start gap-2">
                <span aria-hidden="true" className="shrink-0">
                  📞
                </span>
                <span className="md:whitespace-nowrap">
                  SĐT:{" "}
                  <a
                    href="tel:0337960063"
                    className="transition-colors hover:text-primary"
                  >
                    0337960063
                  </a>{" "}
                  (Lương Nguyễn Gia Huy)
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span aria-hidden="true" className="shrink-0">
                  ✉️
                </span>
                <span className="md:whitespace-nowrap">
                  Email:{" "}
                  <a
                    href="mailto:2500011610@nttu.edu.vn"
                    className="transition-colors hover:text-primary"
                  >
                    2500011610@nttu.edu.vn
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span aria-hidden="true" className="shrink-0">
                  🚩
                </span>
                <span>
                  Địa chỉ: Tầng 1, 331 Đỗ Mười, Phường An Phú Đông, TP. Hồ Chí
                  Minh, Việt Nam
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span aria-hidden="true" className="shrink-0">
                  🌐
                </span>
                <span className="md:whitespace-nowrap">
                  Website:{" "}
                  <a
                    href="https://fba.ntt.edu.vn/sinh-vien/clb-kinh-te-so/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-primary"
                  >
                    fba.ntt.edu.vn/sinh-vien/clb-kinh-te-so/
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span aria-hidden="true" className="shrink-0">
                  🌟
                </span>
                <span className="md:whitespace-nowrap">
                  Fanpage:{" "}
                  <a
                    href="https://www.facebook.com/CLBKinhTeSoNTTU/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-primary"
                  >
                    facebook.com/CLBKinhTeSoNTTU/
                  </a>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-6 text-center text-xs text-muted">
          © {new Date().getFullYear()} NDEC — CÂU LẠC BỘ KINH TẾ SỐ.
        </div>
      </div>
    </footer>
  );
}
