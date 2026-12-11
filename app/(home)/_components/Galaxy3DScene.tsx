"use client";

import { useEffect, useState } from "react";

interface Galaxy3DSceneProps {
  entered: boolean;
}

export function Galaxy3DScene({ entered }: Galaxy3DSceneProps) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const handleMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setTilt({ x: -ny * 2, y: nx * 2.5 });
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-ink [perspective:1400px]"
    >
      <style>{`
        @keyframes ndecCinemaZoom {
          0% {
            transform: scale(1.12) translate3d(0px, 6px, 0px);
          }
          100% {
            transform: scale(1.02) translate3d(-8px, -4px, 0px);
          }
        }
        @keyframes ndecLightSweep {
          0% {
            transform: translateX(-120%) skewX(-18deg);
            opacity: 0;
          }
          25% {
            opacity: 0.7;
          }
          75% {
            opacity: 0.7;
          }
          100% {
            transform: translateX(180%) skewX(-18deg);
            opacity: 0;
          }
        }
      `}</style>

      {/* Lớp ngoài: nghiêng 3D mượt theo chuột */}
      <div
        className="relative h-full w-full transition-transform duration-500 ease-out"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        }}
      >
        {/* Một lớp ảnh 3D gốc duy nhất sắc nét, không cắt ghép, thu phóng điện ảnh mượt */}
        <div
          className="relative h-full w-full"
          style={{
            animation: entered
              ? "ndecCinemaZoom 4.2s cubic-bezier(0.22, 1, 0.36, 1) forwards"
              : undefined,
          }}
        >
          <img
            src="/images/trang-chu/intro-bg.jpg"
            alt="Không gian 3D công nghệ số, bản đồ thế giới và biểu đồ tăng trưởng kinh tế NDEC"
            className="h-full w-full object-cover object-center"
          />

          {/* Ánh sáng lướt nhẹ nhàng qua khung cảnh 3D */}
          <div
            className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-primary-border/15 to-transparent mix-blend-screen"
            style={{
              animation: "ndecLightSweep 3.8s ease-in-out infinite",
            }}
          />
        </div>
      </div>
    </div>
  );
}
