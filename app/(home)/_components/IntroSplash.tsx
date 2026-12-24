"use client";

import { useEffect, useState } from "react";
import { Galaxy3DScene } from "./Galaxy3DScene";

const INTRO_STORAGE_KEY = "ndec_intro_seen";
const AUTO_DISMISS_MS = 3500;
const EXIT_DURATION_MS = 700;

type SplashPhase = "visible" | "leaving" | "done";

export function IntroSplash() {
  const [phase, setPhase] = useState<SplashPhase>("visible");
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(INTRO_STORAGE_KEY) === "1") {
        setPhase("done");
        return;
      }
    } catch {
      // Bỏ qua nếu trình duyệt chặn sessionStorage
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const frameId = requestAnimationFrame(() => {
      setEntered(true);
    });

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const displayDuration = prefersReducedMotion ? 1400 : AUTO_DISMISS_MS;

    let exitTimer: ReturnType<typeof setTimeout> | undefined;
    const dismissTimer = setTimeout(() => {
      setPhase("leaving");
      try {
        sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
      } catch {
        // Bỏ qua nếu trình duyệt chặn sessionStorage
      }
      document.body.style.overflow = previousOverflow;

      exitTimer = setTimeout(() => {
        setPhase("done");
      }, EXIT_DURATION_MS);
    }, displayDuration);

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(dismissTimer);
      if (exitTimer) clearTimeout(exitTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  if (phase === "done") return null;

  const isLeaving = phase === "leaving";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Màn hình giới thiệu Câu lạc bộ Kinh tế Số NDEC"
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-ink px-4 pb-20 pt-6 text-white transition-all duration-700 ease-out sm:pb-28 ${
        isLeaving
          ? "pointer-events-none scale-105 opacity-0"
          : "opacity-100"
      }`}
    >
      {/* Cảnh nền 3D bục công nghệ, bản đồ thế giới và biểu đồ tăng trưởng */}
      <Galaxy3DScene entered={entered} />

      {/* Không dùng nền kính xám; khối chữ & 3 logo bay thẳng từ dưới bục lên */}
      <div
        className={`relative z-10 flex w-full max-w-2xl flex-col items-center text-center transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          entered
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-32 scale-90 opacity-0"
        }`}
      >
        {/* 3 Logo đặt trên nền trắng, căn giữa */}
        <div
          className={`flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-primary-border/60 bg-surface px-4 py-2.5 shadow-xl [color-scheme:light] transition-all delay-100 duration-700 ease-out sm:gap-5 sm:px-6 ${
            entered ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0"
          }`}
        >
          <img
            src="/images/trang-chu/logo-truong-ntt.png"
            alt="Logo Trường Đại học Nguyễn Tất Thành"
            className="h-9 w-auto max-w-[145px] object-contain sm:h-11 sm:max-w-[185px]"
          />
          <div aria-hidden="true" className="h-8 w-px bg-border" />
          <img
            src="/images/trang-chu/logo-khoa-qtkd.png"
            alt="Logo Khoa Quản trị Kinh doanh Trường Đại học Nguyễn Tất Thành"
            className="h-9 w-auto max-w-[145px] object-contain sm:h-11 sm:max-w-[185px]"
          />
          <div aria-hidden="true" className="h-8 w-px bg-border" />
          <img
            src="/images/shared/logo-ndec.png"
            alt="Logo Câu lạc bộ Kinh tế Số NDEC"
            className="h-14 w-14 scale-110 object-contain sm:h-20 sm:w-20"
          />
        </div>

        <p
          className={`mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-primary-light drop-shadow-md transition-all delay-200 duration-700 ease-out sm:text-sm ${
            entered ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0"
          }`}
        >
          Câu Lạc Bộ Kinh tế số
        </p>

        <h2
          className={`mt-2 text-5xl font-bold tracking-[0.16em] text-white drop-shadow-lg [color-scheme:light] transition-all delay-300 duration-700 ease-out sm:text-6xl lg:text-7xl ${
            entered ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
          }`}
        >
          NDEC
        </h2>

        <p
          className={`mx-auto mt-3.5 text-balance text-sm font-medium leading-relaxed tracking-wide text-white/95 drop-shadow-md transition-all delay-500 duration-700 ease-out sm:whitespace-nowrap sm:text-base ${
            entered ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0"
          }`}
        >
          Kết nối tri thức, công nghệ và tư duy kinh tế số — kiến tạo giá trị phát triển bền vững.
        </p>

        {/* Thanh tiến trình tự động chuyển vào trang chủ */}
        <div className="mt-7 w-44 sm:w-56">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/25 backdrop-blur-xs">
            <div
              className={`h-full rounded-full bg-gradient-to-r from-primary-border to-white transition-all duration-[3300ms] ease-linear ${
                entered ? "w-full" : "w-0"
              }`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
