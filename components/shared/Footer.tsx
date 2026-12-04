import Image from "next/image";
import Link from "next/link";

const quickLinks = [
  { href: "/", label: "Trang chủ" },
  { href: "/tin-tuc", label: "Tin tức" },
  { href: "/su-kien", label: "Sự kiện" },
  { href: "/cuoc-thi", label: "Cuộc thi" },
  { href: "/ung-tuyen", label: "Ứng tuyển thành viên" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5 text-base font-bold text-ink">
              <Image
                src="/images/shared/logoclb.png.png"
                alt="Logo CLB NDEC - Câu Lạc Bộ Kinh tế số"
                width={36}
                height={36}
                className="h-9 w-9 shrink-0 rounded-lg object-contain"
              />
              <span>CLB NDEC - Câu Lạc Bộ Kinh tế số</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Cổng thông tin chính thức của Câu lạc bộ NDEC — nơi kết nối sinh viên,
              chia sẻ kiến thức, tổ chức sự kiện và các cuộc thi học thuật.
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
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li>Email: clbndec@example.edu.vn</li>
              <li>Fanpage: Câu lạc bộ NDEC</li>
              <li>Địa điểm sinh hoạt: Cập nhật sau</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-6 text-center text-xs text-muted">
          © {new Date().getFullYear()} CLB NDEC. Dự án phát triển bởi nhóm 5 thành viên.
        </div>
      </div>
    </footer>
  );
}
