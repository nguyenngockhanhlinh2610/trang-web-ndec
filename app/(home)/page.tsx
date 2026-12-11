import { Badge, Button, Card, Section } from "@/components/shared";
import { StatsStrip } from "./_components/StatsStrip";
import { QuickPreviewSections } from "./_components/QuickPreviewSections";
import { MemberCtaBanner } from "./_components/MemberCtaBanner";

export default function HomePage() {
  return (
    <>
      {/* Phần đầu (Hero): Lời chào nổi bật, giới thiệu ngắn, 2 nút CTA và ảnh minh họa */}
      <Section className="bg-gradient-to-b from-primary-light via-primary-light/40 to-surface pt-10 pb-12 md:pt-14 md:pb-16">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Badge>Chào mừng đến với CLB Kinh tế Số NDEC</Badge>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-5xl lg:leading-[1.12]">
              Kết nối tri thức,{" "}
              <span className="text-primary">kiến tạo giá trị số</span> cùng sinh viên NDEC
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              Câu lạc bộ Kinh tế Số (NDEC) là cộng đồng học thuật và thực hành năng động,
              nơi sinh viên cùng khám phá kinh tế số, phân tích dữ liệu, công nghệ tài chính
              (Fintech) và phát triển dự án thực tế.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="/ung-tuyen" size="lg">
                Ứng tuyển ngay
              </Button>
              <Button href="/su-kien" variant="outline" size="lg">
                Khám phá sự kiện
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Card className="overflow-hidden border-primary-border bg-surface p-2 shadow-sm">
              <img
                src="/images/trang-chu/hero-ndec.jpg"
                alt="Hình ảnh minh họa Câu lạc bộ Kinh tế Số NDEC kết nối tri thức và công nghệ"
                className="aspect-[16/10] w-full rounded-xl object-cover"
              />
            </Card>
          </div>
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
