"use client";

import { useEffect, useRef, type RefObject } from "react";
import {
  PARTICLE_COUNT,
  createFibonacciSpherePositions,
  createFlowScatterPositions,
  createParticleColors,
  sampleTextCanvasPositions,
} from "./particleGeometry";

interface DataFlowParticlesProps {
  progressRef: RefObject<number>;
  mouseRef: RefObject<{ x: number; y: number }>;
}

const VERTEX_SHADER_SOURCE = `
  attribute vec3 aSphere;
  attribute vec3 aScatter;
  attribute vec3 aText;
  attribute vec3 aColor;

  uniform float uProgress;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uAspect;
  uniform float uPixelRatio;
  uniform float uOffsetX;

  varying vec3 vColor;
  varying float vAlpha;

  mat2 rot2D(float angle) {
    float s = sin(angle);
    float c = cos(angle);
    return mat2(c, -s, s, c);
  }

  void main() {
    float p = clamp(uProgress, 0.0, 1.0);

    // Giai đoạn 1 (0.04 -> 0.35): mặt cầu Fibonacci xoay chậm -> bung tỏa khắp màn hình
    float phase1 = smoothstep(0.04, 0.35, p);
    // Giai đoạn 2 (0.38 -> 0.72): tụ chậm thành chữ "NDEC"; khoảng 0.72 -> 1.0 giữ chữ NDEC hiện rõ trước khi cuộn xuống dưới
    float phase2 = smoothstep(0.38, 0.72, p);

    // Xoay chậm mặt cầu ở đầu trang
    vec3 spherePos = aSphere;
    float spinAngle = uTime * 0.14;
    spherePos.xz = rot2D(spinAngle) * spherePos.xz;
    spherePos.yz = rot2D(0.24) * spherePos.yz;

    // Dòng chảy phân tán gợn sóng nhẹ
    vec3 scatterPos = aScatter;
    scatterPos.y += sin(uTime * 1.1 + aScatter.x * 2.5) * 0.09;
    scatterPos.z += cos(uTime * 0.9 + aScatter.y * 2.5) * 0.08;

    vec3 basePos = mix(spherePos, scatterPos, phase1);
    vec3 finalPos = mix(basePos, aText, phase2);

    // Nghiêng nhẹ theo con trỏ chuột (parallax 3D)
    float tiltY = uMouse.x * 0.22;
    float tiltX = -uMouse.y * 0.16;
    finalPos.xz = rot2D(tiltY) * finalPos.xz;
    finalPos.yz = rot2D(tiltX) * finalPos.yz;

    float depth = 3.2 - finalPos.z;
    float perspective = 1.95 / max(1.2, depth);

    // Khi ở đầu trang: lệch sang phải để nhường vùng chữ; khi thành chữ NDEC: dịch vào chính giữa
    float currentOffsetX = mix(uOffsetX, 0.0, phase2);

    vec2 projected = vec2(
      (finalPos.x * perspective) / max(0.75, uAspect) + currentOffsetX,
      finalPos.y * perspective
    );

    gl_Position = vec4(projected, 0.0, 1.0);

    float sizeScale = mix(5.8, 5.4, phase2);
    gl_PointSize = sizeScale * uPixelRatio * perspective;

    vColor = aColor;
    vAlpha = mix(0.78, 1.0, phase2);
  }
`;

