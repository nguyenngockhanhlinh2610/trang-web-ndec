import type { Metadata } from "next";
import { CtaSection } from "./_components/CtaSection";
import { HeroSection } from "./_components/HeroSection";
import { HighlightsSection } from "./_components/HighlightsSection";
import { StatsSection } from "./_components/StatsSection";

export const metadata: Metadata = {
  title: "Trang chủ",
  description:
    "Trang chủ Câu lạc bộ Kinh tế số (NDEC) — Cập nhật tin tức, sự kiện, cuộc thi và thông tin ứng tuyển thành viên mới.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <HighlightsSection />
      <CtaSection />
    </>
  );
}
