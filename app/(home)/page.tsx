import { IntroSplash } from "./_components/IntroSplash";
import { HeroSection } from "./_components/HeroSection";
import { StatsStrip } from "./_components/StatsStrip";
import { QuickPreviewSections } from "./_components/QuickPreviewSections";
import { MemberCtaBanner } from "./_components/MemberCtaBanner";

export default function HomePage() {
  return (
    <>
      {/* Màn hình mở đầu 3D hiển thị tên CLB, Khoa, Trường trước khi vào trang chủ */}
      <IntroSplash />

      {/* Phần đầu (Hero) với 8.000 hạt dữ liệu 3D tương tác theo cuộn trang & con trỏ chuột */}
      <HeroSection />

      {/* 4 con số ấn tượng về CLB */}
      <StatsStrip />

      {/* 3 khối xem nhanh: Tin tức mới nhất, Sự kiện sắp tới, Cuộc thi nổi bật */}
      <QuickPreviewSections />

      {/* Khung kêu gọi đăng ký thành viên ở cuối trang */}
      <MemberCtaBanner />
    </>
  );
}