const FRAGMENT_SHADER_SOURCE = `
  precision mediump float;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float dist = length(uv);
    if (dist > 0.5) discard;

    // Phát sáng mềm (premultiplied alpha cho AdditiveBlending ổn định trên mọi GPU)
    float glow = pow(1.0 - dist * 2.0, 1.75);
    float alpha = glow * vAlpha;
    gl_FragColor = vec4(vColor * alpha, alpha);
  }
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export function DataFlowParticles({
  progressRef,
  mouseRef,
}: DataFlowParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const spherePositions = createFibonacciSpherePositions(PARTICLE_COUNT, 1.28);
    const scatterPositions = createFlowScatterPositions(PARTICLE_COUNT);
    const textPositions = sampleTextCanvasPositions("NDEC", PARTICLE_COUNT);
    const colors = createParticleColors(PARTICLE_COUNT);

    // Thử khởi tạo WebGL trước
    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: true,
    });

    if (gl) {
      const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SOURCE);
      const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SOURCE);
      const program = vs && fs ? gl.createProgram() : null;

      if (program && vs && fs) {
        gl.attachShader(program, vs);
        gl.attachShader(program, fs);
        gl.linkProgram(program);

        if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
          gl.useProgram(program);

          const bindAttribute = (
            data: Float32Array,
            attribName: string
          ): WebGLBuffer | null => {
            const buffer = gl.createBuffer();
            if (!buffer) return null;
            gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
            gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
            const loc = gl.getAttribLocation(program, attribName);
            if (loc >= 0) {
              gl.enableVertexAttribArray(loc);
              gl.vertexAttribPointer(loc, 3, gl.FLOAT, false, 0, 0);
            }
            return buffer;
          };

          const buffers = [
            bindAttribute(spherePositions, "aSphere"),
            bindAttribute(scatterPositions, "aScatter"),
            bindAttribute(textPositions, "aText"),
            bindAttribute(colors, "aColor"),
          ];

          const uProgressLoc = gl.getUniformLocation(program, "uProgress");
          const uTimeLoc = gl.getUniformLocation(program, "uTime");
          const uMouseLoc = gl.getUniformLocation(program, "uMouse");
          const uAspectLoc = gl.getUniformLocation(program, "uAspect");
          const uPixelRatioLoc = gl.getUniformLocation(program, "uPixelRatio");
          const uOffsetXLoc = gl.getUniformLocation(program, "uOffsetX");

          gl.enable(gl.BLEND);
          gl.blendFunc(gl.ONE, gl.ONE);
          gl.clearColor(0, 0, 0, 0);

          let pixelRatio = 1;
          let aspect = 1;
          let offsetX = 0.36;

          const resize = () => {
            const parent = canvas.parentElement;
            if (!parent) return;
            pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
            const width = parent.clientWidth;
            const height = parent.clientHeight;
            canvas.width = Math.max(1, Math.floor(width * pixelRatio));
            canvas.height = Math.max(1, Math.floor(height * pixelRatio));
            gl.viewport(0, 0, canvas.width, canvas.height);
            aspect = width / Math.max(1, height);
            offsetX = width >= 1024 ? 0.36 : 0;
          };

          resize();
          window.addEventListener("resize", resize);

          let rafId = 0;
          const startTime = performance.now();

          const render = (now: number) => {
            const elapsed = prefersReducedMotion ? 0 : (now - startTime) * 0.001;

            gl.clear(gl.COLOR_BUFFER_BIT);
            gl.uniform1f(uProgressLoc, progressRef.current);
            gl.uniform1f(uTimeLoc, elapsed);
            gl.uniform2f(uMouseLoc, mouseRef.current.x, mouseRef.current.y);
            gl.uniform1f(uAspectLoc, aspect);
            gl.uniform1f(uPixelRatioLoc, pixelRatio);
            gl.uniform1f(uOffsetXLoc, offsetX);

            gl.drawArrays(gl.POINTS, 0, PARTICLE_COUNT);
            rafId = window.requestAnimationFrame(render);
          };

          rafId = window.requestAnimationFrame(render);

          return () => {
            window.removeEventListener("resize", resize);
            window.cancelAnimationFrame(rafId);
            buffers.forEach((buf) => {
              if (buf) gl.deleteBuffer(buf);
            });
            gl.deleteProgram(program);
            gl.deleteShader(vs);
            gl.deleteShader(fs);
          };
        }
      }
    }

    // Fallback sang Canvas 2D nếu môi trường không hỗ trợ WebGL
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize2D = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize2D();
    window.addEventListener("resize", resize2D);

    let rafId = 0;
    const startTime = performance.now();

    const render2D = (now: number) => {
      const elapsed = prefersReducedMotion ? 0 : (now - startTime) * 0.001;
      const p = Math.max(0, Math.min(1, progressRef.current));
      const phase1 = smoothstep(0.04, 0.35, p);
      const phase2 = smoothstep(0.38, 0.72, p);

      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";

      const spin = elapsed * 0.14;
      const cosSpin = Math.cos(spin);
      const sinSpin = Math.sin(spin);
      const cosTilt = Math.cos(0.24);
      const sinTilt = Math.sin(0.24);

      const tiltY = mouseRef.current.x * 0.22;
      const tiltX = -mouseRef.current.y * 0.16;
      const cosMy = Math.cos(tiltY);
      const sinMy = Math.sin(tiltY);
      const cosMx = Math.cos(tiltX);
      const sinMx = Math.sin(tiltX);

      const centerX =
        width >= 1024 ? width * (0.68 - 0.18 * phase2) : width * 0.5;
      const centerY = height * 0.5;
      const scale = Math.min(width, height) * 0.36;

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const idx = i * 3;

        // Xoay mặt cầu Fibonacci
        const sx0 = spherePositions[idx];
        const sy0 = spherePositions[idx + 1];
        const sz0 = spherePositions[idx + 2];

        const sx1 = sx0 * cosSpin - sz0 * sinSpin;
        const sz1 = sx0 * sinSpin + sz0 * cosSpin;
        const sy2 = sy0 * cosTilt - sz1 * sinTilt;
        const sz2 = sy0 * sinTilt + sz1 * cosTilt;

        // Dòng chảy phân tán
        const fx = scatterPositions[idx];
        const fy =
          scatterPositions[idx + 1] + Math.sin(elapsed * 1.1 + fx * 2.5) * 0.09;
        const fz =
          scatterPositions[idx + 2] + Math.cos(elapsed * 0.9 + fy * 2.5) * 0.08;

        const bx = sx1 + (fx - sx1) * phase1;
        const by = sy2 + (fy - sy2) * phase1;
        const bz = sz2 + (fz - sz2) * phase1;

        const tx = textPositions[idx];
        const ty = textPositions[idx + 1];
        const tz = textPositions[idx + 2];

        let px = bx + (tx - bx) * phase2;
        let py = by + (ty - by) * phase2;
        let pz = bz + (tz - bz) * phase2;

        // Parallax chuột
        const rx = px * cosMy - pz * sinMy;
        const rz = px * sinMy + pz * cosMy;
        const ry = py * cosMx - rz * sinMx;
        const rz2 = py * sinMx + rz * cosMx;
        px = rx;
        py = ry;
        pz = rz2;

        const perspective = 2.2 / Math.max(1.2, 3.2 - pz);
        const screenX = centerX + px * scale * perspective;
        const screenY = centerY - py * scale * perspective;

        const r = Math.round(colors[idx] * 255);
        const g = Math.round(colors[idx + 1] * 255);
        const b = Math.round(colors[idx + 2] * 255);
        const alpha = 0.62 + 0.38 * phase2;
        const size = (2.4 + 1.1 * (1 - phase2)) * perspective;

        ctx.fillStyle = `rgba(${r},${g},${b},${alpha})`;
        ctx.fillRect(screenX, screenY, size, size);
      }

      ctx.globalCompositeOperation = "source-over";
      rafId = window.requestAnimationFrame(render2D);
    };

    rafId = window.requestAnimationFrame(render2D);

    return () => {
      window.removeEventListener("resize", resize2D);
      window.cancelAnimationFrame(rafId);
    };
  }, [progressRef, mouseRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[5] h-full w-full"
    />
  );
}
