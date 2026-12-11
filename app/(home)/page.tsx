import { Badge, Button, Section } from "@/components/shared";
import { StatsStrip } from "./_components/StatsStrip";
import { QuickPreviewSections } from "./_components/QuickPreviewSections";
import { MemberCtaBanner } from "./_components/MemberCtaBanner";

export default function HomePage() {
  return (
    <>
      {/* Phần đầu (Hero): Ảnh nền 3D thiên hà, lời chào nổi bật, giới thiệu ngắn và 2 nút CTA */}
      <Section className="relative overflow-hidden bg-ink py-16 text-white md:py-24">
        <img
          src="/images/trang-chu/hero-galaxy.jpg"
          alt="Hình nền 3D phong cách thiên hà của Câu lạc bộ Kinh tế Số NDEC"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/60 to-ink/15"
        />

        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Badge className="border-primary-border/40 bg-primary/25 text-primary-light">
              Chào mừng đến với CLB Kinh tế Số NDEC
            </Badge>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl lg:leading-[1.12]">
              Kết nối tri thức,{" "}
              <span className="text-primary-border">kiến tạo giá trị số</span> cùng sinh viên NDEC
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-primary-light/90 sm:text-lg">
              Câu lạc bộ Kinh tế Số (NDEC) là cộng đồng học thuật và thực hành năng động,
              nơi sinh viên cùng khám phá kinh tế số, phân tích dữ liệu, công nghệ tài chính
              (Fintech) và phát triển dự án thực tế.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/ung-tuyen" size="lg">
                Ứng tuyển ngay
              </Button>
              <Button
                href="/su-kien"
                variant="outline"
                size="lg"
                className="border-primary-border/50 bg-ink/40 text-white hover:border-primary-border hover:bg-primary/30 hover:text-white"
              >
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
