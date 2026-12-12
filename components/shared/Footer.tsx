import Image from "next/image";
import Link from "next/link";

const quickLinks = [
  { href: "/", label: "Trang chủ" },
  { href: "/tin-tuc", label: "Tin tức" },
  { href: "/su-kien", label: "Sự kiện" },
  { href: "/cuoc-thi", label: "Cuộc thi" },
  { href: "/ung-tuyen", label: "Ứng tuyển thành viên" },
  { href: "/dieu-le-clb", label: "Điều lệ CLB" },
  { href: "/ve-nganh-kinh-te-so", label: "Về ngành Kinh tế số" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5 text-base font-bold text-ink">
              <Image
                src="/images/shared/logo-ndec.png"
                alt="Logo NDEC - CÂU LẠC BỘ KINH TẾ SỐ"
                width={40}
                height={40}
                className="h-10 w-10 shrink-0 object-contain"
              />
              <span>NDEC - CÂU LẠC BỘ KINH TẾ SỐ</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Cổng thông tin chính thức của Câu lạc bộ Kinh tế số (NDEC) — nơi
              kết nối sinh viên, chia sẻ kiến thức, tổ chức sự kiện và các cuộc
              thi học thuật.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ink">Chuyên mục</h3>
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
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ink">Kết nối với CLB</h3>
            <p className="mt-3 text-xs font-semibold tracking-wide text-primary uppercase">
              CLB Kinh tế số, Khoa QTKD, Trường Đại học Nguyễn Tất Thành
            </p>
            <ul className="mt-2.5 space-y-2 text-sm text-muted">
              <li>
                📞 SĐT:{" "}
                <a
                  href="tel:0337960063"
                  className="transition-colors hover:text-primary"
                >
                  0337960063
                </a>{" "}
                (Lương Nguyễn Gia Huy)
              </li>
              <li>
                ✉️ Email:{" "}
                <a
                  href="mailto:2500011610@nttu.edu.vn"
                  className="transition-colors hover:text-primary"
                >
                  2500011610@nttu.edu.vn
                </a>
              </li>
              <li>
                🚩 Địa chỉ: Tầng 1, 331 Đỗ Mười, Phường An Phú Đông, TP. Hồ Chí
                Minh, Việt Nam
              </li>
              <li>
                🌐 Website:{" "}
                <a
                  href="https://fba.ntt.edu.vn/sinh-vien/clb-kinh-te-so/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-all transition-colors hover:text-primary"
                >
                  fba.ntt.edu.vn/sinh-vien/clb-kinh-te-so/
                </a>
              </li>
              <li>
                🌟 Fanpage:{" "}
                <a
                  href="https://www.facebook.com/CLBKinhTeSoNTTU/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-all transition-colors hover:text-primary"
                >
                  facebook.com/CLBKinhTeSoNTTU/
                </a>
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
