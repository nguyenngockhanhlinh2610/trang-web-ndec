"use client";

import { useEffect, useState } from "react";
import {
  Briefcase,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { Badge } from "@/components/shared";
import {
  CharacterCarousel,
  type CharacterProfilePayload,
} from "./CharacterCarousel";

interface MemberFacebookProfile {
  name: string;
  role: string;
  badgeText: string;
  department: string;
  unit: string;
  bio: string;
  highlights: string[];
}

const NDEC_MEMBER_PROFILES: MemberFacebookProfile[] = [
  {
    name: "ThS. Trần Thanh Tùng",
    role: "Cố vấn chuyên môn",
    badgeText: "Ban Cố vấn",
    department: "Phó Trưởng Bộ môn Kinh tế số",
    unit: "Khoa Quản trị Kinh doanh • Trường Đại học Nguyễn Tất Thành",
    bio: "Đồng hành định hướng học thuật, cố vấn chuyên môn và kết nối mạng lưới nghiên cứu kinh tế số cho CLB NDEC.",
    highlights: [
      "Định hướng chiến lược và nội dung chuyên môn cho các chương trình của CLB",
      "Cố vấn đề tài nghiên cứu khoa học, cuộc thi học thuật và dự án sinh viên",
      "Kết nối giảng viên, chuyên gia ngành và đối tác doanh nghiệp cùng NDEC",
    ],
  },
  {
    name: "Lương Nguyễn Gia Huy",
    role: "Chủ nhiệm CLB NDEC",
    badgeText: "Ban Chủ nhiệm",
    department: "Điều hành chung • CLB Kinh tế Số NDEC",
    unit: "Khoa Quản trị Kinh doanh • Trường Đại học Nguyễn Tất Thành",
    bio: "Đại diện CLB điều phối mọi hoạt động nhiệm kỳ, kết nối 3 ban chuyên môn và lan tỏa giá trị số đến sinh viên.",
    highlights: [
      "Lập kế hoạch chiến lược, điều phối chung các dự án và sự kiện toàn CLB",
      "Đại diện CLB làm việc với Khoa Quản trị Kinh doanh, Đoàn – Hội và đối tác",
      "Đồng hành, hỗ trợ các ban chuyên môn phát triển năng lực thành viên",
    ],
  },
  {
    name: "Nguyễn Đào Quỳnh Như",
    role: "Phó Chủ nhiệm CLB NDEC",
    badgeText: "Ban Chủ nhiệm",
    department: "Phụ trách Đối ngoại & Vận hành",
    unit: "Khoa Quản trị Kinh doanh • Trường Đại học Nguyễn Tất Thành",
    bio: "Hỗ trợ điều hành nội bộ, kết nối đối ngoại và bảo đảm sự phối hợp nhịp nhàng giữa các ban tại NDEC.",
    highlights: [
      "Điều phối vận hành nội bộ và theo dõi tiến độ triển khai công việc các ban",
      "Xây dựng quan hệ đối ngoại, kết nối diễn giả và các đơn vị đồng hành",
      "Phối hợp cùng Chủ nhiệm trong công tác tuyển và phát triển thành viên mới",
    ],
  },
  {
    name: "Ninh Nguyễn Quang Sơn",
    role: "Trưởng ban Truyền thông",
    badgeText: "Trưởng ban",
    department: "Ban Truyền thông • CLB NDEC",
    unit: "Khoa Quản trị Kinh doanh • Trường Đại học Nguyễn Tất Thành",
    bio: "Xây dựng chiến lược truyền thông đa nền tảng, định hình bản sắc hình ảnh hiện đại và năng động cho NDEC.",
    highlights: [
      "Lên kế hoạch truyền thông cho các chiến dịch, sự kiện và cuộc thi lớn",
      "Quản lý định hướng nội dung, bộ nhận diện thương hiệu và các kênh số",
      "Dẫn dắt đội ngũ content, thiết kế và media của Ban Truyền thông",
    ],
  },
  {
    name: "Nguyễn Ngọc Khánh Linh",
    role: "Phó ban Truyền thông",
    badgeText: "Phó ban",
    department: "Ban Truyền thông • CLB NDEC",
    unit: "Khoa Quản trị Kinh doanh • Trường Đại học Nguyễn Tất Thành",
    bio: "Phối hợp sản xuất nội dung sáng tạo, quản lý tiến độ ấn phẩm truyền thông và kết nối thành viên trong ban.",
    highlights: [
      "Điều phối quy trình biên tập bài viết, thiết kế ấn phẩm và video truyền thông",
      "Hỗ trợ Trưởng ban theo dõi lịch đăng tải và tương tác trên các kênh CLB",
      "Hướng dẫn thành viên mới làm quen với quy trình sáng tạo nội dung số",
    ],
  },
  {
    name: "Lý Thị Mỹ Thì",
    role: "Trưởng ban Sự kiện",
    badgeText: "Trưởng ban",
    department: "Ban Sự kiện • CLB NDEC",
    unit: "Khoa Quản trị Kinh doanh • Trường Đại học Nguyễn Tất Thành",
    bio: "Thiết kế trải nghiệm chương trình chuyên nghiệp từ ý tưởng kịch bản đến vận hành thực tế tại hội trường.",
    highlights: [
      "Xây dựng kịch bản tổng thể, timeline và phân công nhân sự vận hành sự kiện",
      "Điều phối công tác hậu cần, đón tiếp diễn giả và xử lý tình huống trực tiếp",
      "Tổ chức thành công các talkshow, workshop, bootcamp và cuộc thi của CLB",
    ],
  },
  {
    name: "Nguyễn Phạm Khánh Nhi",
    role: "Trưởng ban Học thuật",
    badgeText: "Trưởng ban",
    department: "Ban Học thuật • CLB NDEC",
    unit: "Khoa Quản trị Kinh doanh • Trường Đại học Nguyễn Tất Thành",
    bio: "Phụ trách chuyên môn kinh tế số, dữ liệu và đổi mới sáng tạo — nuôi dưỡng tinh thần học thuật thực chiến.",
    highlights: [
      "Xây dựng nội dung chuyên đề, case study về kinh tế số, Fintech và dữ liệu",
      "Tổ chức sinh hoạt học thuật nội bộ và workshop thực hành công cụ số",
      "Biên soạn ngân hàng đề thi và cố vấn chuyên môn cho các đội thi NDEC",
    ],
  },
];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ""}${parts[parts.length - 1][0] ?? ""}`.toUpperCase();
}

export function Scene() {
  const [selectedProfile, setSelectedProfile] =
    useState<MemberFacebookProfile | null>(null);

  const handleSelectProfile = (payload: CharacterProfilePayload) => {
    const matched =
      NDEC_MEMBER_PROFILES.find((item) => item.name === payload.name) ?? {
        name: payload.name,
        role: payload.role,
        badgeText: "Thành viên NDEC",
        department: payload.role,
        unit: "Khoa Quản trị Kinh doanh • Trường Đại học Nguyễn Tất Thành",
        bio: "Thành viên đồng hành cùng các hoạt động học thuật và phát triển cộng đồng kinh tế số tại NDEC.",
        highlights: [
          "Tham gia đóng góp chuyên môn và phát triển hoạt động CLB NDEC",
        ],
      };
    setSelectedProfile(matched);
  };

  useEffect(() => {
    if (!selectedProfile) return undefined;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProfile(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProfile]);

  const currentIdx = selectedProfile
    ? NDEC_MEMBER_PROFILES.findIndex((p) => p.name === selectedProfile.name)
    : -1;

  const handleStep = (direction: -1 | 1) => {
    if (currentIdx < 0) return;
    const nextIdx =
      (currentIdx + direction + NDEC_MEMBER_PROFILES.length) %
      NDEC_MEMBER_PROFILES.length;
    setSelectedProfile(NDEC_MEMBER_PROFILES[nextIdx]);
  };

  return (
    <>
      <div className="shader-frame">
        <CharacterCarousel
          variant="wave"
          speed={1.00}
          scale={1.00}
          opacity={1.00}
          hue={0}
          saturation={1.00}
          brightness={1.00}
          onSelectProfile={handleSelectProfile}
        />
      </div>

      {/* Hồ sơ cá nhân phong cách Facebook khi click vào một thành viên */}
      {selectedProfile && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Hồ sơ ${selectedProfile.name}`}
          onClick={() => setSelectedProfile(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl"
          >
            {/* Ảnh bìa (Cover) */}
            <div className="relative h-32 bg-gradient-to-r from-ink via-primary to-accent sm:h-36">
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-20 [background-image:radial-gradient(#ffffff_1px,transparent_1px)] [background-size:18px_18px]"
              />
              <button
                type="button"
                onClick={() => setSelectedProfile(null)}
                aria-label="Đóng hồ sơ"
                className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink/45 text-white transition-colors hover:bg-ink/70"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Phần đầu hồ sơ: Avatar tròn + Tên + Chức vụ */}
            <div className="relative z-10 px-6 pb-6">
              <div className="-mt-12 flex flex-wrap items-end justify-between gap-3">
                <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-surface bg-primary text-2xl font-bold text-white shadow-md">
                  {getInitials(selectedProfile.name)}
                </div>

                {currentIdx >= 0 && (
                  <div className="flex items-center gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => handleStep(-1)}
                      aria-label="Xem người trước"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface-muted text-ink transition-colors hover:border-primary-border hover:bg-primary-light hover:text-primary"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStep(1)}
                      aria-label="Xem người tiếp theo"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface-muted text-ink transition-colors hover:border-primary-border hover:bg-primary-light hover:text-primary"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>

              <div className="mt-3">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-xl font-bold text-ink sm:text-2xl">
                    {selectedProfile.name}
                  </h3>
                  <Badge variant="primary">{selectedProfile.badgeText}</Badge>
                </div>
                <p className="mt-1 text-sm font-semibold text-primary">
                  {selectedProfile.role}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {selectedProfile.bio}
                </p>
              </div>

              {/* Khung "Giới thiệu" phong cách Facebook */}
              <div className="mt-5 rounded-xl border border-border bg-surface-muted p-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-ink">
                  Giới thiệu
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm text-ink">
                  <li className="flex items-start gap-2.5">
                    <Briefcase
                      className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>{selectedProfile.department}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <GraduationCap
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>{selectedProfile.unit}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Users
                      className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>Thành viên Ban Cố vấn &amp; Điều hành NDEC</span>
                  </li>
                </ul>

                <div className="mt-4 border-t border-border pt-3">
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-muted">
                    <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                    Nhiệm vụ &amp; đóng góp chính
                  </p>
                  <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-muted">
                    {selectedProfile.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
