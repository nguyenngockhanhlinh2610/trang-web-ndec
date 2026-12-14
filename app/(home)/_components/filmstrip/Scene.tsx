"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type WheelEvent as ReactWheelEvent,
} from "react";

export interface CarouselCharacterItem {
  id: string;
  name: string;
  role: string;
  description: string;
  image: string;
}

export interface FilmstripSceneProps {
  items: CarouselCharacterItem[];
  speed?: number;
  scale?: number;
  opacity?: number;
  hue?: number;
  saturation?: number;
  brightness?: number;
}

const CARD_WIDTH = 220;
const CARD_GAP = 24;
const CARD_STEP = CARD_WIDTH + CARD_GAP;

/**
 * Không gian 3D dải phim (Filmstrip) cong nhẹ trên nền tối,
 * tự động trôi mượt mà theo tốc độ `speed`, lặp vô tận và hỗ trợ kéo/hover.
 */
export function Scene({
  items,
  speed = 0.79,
  scale = 1.0,
  opacity = 1.0,
  hue = 0,
  saturation = 1.0,
  brightness = 1.0,
}: FilmstripSceneProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const offsetRef = useRef<number>(0);
  const velocityRef = useRef<number>(0);
  const draggingRef = useRef<{ active: boolean; lastX: number }>({
    active: false,
    lastX: 0,
  });
  const hoveredIdxRef = useRef<number | null>(null);
  const pointerXRef = useRef<number | null>(null);
  const smoothedSpeedRef = useRef<number>(speed * 42);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [stageWidth, setStageWidth] = useState<number>(960);

  // Nhân đôi danh sách khi ít phần tử để tạo vòng lặp filmstrip liền mạch
  const stripItems =
    items.length >= 6 ? items : [...items, ...items];
  const totalWidth = stripItems.length * CARD_STEP;

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateWidth = () => {
      setStageWidth(el.clientWidth || 960);
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let lastTime = performance.now();

    const animate = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!draggingRef.current.active) {
        let targetSpeed = prefersReducedMotion ? 0 : speed * 42;

        // Khi di chuột trong khung: dải phim chạy theo hướng của con trỏ chuột
        if (!prefersReducedMotion && pointerXRef.current !== null) {
          const deadZone = 0.08;
          const nx = pointerXRef.current;
          if (Math.abs(nx) <= deadZone) {
            targetSpeed = 0;
          } else {
            // Chuột sang phải (nx > 0) -> offset giảm -> thẻ chạy sang phải; chuột sang trái (nx < 0) -> thẻ chạy sang trái
            targetSpeed = -nx * speed * 260;
          }
        }

        smoothedSpeedRef.current +=
          (targetSpeed - smoothedSpeedRef.current) * 0.08;
        offsetRef.current +=
          (smoothedSpeedRef.current + velocityRef.current) * dt;
        velocityRef.current *= 0.92;
      }

      const halfTotal = totalWidth / 2;
      const maxSpan = Math.max(stageWidth * 0.55, 360);

      for (let i = 0; i < stripItems.length; i++) {
        const cardEl = cardRefs.current[i];
        if (!cardEl) continue;

        // Tính vị trí vòng lặp vô tận quanh tâm (-halfTotal .. +halfTotal)
        let rawX = (i * CARD_STEP - offsetRef.current) % totalWidth;
        if (rawX < -halfTotal) rawX += totalWidth;
        if (rawX > halfTotal) rawX -= totalWidth;

        // Độ cong 3D nhẹ kiểu dải phim (filmstrip arc)
        const normalized = Math.max(-1.4, Math.min(1.4, rawX / maxSpan));
        const rotateY = normalized * -24;
        const translateZ = -Math.abs(normalized) * 95;
        const isHovered = hoveredIdxRef.current === i;
        const cardScale = isHovered ? 1.07 : 1 - Math.abs(normalized) * 0.06;
        const cardOpacity = Math.max(0.18, 1 - Math.abs(normalized) * 0.45);

        cardEl.style.transform = `translate3d(${rawX.toFixed(1)}px, 0px, ${
          (translateZ + (isHovered ? 48 : 0)).toFixed(1)
        }px) rotateY(${rotateY.toFixed(2)}deg) scale(${cardScale.toFixed(3)})`;
        cardEl.style.opacity = cardOpacity.toFixed(3);
        cardEl.style.zIndex = String(isHovered ? 40 : Math.round(20 - Math.abs(normalized) * 10));
      }

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(rafId);
  }, [speed, stripItems.length, totalWidth, stageWidth]);

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    draggingRef.current = { active: true, lastX: e.clientX };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width > 0) {
      const normalized = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerXRef.current = Math.max(-1, Math.min(1, normalized));
    }

    if (!draggingRef.current.active) return;
    const dx = e.clientX - draggingRef.current.lastX;
    draggingRef.current.lastX = e.clientX;
    offsetRef.current -= dx;
    velocityRef.current = -dx * 12;
  };

  const handlePointerLeave = () => {
    pointerXRef.current = null;
  };

  const handlePointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current.active) return;
    draggingRef.current.active = false;
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  const handleWheel = (e: ReactWheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      offsetRef.current += e.deltaX * 0.8;
    } else if (e.shiftKey) {
      offsetRef.current += e.deltaY * 0.8;
    }
  };

  return (
    <div
      ref={stageRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerLeave={handlePointerLeave}
      onWheel={handleWheel}
      className="relative h-[340px] w-full cursor-grab select-none overflow-hidden rounded-2xl bg-ink active:cursor-grabbing sm:h-[370px]"
      style={{
        perspective: "1100px",
        opacity,
        transform: `scale(${scale})`,
        filter: `hue-rotate(${hue}deg) saturate(${saturation}) brightness(${brightness})`,
      }}
    >
      {/* Đường viền lỗ đục phim (filmstrip perforations) trên & dưới */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 flex h-6 items-center justify-between gap-3 border-b border-white/10 bg-ink/80 px-4"
      >
        {Array.from({ length: 18 }).map((_, idx) => (
          <span
            key={idx}
            className="h-2.5 w-4 rounded-sm border border-white/15 bg-white/10"
          />
        ))}
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex h-6 items-center justify-between gap-3 border-t border-white/10 bg-ink/80 px-4"
      >
        {Array.from({ length: 18 }).map((_, idx) => (
          <span
            key={idx}
            className="h-2.5 w-4 rounded-sm border border-white/15 bg-white/10"
          />
        ))}
      </div>

      {/* Ánh sáng mờ chuyển sắc ở hai mép giúp dải phim chìm dần vào nền tối */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-30 w-16 bg-gradient-to-r from-ink to-transparent sm:w-24"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-30 w-16 bg-gradient-to-l from-ink to-transparent sm:w-24"
      />

      {/* Sân khấu 3D chứa các khung hình nhân vật */}
      <div
        className="relative flex h-full w-full items-center justify-center"
        style={{ transformStyle: "preserve-3d" }}
      >
        {stripItems.map((item, idx) => {
          const isCardHovered = hoveredId === `${item.id}-${idx}`;
          return (
            <div
              key={`${item.id}-${idx}`}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              onMouseEnter={() => {
                hoveredIdxRef.current = idx;
                setHoveredId(`${item.id}-${idx}`);
              }}
              onMouseLeave={() => {
                hoveredIdxRef.current = null;
                setHoveredId(null);
              }}
              className={`absolute left-1/2 top-1/2 -ml-[110px] -mt-[132px] h-[264px] w-[220px] overflow-hidden rounded-xl border bg-ink/90 shadow-2xl transition-colors duration-200 ${
                isCardHovered
                  ? "border-primary-border ring-2 ring-primary-border/40"
                  : "border-white/15"
              }`}
            >
              <img
                src={item.image}
                alt={`Chân dung ${item.name} - ${item.role}`}
                draggable={false}
                className="h-[168px] w-full object-cover"
              />
              <div className="flex h-[96px] flex-col justify-between bg-gradient-to-b from-ink/95 to-ink p-3">
                <div>
                  <p className="truncate text-sm font-bold text-white">
                    {item.name}
                  </p>
                  <p className="truncate text-[11px] font-semibold text-primary-border">
                    {item.role}
                  </p>
                </div>
                <p className="line-clamp-2 text-[11px] leading-snug text-white/75">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
