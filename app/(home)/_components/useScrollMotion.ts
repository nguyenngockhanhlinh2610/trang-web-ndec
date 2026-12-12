"use client";

import { useEffect, useRef, type RefObject } from "react";

interface ScrollMotionResult {
  progressRef: RefObject<number>;
  mouseRef: RefObject<{ x: number; y: number }>;
}

/**
 * Đồng bộ tiến độ cuộn trang và tọa độ con trỏ chuột theo vòng lặp requestAnimationFrame
 * với phép nội suy mượt (lerp), không cần thư viện ngoài.
 */
export function useScrollMotion(
  containerRef: RefObject<HTMLElement | null>
): ScrollMotionResult {
  const progressRef = useRef<number>(0);
  const mouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let targetProgress = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let rafId = 0;

    const updateScrollTarget = () => {
      const el = containerRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const scrollableDistance = Math.max(1, el.offsetHeight - window.innerHeight);
      const scrolled = Math.max(0, -rect.top);
      targetProgress = Math.min(1, Math.max(0, scrolled / scrollableDistance));
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (prefersReducedMotion) return;
      targetMouseX = (event.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    const tick = () => {
      const ease = prefersReducedMotion ? 1 : 0.025;
      progressRef.current += (targetProgress - progressRef.current) * ease;
      mouseRef.current.x += (targetMouseX - mouseRef.current.x) * ease;
      mouseRef.current.y += (targetMouseY - mouseRef.current.y) * ease;

      rafId = window.requestAnimationFrame(tick);
    };

    updateScrollTarget();
    window.addEventListener("scroll", updateScrollTarget, { passive: true });
    window.addEventListener("resize", updateScrollTarget, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("scroll", updateScrollTarget);
      window.removeEventListener("resize", updateScrollTarget);
      window.removeEventListener("pointermove", handlePointerMove);
      window.cancelAnimationFrame(rafId);
    };
  }, [containerRef]);

  return { progressRef, mouseRef };
}
