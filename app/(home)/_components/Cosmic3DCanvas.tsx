"use client";

import { useEffect, useRef } from "react";

interface Point3D {
  x: number;
  y: number;
  z: number;
  size?: number;
  alpha?: number;
}

export function Cosmic3DCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = canvas.clientWidth || 1200;
    let height = canvas.clientHeight || 600;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      if (!canvas) return;
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || 560;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    // 1. 3D Cosmic Starfield / Data Particles
    const stars: Point3D[] = Array.from({ length: 110 }, () => ({
      x: (Math.random() - 0.5) * 1600,
      y: (Math.random() - 0.5) * 900,
      z: Math.random() * 900 + 100,
      size: Math.random() * 1.6 + 0.6,
      alpha: Math.random() * 0.55 + 0.25,
    }));

    // 2. Fibonacci Sphere Data Nodes for the 3D Digital Globe
    const globeNodes: Point3D[] = [];
    const NODE_COUNT = 72;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < NODE_COUNT; i++) {
      const y = 1 - (i / (NODE_COUNT - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      globeNodes.push({
        x: Math.cos(theta) * r,
        y,
        z: Math.sin(theta) * r,
      });
    }

    // Mouse parallax state
    const targetMouse = { x: 0, y: 0 };
    const currentMouse = { x: 0, y: 0 };

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetMouse.x = nx * 0.28;
      targetMouse.y = ny * 0.18;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let animId = 0;
    let time = 0;

    const rotateY = (p: Point3D, angle: number): Point3D => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      return {
        x: p.x * cos - p.z * sin,
        y: p.y,
        z: p.x * sin + p.z * cos,
      };
    };

    const rotateX = (p: Point3D, angle: number): Point3D => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      return {
        x: p.x,
        y: p.y * cos - p.z * sin,
        z: p.y * sin + p.z * cos,
      };
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (!prefersReducedMotion) {
        time += 0.008;
      }

      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.05;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.05;

      // Draw 3D drifting cosmic particles
      const fov = 520;
      stars.forEach((star) => {
        if (!prefersReducedMotion) {
          star.z -= 0.7;
          if (star.z < 60) star.z = 1000;
        }
        const scale = fov / star.z;
        const sx = width * 0.5 + (star.x + currentMouse.x * 180) * scale;
        const sy = height * 0.5 + (star.y + currentMouse.y * 120) * scale;

        if (sx >= -10 && sx <= width + 10 && sy >= -10 && sy <= height + 10) {
          const r = (star.size || 1) * scale * 0.85;
          const fade = Math.min(1, (1000 - star.z) / 300) * (star.alpha || 0.5);
          ctx.beginPath();
          ctx.arc(sx, sy, Math.max(0.4, r), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(191, 219, 254, ${fade.toFixed(3)})`;
          ctx.fill();
        }
      });

      // Draw interactive 3D Digital Globe on the right side (hidden on very narrow screens to avoid clutter)
      if (width >= 768) {
        const centerX = width * 0.75 + currentMouse.x * 28;
        const centerY = height * 0.52 + currentMouse.y * 20;
        const radius = Math.min(width, height) * 0.25;

        const rotY = time * 0.45 + currentMouse.x * 0.9;
        const rotX = 0.28 + currentMouse.y * 0.5;

        // Subtle atmospheric halo
        const halo = ctx.createRadialGradient(
          centerX,
          centerY,
          radius * 0.3,
          centerX,
          centerY,
          radius * 1.45
        );
        halo.addColorStop(0, "rgba(2, 132, 199, 0.14)");
        halo.addColorStop(0.6, "rgba(29, 78, 216, 0.06)");
        halo.addColorStop(1, "rgba(29, 78, 216, 0)");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius * 1.45, 0, Math.PI * 2);
        ctx.fill();

        // Transform globe nodes
        const projected = globeNodes.map((node) => {
          const p1 = rotateY(node, rotY);
          const p2 = rotateX(p1, rotX);
          const perspective = 3.4 / (3.4 - p2.z);
          return {
            x: centerX + p2.x * radius * perspective,
            y: centerY + p2.y * radius * perspective,
            z: p2.z,
          };
        });

        // Draw network links between nearby front-facing nodes
        ctx.lineWidth = 0.8;
        for (let i = 0; i < projected.length; i++) {
          const a = projected[i];
          if (a.z < -0.25) continue;
          for (let j = i + 1; j < projected.length; j++) {
            const b = projected[j];
            if (b.z < -0.25) continue;
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const dist = Math.hypot(dx, dy);
            if (dist < radius * 0.48) {
              const alpha = (1 - dist / (radius * 0.48)) * 0.28;
              ctx.strokeStyle = `rgba(191, 219, 254, ${alpha.toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }

        // Draw nodes
        projected.forEach((p, idx) => {
          const depthAlpha = Math.max(0.12, (p.z + 1) * 0.45);
          const nodeSize = idx % 5 === 0 ? 2.6 : 1.7;
          ctx.beginPath();
          ctx.arc(p.x, p.y, nodeSize, 0, Math.PI * 2);
          ctx.fillStyle =
            idx % 5 === 0
              ? `rgba(239, 246, 255, ${depthAlpha.toFixed(3)})`
              : `rgba(191, 219, 254, ${depthAlpha.toFixed(3)})`;
          ctx.fill();
        });

        // Tilted orbital ring
        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(-0.32 + currentMouse.x * 0.15);
        ctx.strokeStyle = "rgba(191, 219, 254, 0.32)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(0, 0, radius * 1.34, radius * 0.36, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("pointermove", onPointerMove);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
    />
  );
}
