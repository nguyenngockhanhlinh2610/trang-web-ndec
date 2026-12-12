export const PARTICLE_COUNT = 8000;

/**
 * Tạo tọa độ 8.000 hạt phân bố đều trên mặt cầu theo thuật toán Fibonacci.
 */
export function createFibonacciSpherePositions(
  count: number = PARTICLE_COUNT,
  radius: number = 1.28
): Float32Array {
  const positions = new Float32Array(count * 3);
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;

    const x = Math.cos(theta) * r;
    const z = Math.sin(theta) * r;

    // Thêm độ nhiễu nhẹ ở lớp vỏ để mặt cầu có chiều sâu hạt dữ liệu
    const shellJitter = 0.94 + ((i * 7919) % 100) * 0.0012;
    positions[i * 3] = x * radius * shellJitter;
    positions[i * 3 + 1] = y * radius * shellJitter;
    positions[i * 3 + 2] = z * radius * shellJitter;
  }

  return positions;
}

/**
 * Tạo tọa độ phân tán rộng khắp khung hình khi cuộn qua giai đoạn đầu,
 * trước khi các hạt bay tụ lại thành chữ "NDEC".
 */
export function createFlowScatterPositions(
  count: number = PARTICLE_COUNT
): Float32Array {
  const positions = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    const h1 = (((i * 2654435761) >>> 0) % 10000) / 10000;
    const h2 = (((i * 1597334677) >>> 0) % 10000) / 10000;
    const h3 = (((i * 3812015801) >>> 0) % 10000) / 10000;

    // Phân tán rộng khắp toàn màn hình với độ sâu 3D
    const x = (h1 - 0.5) * 5.2;
    const y = (h2 - 0.5) * 3.0;
    const z = (h3 - 0.5) * 2.4;

    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;
  }

  return positions;
}

/**
 * Lấy mẫu tọa độ chữ từ canvas 2D và phân bổ đều cho 8.000 hạt.
 */
export function sampleTextCanvasPositions(
  text: string = "NDEC",
  count: number = PARTICLE_COUNT
): Float32Array {
  const positions = new Float32Array(count * 3);
  if (typeof document === "undefined") {
    return positions;
  }

  const width = 640;
  const height = 220;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  if (!ctx) return positions;

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "900 148px system-ui, -apple-system, sans-serif";
  ctx.fillText(text, width / 2, height / 2);

  const imageData = ctx.getImageData(0, 0, width, height).data;
  const validPoints: Array<[number, number]> = [];

  // Bước nhảy 2px giúp lấy mẫu nhanh mà vẫn đủ chi tiết sắc nét cho chữ NDEC
  for (let y = 0; y < height; y += 2) {
    for (let x = 0; x < width; x += 2) {
      const alpha = imageData[(y * width + x) * 4 + 3];
      if (alpha > 120) {
        validPoints.push([x, y]);
      }
    }
  }

  if (validPoints.length === 0) {
    return createFibonacciSpherePositions(count, 0.9);
  }

  const scaleX = 4.1 / width;
  const scaleY = 4.1 / width;

  for (let i = 0; i < count; i++) {
    const sampleIdx = Math.floor((i / count) * validPoints.length);
    const [px, py] = validPoints[sampleIdx % validPoints.length];

    const jitterX = (((i * 2654435761) % 100) / 100 - 0.5) * 0.018;
    const jitterY = (((i * 1597334677) % 100) / 100 - 0.5) * 0.018;
    const jitterZ = (((i * 3812015801) % 100) / 100 - 0.5) * 0.14;

    positions[i * 3] = (px - width / 2) * scaleX + jitterX;
    positions[i * 3 + 1] = -(py - height / 2) * scaleY + jitterY;
    positions[i * 3 + 2] = jitterZ;
  }

  return positions;
}

/**
 * Tạo bảng màu hạt dữ liệu theo tông xanh dương - cyan - trắng sáng của NDEC.
 */
export function createParticleColors(count: number = PARTICLE_COUNT): Float32Array {
  const colors = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    const seed = ((i * 9301 + 49297) % 233280) / 233280;
    if (seed < 0.45) {
      // Xanh cyan sáng (#38bdf8)
      colors[i * 3] = 0.22;
      colors[i * 3 + 1] = 0.74;
      colors[i * 3 + 2] = 0.97;
    } else if (seed < 0.82) {
      // Xanh dương công nghệ (#60a5fa)
      colors[i * 3] = 0.38;
      colors[i * 3 + 1] = 0.65;
      colors[i * 3 + 2] = 0.98;
    } else {
      // Trắng xanh nổi bật (#e0f2fe)
      colors[i * 3] = 0.88;
      colors[i * 3 + 1] = 0.95;
      colors[i * 3 + 2] = 1.0;
    }
  }

  return colors;
}
