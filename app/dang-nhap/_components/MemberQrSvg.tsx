"use client";

import { useMemo } from "react";

// Bộ tạo mã QR chuẩn ISO/IEC 18004 (Version 3-M, 29x29 modules) thuần TypeScript, không cần cài thư viện ngoài.
const EXP_TBL = new Int32Array(512);
const LOG_TBL = new Int32Array(256);

(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    EXP_TBL[i] = x;
    LOG_TBL[x] = i;
    x <<= 1;
    if ((x & 0x100) !== 0) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) {
    EXP_TBL[i] = EXP_TBL[i - 255];
  }
})();

function gfMul(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return EXP_TBL[LOG_TBL[a] + LOG_TBL[b]];
}

function computeReedSolomon(data: Uint8Array, ecLen: number): Uint8Array {
  let poly = new Int32Array(ecLen + 1);
  poly[0] = 1;
  for (let i = 0; i < ecLen; i++) {
    const next = new Int32Array(ecLen + 1);
    for (let j = 0; j <= i; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], EXP_TBL[i]);
    }
    poly = next;
  }

  const rem = new Uint8Array(ecLen);
  for (let i = 0; i < data.length; i++) {
    const factor = data[i] ^ rem[0];
    for (let k = 0; k < ecLen - 1; k++) {
      rem[k] = rem[k + 1];
    }
    rem[ecLen - 1] = 0;
    if (factor !== 0) {
      for (let j = 0; j < ecLen; j++) {
        rem[j] ^= gfMul(poly[j + 1], factor);
      }
    }
  }
  return rem;
}

function computeFormatBits(ecLevelBits: number, maskPattern: number): number {
  const data = (ecLevelBits << 3) | maskPattern;
  let rem = data << 10;
  for (let i = 14; i >= 10; i--) {
    if (((rem >> i) & 1) !== 0) {
      rem ^= 0x537 << (i - 10);
    }
  }
  return ((data << 10) | rem) ^ 0x5412;
}

