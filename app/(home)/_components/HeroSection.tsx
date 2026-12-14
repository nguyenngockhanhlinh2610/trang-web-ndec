"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, CalendarDays } from "lucide-react";
import { Badge, Button } from "@/components/shared";
import { DataFlowParticles } from "./DataFlowParticles";
import { useScrollMotion } from "./useScrollMotion";

export function HeroSection() {
  const containerRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const { progressRef, mouseRef } = useScrollMotion(containerRef);

  useEffect(() => {
    let rafId = 0;

    const syncContentOpacity = () => {
      const el = contentRef.current;
      if (el) {
        const p = progressRef.current;
        // Làm mờ dần khối chữ khi hạt bắt đầu hội tụ thành chữ "NDEC" ở chính giữa
        const fade = Math.max(0, Math.min(1, (p - 0.3) / 0.4));
        const opacity = 1 - fade;
        el.style.opacity = opacity.toFixed(3);
        el.style.transform = `translate3d(0, ${(-fade * 24).toFixed(1)}px, 0)`;
        el.style.pointerEvents = opacity < 0.2 ? "none" : "auto";
      }
      rafId = window.requestAnimationFrame(syncContentOpacity);
    };

    rafId = window.requestAnimationFrame(syncContentOpacity);
    return () => window.cancelAnimationFrame(rafId);
  }, [progressRef]);

  return (
    <section
      ref={containerRef}
      className="relative bg-ink text-white lg:min-h-[280vh]"
    >
      <div className="relative overflow-hidden py-16 md:py-20 lg:sticky lg:top-16 lg:flex lg:min-h-[calc(100vh-4rem)] lg:items-center lg:py-24">
        <img
          src="/images/trang-chu/hero-digital-economy.jpg"
          alt="Hình nền 3D kinh tế số, công nghệ và tăng trưởng của Câu lạc bộ Kinh tế Số NDEC"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[85%_center] opacity-65"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/95 via-ink/75 via-55% to-ink/35"
        />

        {/* Lớp 8.000 hạt dữ liệu 3D tương tác theo cuộn trang & con trỏ chuột */}
        <DataFlowParticles progressRef={progressRef} mouseRef={mouseRef} />

        <div
          ref={contentRef}
          className="relative z-10 mx-auto w-full max-w-6xl px-4 will-change-[opacity,transform] sm:px-6 lg:px-8"
        >
          <div className="grid items-center gap-8 lg:grid-cols-12">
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

            <div aria-hidden="true" className="hidden lg:col-span-5 lg:block lg:min-h-[300px]" />
          </div>
        </div>
      </div>
    </section>
  );
}
