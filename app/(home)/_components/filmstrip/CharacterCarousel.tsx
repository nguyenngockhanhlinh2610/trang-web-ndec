"use client";

import { Scene, type CarouselCharacterItem } from "./Scene";

function createAvatarPlaceholder(initials: string, bgHex: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="440" height="336" viewBox="0 0 440 336">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bgHex}" />
        <stop offset="100%" stop-color="#0f172a" />
      </linearGradient>
    </defs>
    <rect width="440" height="336" fill="url(#g)" />
    <circle cx="220" cy="148" r="68" fill="#ffffff" fill-opacity="0.14" stroke="#bfdbfe" stroke-opacity="0.45" stroke-width="2" />
    <text x="220" y="164" text-anchor="middle" fill="#ffffff" font-family="system-ui, sans-serif" font-size="44" font-weight="700">${initials}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const SAMPLE_CHARACTERS: CarouselCharacterItem[] = [
  {
    id: "char-1",
    name: "ThS. Trần Thanh Tùng",
    role: "Cố vấn chuyên môn",
    description: "Phó Trưởng Bộ môn Kinh tế số • Định hướng chuyên môn CLB.",
    image: createAvatarPlaceholder("TT", "#1e40af"),
  },
  {
    id: "char-4",
    name: "Lương Nguyễn Gia Huy",
    role: "Chủ nhiệm CLB NDEC",
    description: "Điều phối chung toàn bộ hoạt động và đại diện đối ngoại.",
    image: createAvatarPlaceholder("GH", "#1d4ed8"),
  },
  {
    id: "char-5",
    name: "Đào Nguyễn Quỳnh Như",
    role: "Phó Chủ nhiệm CLB NDEC",
    description: "Phụ trách vận hành nội bộ và kết nối 3 ban chuyên môn.",
    image: createAvatarPlaceholder("QN", "#0284c7"),
  },
  {
    id: "char-6",
    name: "Ninh Nguyễn Quang Sơn",
    role: "Trưởng Ban Truyền thông",
    description: "Định hướng hình ảnh, chiến dịch truyền thông đa nền tảng.",
    image: createAvatarPlaceholder("QS", "#1e40af"),
  },
  {
    id: "char-7",
    name: "Nguyễn Ngọc Khánh Linh",
    role: "Phó Ban Truyền thông",
    description: "Phối hợp sản xuất nội dung và quản lý ấn phẩm truyền thông.",
    image: createAvatarPlaceholder("KL", "#1d4ed8"),
  },
  {
    id: "char-8",
    name: "Lý Thị Mỹ Thì",
    role: "Trưởng Ban Sự kiện",
    description: "Điều phối kịch bản, vận hành các talkshow và workshop.",
    image: createAvatarPlaceholder("MT", "#0284c7"),
  },
  {
    id: "char-9",
    name: "Nguyễn Phạm Khánh Nhi",
    role: "Trưởng Ban Học thuật",
    description: "Xây dựng nội dung chuyên môn, nghiên cứu và cuộc thi.",
    image: createAvatarPlaceholder("KN", "#1e40af"),
  },
];

export interface CharacterCarouselProps {
  items?: CarouselCharacterItem[];
  speed?: number;
  scale?: number;
  opacity?: number;
  hue?: number;
  saturation?: number;
  brightness?: number;
}

/**
 * Khung hiển thị dải phim 3D Character Carousel phong cách Filmstrip,
 * hỗ trợ chỉnh tốc độ trôi và thông số màu sắc hậu kỳ qua props.
 */
export function CharacterCarousel({
  items = SAMPLE_CHARACTERS,
  speed = 0.79,
  scale = 1.0,
  opacity = 1.0,
  hue = 0,
  saturation = 1.0,
  brightness = 1.0,
}: CharacterCarouselProps) {
  return (
    <div className="shader-frame w-full overflow-hidden rounded-2xl border border-primary-border/40 bg-ink p-1 shadow-lg">
      <Scene
        items={items}
        speed={speed}
        scale={scale}
        opacity={opacity}
        hue={hue}
        saturation={saturation}
        brightness={brightness}
      />
    </div>
  );
}
