// Pure TypeScript ISO/IEC 18004 QR Code (Version 3, Error Correction Level L, Byte Mode)
// Capacity: up to 53 UTF-8 bytes. Zero external dependencies.

const VERSION = 3;
const SIZE = 17 + 4 * VERSION; // 29x29
const DATA_CODEWORDS = 55;
const EC_CODEWORDS = 15;

const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);

(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) {
    GF_EXP[i] = GF_EXP[i - 255];
  }
})();

function gfMul(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function buildGeneratorPoly(degree: number): Uint8Array {
  let poly = new Uint8Array([1]);
  for (let i = 0; i < degree; i++) {
    const next = new Uint8Array(poly.length + 1);
    const factor = GF_EXP[i];
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], factor);
    }
    poly = next;
  }
  return poly;
}

function computeReedSolomon(data: Uint8Array, ecCount: number): Uint8Array {
  const gen = buildGeneratorPoly(ecCount);
  const work = new Uint8Array(data.length + ecCount);
  work.set(data, 0);

  for (let i = 0; i < data.length; i++) {
    const coef = work[i];
    if (coef !== 0) {
      for (let j = 0; j < gen.length; j++) {
        work[i + j] ^= gfMul(gen[j], coef);
      }
    }
  }
  return work.slice(data.length);
}

function encodeDataBits(text: string): Uint8Array {
  const utf8 = new TextEncoder().encode(text);
  const maxBytes = DATA_CODEWORDS - 2; // 4-bit mode + 8-bit len + 4-bit terminator = 2 bytes
  const bytes = utf8.slice(0, maxBytes);

  const bits: number[] = [];
  const pushBits = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i--) {
      bits.push((val >> i) & 1);
    }
  };

  // Mode: Byte (0100)
  pushBits(0b0100, 4);
  // Character count (8 bits for Version 1-9)
  pushBits(bytes.length, 8);
  for (const b of bytes) pushBits(b, 8);

  // Terminator (up to 4 zero bits)
  const remainingBits = DATA_CODEWORDS * 8 - bits.length;
  const termLen = Math.min(4, Math.max(0, remainingBits));
  pushBits(0, termLen);

  // Pad to byte boundary
  while (bits.length % 8 !== 0) bits.push(0);

  const out = new Uint8Array(DATA_CODEWORDS);
  for (let i = 0; i < bits.length / 8; i++) {
    let val = 0;
    for (let b = 0; b < 8; b++) {
      val = (val << 1) | bits[i * 8 + b];
    }
    out[i] = val;
  }

  // Pad codewords 0xEC, 0x11
  let idx = bits.length / 8;
  let toggle = true;
  while (idx < DATA_CODEWORDS) {
    out[idx++] = toggle ? 0xec : 0x11;
    toggle = !toggle;
  }

  return out;
}

function computeFormatBits(maskId: number): number {
  // EC Level L = 0b01
  const data = (0b01 << 3) | maskId;
  let rem = data << 10;
  const poly = 0x537;
  for (let bit = 14; bit >= 10; bit--) {
    if ((rem >> bit) & 1) {
      rem ^= poly << (bit - 10);
    }
  }
  return ((data << 10) | rem) ^ 0x5412;
}

function maskCondition(maskId: number, r: number, c: number): boolean {
  switch (maskId) {
    case 0:
      return (r + c) % 2 === 0;
    case 1:
      return r % 2 === 0;
    case 2:
      return c % 3 === 0;
    case 3:
      return (r + c) % 3 === 0;
    case 4:
      return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
    case 5:
      return ((r * c) % 2) + ((r * c) % 3) === 0;
    case 6:
      return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
    case 7:
      return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
    default:
      return false;
  }
}