function encodeQrVersion3M(text: string): boolean[][] {
  const encoder = new TextEncoder();
  const strBytes = encoder.encode(text.slice(0, 42));
  const dataCodewords = 44;
  const ecCodewords = 26;

  const bits: number[] = [];
  // Byte mode: 0100
  bits.push(0, 1, 0, 0);
  // 8-bit character count
  for (let i = 7; i >= 0; i--) bits.push((strBytes.length >> i) & 1);
  // Data bits
  for (let bIdx = 0; bIdx < strBytes.length; bIdx++) {
    const b = strBytes[bIdx];
    for (let i = 7; i >= 0; i--) bits.push((b >> i) & 1);
  }
  // Terminator (up to 4 zeros)
  for (let i = 0; i < 4 && bits.length < dataCodewords * 8; i++) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);

  const pads = [0xec, 0x11];
  let pIdx = 0;
  while (bits.length < dataCodewords * 8) {
    const pb = pads[pIdx % 2];
    pIdx++;
    for (let i = 7; i >= 0; i--) bits.push((pb >> i) & 1);
  }

  const dataBytes = new Uint8Array(dataCodewords);
  for (let i = 0; i < dataCodewords; i++) {
    let val = 0;
    for (let b = 0; b < 8; b++) val = (val << 1) | bits[i * 8 + b];
    dataBytes[i] = val;
  }

  const ecBytes = computeReedSolomon(dataBytes, ecCodewords);
  const allBytes = new Uint8Array(dataCodewords + ecCodewords);
  allBytes.set(dataBytes, 0);
  allBytes.set(ecBytes, dataCodewords);

  const size = 29;
  const modules: boolean[][] = Array.from({ length: size }, () =>
    Array<boolean>(size).fill(false)
  );
  const isFunc: boolean[][] = Array.from({ length: size }, () =>
    Array<boolean>(size).fill(false)
  );

  const placeFinder = (row: number, col: number) => {
    for (let r = -1; r <= 7; r++) {
      for (let c = -1; c <= 7; c++) {
        const rr = row + r;
        const cc = col + c;
        if (rr >= 0 && rr < size && cc >= 0 && cc < size) {
          const dark =
            (r >= 0 && r <= 6 && (c === 0 || c === 6)) ||
            (c >= 0 && c <= 6 && (r === 0 || r === 6)) ||
            (r >= 2 && r <= 4 && c >= 2 && c <= 4);
          modules[rr][cc] = dark;
          isFunc[rr][cc] = true;
        }
      }
    }
  };

  placeFinder(0, 0);
  placeFinder(0, size - 7);
  placeFinder(size - 7, 0);

  // Alignment pattern at (22, 22)
  for (let r = -2; r <= 2; r++) {
    for (let c = -2; c <= 2; c++) {
      const rr = 22 + r;
      const cc = 22 + c;
      modules[rr][cc] =
        Math.abs(r) === 2 || Math.abs(c) === 2 || (r === 0 && c === 0);
      isFunc[rr][cc] = true;
    }
  }

  // Timing patterns
  for (let i = 8; i < size - 8; i++) {
    modules[6][i] = i % 2 === 0;
    isFunc[6][i] = true;
    modules[i][6] = i % 2 === 0;
    isFunc[i][6] = true;
  }

  // Dark module & reserve format info areas
  modules[size - 8][8] = true;
  isFunc[size - 8][8] = true;
  for (let i = 0; i < 9; i++) {
    isFunc[8][i] = true;
    isFunc[i][8] = true;
  }
  for (let i = 0; i < 8; i++) {
    isFunc[8][size - 1 - i] = true;
    isFunc[size - 1 - i][8] = true;
  }

  // Place data bits zigzag
  const totalBits = allBytes.length * 8;
  let bPos = 0;
  let upward = true;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let vert = 0; vert < size; vert++) {
      const r = upward ? size - 1 - vert : vert;
      for (let j = 0; j < 2; j++) {
        const c = right - j;
        if (!isFunc[r][c]) {
          let dark = false;
          if (bPos < totalBits) {
            dark = ((allBytes[bPos >> 3] >> (7 - (bPos & 7))) & 1) !== 0;
            bPos++;
          }
          modules[r][c] = dark;
        }
      }
    }
    upward = !upward;
  }

  // Apply Mask 0: (r + c) % 2 === 0
  const mask = 0;
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (!isFunc[r][c] && (r + c) % 2 === 0) {
        modules[r][c] = !modules[r][c];
      }
    }
  }

  // Format information (Level M = 00, Mask = 0)
  const fmt = computeFormatBits(0, mask);
  for (let i = 0; i <= 5; i++) modules[8][i] = ((fmt >> (14 - i)) & 1) !== 0;
  modules[8][7] = ((fmt >> 8) & 1) !== 0;
  modules[8][8] = ((fmt >> 7) & 1) !== 0;
  modules[7][8] = ((fmt >> 6) & 1) !== 0;
  for (let i = 0; i <= 5; i++)
    modules[5 - i][8] = ((fmt >> (5 - i)) & 1) !== 0;

  for (let i = 0; i < 7; i++)
    modules[size - 1 - i][8] = ((fmt >> (14 - i)) & 1) !== 0;
  for (let i = 0; i < 8; i++)
    modules[8][size - 8 + i] = ((fmt >> (7 - i)) & 1) !== 0;

  return modules;
}

interface MemberQrSvgProps {
  value: string;
  size?: number;
  className?: string;
}

export function MemberQrSvg({
  value,
  size = 132,
  className = "",
}: MemberQrSvgProps) {
  const matrix = useMemo(() => encodeQrVersion3M(value), [value]);
  const quiet = 2;
  const total = matrix.length + quiet * 2;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${total} ${total}`}
      role="img"
      aria-label={`Mã QR định danh thành viên ${value}`}
      className={`rounded-xl bg-white p-1.5 shadow-sm ${className}`}
    >
      <rect width={total} height={total} fill="#FFFFFF" />
      {matrix.map((row, r) =>
        row.map((dark, c) =>
          dark ? (
            <rect
              key={`${r}-${c}`}
              x={c + quiet}
              y={r + quiet}
              width={1}
              height={1}
              fill="#022156"
            />
          ) : null
        )
      )}
    </svg>
  );
}
