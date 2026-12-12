import { ArrowRight, CalendarDays } from "lucide-react";
import { Badge, Button, Section } from "@/components/shared";
import { IntroSplash } from "./_components/IntroSplash";
import { StatsStrip } from "./_components/StatsStrip";
import { QuickPreviewSections } from "./_components/QuickPreviewSections";
import { MemberCtaBanner } from "./_components/MemberCtaBanner";

export default function HomePage() {
  return (
    <>
      {/* Màn hình mở đầu 3D hiển thị tên CLB, Khoa, Trường trước khi vào trang chủ */}
      <IntroSplash />

      {/* Phần đầu (Hero): Ảnh nền 3D kinh tế số, lời chào nổi bật, giới thiệu ngắn và 2 nút CTA */}
      <Section className="relative overflow-hidden bg-ink py-16 text-white md:py-20 lg:py-24">
        <img
          src="/images/trang-chu/hero-digital-economy.jpg"
          alt="Hình nền 3D kinh tế số, công nghệ và tăng trưởng của Câu lạc bộ Kinh tế Số NDEC"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[85%_center]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/95 via-ink/70 via-55% to-ink/10"
        />

        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
          <div className="max-w-2xl lg:col-span-7">
            <Badge className="!border-primary-light/40 !bg-ink/60 !text-white backdrop-blur-sm">
              Chào mừng đến với CLB Kinh tế Số NDEC
            </Badge>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-white drop-shadow-sm sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
              Kết nối tri thức,{" "}
              <span className="text-primary-light">kiến tạo giá trị số</span> cùng Câu Lạc Bộ{" "}
              <span className="whitespace-nowrap">Kinh tế số - NDEC</span>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/95 drop-shadow-sm sm:text-lg">
              Trực thuộc Khoa Quản trị Kinh doanh, Trường Đại học Nguyễn Tất Thành – NDEC là
              cộng đồng dành cho sinh viên yêu thích kinh tế số, công nghệ, dữ liệu và đổi mới
              sáng tạo cùng học tập, trải nghiệm và phát triển.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/ung-tuyen" size="lg">
                Ứng tuyển ngay
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="/su-kien" variant="secondary" size="lg">
                <CalendarDays className="h-4 w-4" aria-hidden="true" />
                Khám phá sự kiện
              </Button>
            </div>
          </div>

          <div aria-hidden="true" className="hidden lg:col-span-5 lg:block lg:min-h-[260px]" />
        </div>
      </Section>

      {/* 4 con số ấn tượng về CLB */}
      <StatsStrip />

      {/* 3 khối xem nhanh: Tin tức mới nhất, Sự kiện sắp tới, Cuộc thi nổi bật */}
      <QuickPreviewSections />

      {/* Khung kêu gọi đăng ký thành viên ở cuối trang */}
      <MemberCtaBanner />
    </>
  );
}