function buildBaseMatrix(): {
  modules: boolean[][];
  isFunction: boolean[][];
} {
  const modules = Array.from({ length: SIZE }, () => Array(SIZE).fill(false));
  const isFunction = Array.from({ length: SIZE }, () => Array(SIZE).fill(false));

  const setFn = (r: number, c: number, dark: boolean) => {
    if (r < 0 || r >= SIZE || c < 0 || c >= SIZE) return;
    modules[r][c] = dark;
    isFunction[r][c] = true;
  };

  const drawFinder = (r0: number, c0: number) => {
    for (let r = -1; r <= 7; r++) {
      for (let c = -1; c <= 7; c++) {
        if (r === -1 || r === 7 || c === -1 || c === 7) {
          setFn(r0 + r, c0 + c, false);
        } else {
          const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
          const isCore = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          setFn(r0 + r, c0 + c, isBorder || isCore);
        }
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, SIZE - 7);
  drawFinder(SIZE - 7, 0);

  // Alignment pattern for Version 3 at (22, 22)
  for (let r = -2; r <= 2; r++) {
    for (let c = -2; c <= 2; c++) {
      const dark = Math.abs(r) === 2 || Math.abs(c) === 2 || (r === 0 && c === 0);
      setFn(22 + r, 22 + c, dark);
    }
  }

  // Timing patterns
  for (let i = 8; i < SIZE - 8; i++) {
    const dark = i % 2 === 0;
    setFn(6, i, dark);
    setFn(i, 6, dark);
  }

  // Dark module
  setFn(4 * VERSION + 9, 8, true);

  // Reserve format info cells
  for (let i = 0; i <= 8; i++) {
    if (i !== 6) {
      isFunction[8][i] = true;
      isFunction[i][8] = true;
    }
  }
  for (let i = SIZE - 8; i < SIZE; i++) {
    isFunction[8][i] = true;
  }
  for (let i = SIZE - 7; i < SIZE; i++) {
    isFunction[i][8] = true;
  }

  return { modules, isFunction };
}

function placeFormatInfo(modules: boolean[][], maskId: number) {
  const fmt = computeFormatBits(maskId);
  const bit = (i: number) => ((fmt >> i) & 1) === 1;

  // Top-left horizontal (bits 14..8) & vertical (bits 7..0)
  const topLeftRowCols = [0, 1, 2, 3, 4, 5, 7, 8];
  for (let i = 0; i < 8; i++) {
    modules[8][topLeftRowCols[i]] = bit(14 - i);
  }
  const topLeftColRows = [7, 5, 4, 3, 2, 1, 0];
  for (let i = 0; i < 7; i++) {
    modules[topLeftColRows[i]][8] = bit(6 - i);
  }

  // Bottom-left vertical (bits 14..8)
  for (let i = 0; i < 7; i++) {
    modules[SIZE - 1 - i][8] = bit(14 - i);
  }
  // Top-right horizontal (bits 7..0)
  for (let i = 0; i < 8; i++) {
    modules[8][SIZE - 8 + i] = bit(7 - i);
  }
}

function penaltyScore(modules: boolean[][]): number {
  let score = 0;

  // 1. Consecutive same-color modules in rows & cols
  for (let r = 0; r < SIZE; r++) {
    let runLen = 1;
    for (let c = 1; c < SIZE; c++) {
      if (modules[r][c] === modules[r][c - 1]) {
        runLen++;
      } else {
        if (runLen >= 5) score += 3 + (runLen - 5);
        runLen = 1;
      }
    }
    if (runLen >= 5) score += 3 + (runLen - 5);
  }
  for (let c = 0; c < SIZE; c++) {
    let runLen = 1;
    for (let r = 1; r < SIZE; r++) {
      if (modules[r][c] === modules[r - 1][c]) {
        runLen++;
      } else {
        if (runLen >= 5) score += 3 + (runLen - 5);
        runLen = 1;
      }
    }
    if (runLen >= 5) score += 3 + (runLen - 5);
  }

  // 2. 2x2 blocks
  for (let r = 0; r < SIZE - 1; r++) {
    for (let c = 0; c < SIZE - 1; c++) {
      const v = modules[r][c];
      if (
        v === modules[r][c + 1] &&
        v === modules[r + 1][c] &&
        v === modules[r + 1][c + 1]
      ) {
        score += 3;
      }
    }
  }

  return score;
}

export function generateQrMatrix(text: string): boolean[][] {
  const data = encodeDataBits(text);
  const ec = computeReedSolomon(data, EC_CODEWORDS);
  const codewords = new Uint8Array(data.length + ec.length);
  codewords.set(data, 0);
  codewords.set(ec, data.length);

  const { modules: base, isFunction } = buildBaseMatrix();

  // Place data bits in zig-zag order
  let bitIdx = 0;
  const totalBits = codewords.length * 8;
  let upward = true;

  for (let right = SIZE - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let step = 0; step < SIZE; step++) {
      const r = upward ? SIZE - 1 - step : step;
      for (const c of [right, right - 1]) {
        if (isFunction[r][c]) continue;
        let dark = false;
        if (bitIdx < totalBits) {
          const byte = codewords[bitIdx >> 3];
          dark = ((byte >> (7 - (bitIdx & 7))) & 1) === 1;
        }
        base[r][c] = dark;
        bitIdx++;
      }
    }
    upward = !upward;
  }

  let bestMatrix = base;
  let bestScore = Number.POSITIVE_INFINITY;

  for (let maskId = 0; maskId < 8; maskId++) {
    const candidate = base.map((row) => [...row]);
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        if (!isFunction[r][c] && maskCondition(maskId, r, c)) {
          candidate[r][c] = !candidate[r][c];
        }
      }
    }
    placeFormatInfo(candidate, maskId);
    const score = penaltyScore(candidate);
    if (score < bestScore) {
      bestScore = score;
      bestMatrix = candidate;
    }
  }

  return bestMatrix;
}
