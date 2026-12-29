"use client";

import { useEffect, useState } from "react";
import {
  Briefcase,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Mail,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { Badge } from "@/components/shared";
import {
  CharacterCarousel,
  type CharacterProfilePayload,
  type CharacterWaveGroup,
} from "./CharacterCarousel";

interface MemberFacebookProfile {
  name: string;
  role: string;
  badgeText: string;
  department: string;
  unit: string;
  email?: string;
  avatar?: string;
  bio: string;
  highlights: string[];
}

const NDEC_MEMBER_PROFILES: MemberFacebookProfile[] = [
  {
    name: "TS. Bùi Văn Thời",
    role: "Cố vấn chuyên môn • Tiến sĩ",
    badgeText: "Ban Cố vấn",
    department: "Phó Trưởng Khoa Quản trị Kinh doanh",
    unit: "Khoa QTKD, Trường Đại học Nguyễn Tất Thành",
    email: "bvthoi@ntt.edu.vn",
    avatar: "/images/gioi-thieu/bui-van-thoi.jpg",
    bio: "TS. Bùi Văn Thời hiện là Phó Trưởng Khoa Quản trị Kinh doanh tại Trường Đại học Nguyễn Tất Thành (NTTU), TP. Hồ Chí Minh. Ông nhận bằng Tiến sĩ (2022) chuyên ngành Quản trị Kinh doanh tại Trường Đại học Kinh tế TP. Hồ Chí Minh (UEH). Trước khi chuyển sang lĩnh vực giảng dạy và quản lý giáo dục từ năm 2011, ông có hơn 15 năm kinh nghiệm thực tiễn ở các vị trí quản lý cấp cao như Giám đốc Kinh doanh tại Tập đoàn Nhựa Đông Á và Trưởng Chi nhánh VIFON Cần Thơ.",
    highlights: [
      "Nghiên cứu chuyên sâu về vốn xã hội doanh nghiệp, đổi mới sáng tạo sản phẩm, nhân lực và phát triển bền vững",
      "Chủ nhiệm nhiều đề tài nghiên cứu khoa học cấp trường và tác giả hàng chục bài báo khoa học uy tín",
      "Cố vấn chiến lược và bảo trợ học thuật cho các hoạt động quy mô lớn của CLB NDEC",
    ],
  },
  {
    name: "ThS. Trần Thanh Tùng",
    role: "Cố vấn chuyên môn • Thạc sĩ",
    badgeText: "Ban Cố vấn",
    department: "Phó Trưởng Bộ môn Kinh tế số",
    unit: "Khoa QTKD, Trường Đại học Nguyễn Tất Thành",
    email: "tran.tung@ntt.edu.vn",
    avatar: "/images/gioi-thieu/tran-thanh-tung.jpg",
    bio: "ThS. Trần Thanh Tùng hiện là Phó Trưởng Bộ môn Kinh tế số kiêm Giảng viên cơ hữu tại Khoa QTKD, Trường Đại học Nguyễn Tất Thành (NTTU). Tốt nghiệp MBA tại UEH, ông có gần 10 năm kinh nghiệm Digital Marketing tại KPMG Vietnam, Chailease International Leasing, VeXeRe và Prime Group, đồng thời là Nhà sáng lập VNEconomics.",
    highlights: [
      "Phụ trách thiết kế và đảm bảo chất lượng, kiểm định chương trình đào tạo ngành Kinh tế số tại NTTU",
      "Nhà sáng lập & Quản trị viên VNEconomics — nền tảng giáo dục mở về Kinh tế số, Blockchain, AI & NCKH",
      "Cố vấn học thuật, đề tài nghiên cứu khoa học và các cuộc thi chuyên môn cho sinh viên NDEC",
    ],
  },
  {
    name: "Nguyễn Minh Phú",
    role: "Cố vấn chuyên môn • Cử nhân",
    badgeText: "Ban Cố vấn",
    department: "Trưởng Ban Hoạt động Chi hội Blockchain TP. HCM",
    unit: "Chi hội Blockchain TP. HCM",
    email: "phunm@hcmba.vn",
    avatar: "/images/gioi-thieu/nguyen-minh-phu.png",
    bio: "Trưởng ban Hoạt động HCMC Blockchain Association.",
    highlights: [
      "Cố vấn tổ chức các chương trình tọa đàm công nghệ và Onchain Campus",
      "Kết nối mạng lưới chuyên gia, cộng đồng Blockchain TP. HCM (HBA)",
      "Hỗ trợ định hướng nghề nghiệp trong lĩnh vực kinh tế số & Web3",
    ],
  },
  {
    name: "Đỗ Anh Việt",
    role: "Cố vấn chuyên môn • Cử nhân",
    badgeText: "Ban Cố vấn",
    department: "Giám Đốc",
    unit: "Công Ty TNHH TM DV GTVSEO và Công Ty TNHH TMDV The AI Growth",
    email: "Vincent@gtvseo.com",
    bio: "Cố vấn thực chiến về tăng trưởng số, Digital Marketing, SEO và ứng dụng AI trong kinh doanh.",
    highlights: [
      "Chia sẻ kinh nghiệm triển khai chiến lược tăng trưởng số & AI thực tế",
      "Cố vấn chuyên môn cho các dự án truyền thông, marketing số của CLB",
      "Kết nối cơ hội học hỏi thực tiễn và thực tập doanh nghiệp cho sinh viên",
    ],
  },
  {
    name: "Nguyễn Minh Sang",
    role: "Cố vấn chuyên môn • Kỹ sư",
    badgeText: "Ban Cố vấn",
    department: "Chuyên gia đào tạo Công nghệ số",
    unit: "Cardano Vietnam Community",
    email: "nguyenminhsang1508@gmail.com",
    avatar: "/images/gioi-thieu/nguyen-minh-sang.jpeg",
    bio: "Đồng sáng lập Viet Cardano Community, Cố vấn dự án khởi nghiệp Blockchain, Diễn giả Giáo dục Blockchain và Giảng viên đào tạo Cardano SEA Hackathon 2026.",
    highlights: [
      "Đồng sáng lập – Viet Cardano Community (Co-founder), kết nối sinh viên, developer và doanh nghiệp",
      "Cố vấn chiến lược tiếp cận thị trường và cộng đồng cho dự án khởi nghiệp Blockchain",
      "Diễn giả UniTour & Giảng viên đào tạo tại Cardano SEA Hackathon 2026",
    ],
  },
  {
    name: "Đỗ Đức Châu",
    role: "Cố vấn chuyên môn • Cử nhân",
    badgeText: "Ban Cố vấn",
    department: "Giám Đốc",
    unit: "Công Ty TNHH Giải Pháp Công Nghệ Tre Việt",
    avatar: "/images/gioi-thieu/do-duc-chau.jpeg",
    bio: "Giám đốc Công ty TNHH Giải pháp Công nghệ Tre Việt (BBO Tech / BamBoo Team), tập trung xây dựng website, mô hình Tech as a Service, công cụ dữ liệu kinh doanh, tự động hóa AI và phát triển hệ sinh thái blockchain tại Việt Nam.",
    highlights: [
      "Triển khai giải pháp số cho doanh nghiệp (studio.bbotech.vn, store.bbotech.vn), dữ liệu & tự động hóa AI",
      "Vận hành stake pool [BBO] và công cụ giám sát on-chain trong cộng đồng Cardano & World Mobile",
      "Đồng hành tổ chức các buổi chia sẻ kỹ thuật và kết nối cộng đồng công nghệ",
    ],
  },
  {
    name: "Bùi Văn Hưng",
    role: "Cố vấn chuyên môn • Cử nhân",
    badgeText: "Ban Cố vấn",
    department: "Co-Founder",
    unit: "Công Ty TNHH Giải Pháp Công Nghệ Tre Việt",
    bio: "Đồng hành chia sẻ kinh nghiệm khởi nghiệp công nghệ, xây dựng đội ngũ và phát triển sản phẩm số.",
    highlights: [
      "Cố vấn tư duy khởi nghiệp, xây dựng và vận hành dự án công nghệ",
      "Chia sẻ kinh nghiệm thực chiến từ góc độ nhà sáng lập doanh nghiệp",
      "Hỗ trợ định hướng kỹ năng nghề nghiệp cho thành viên NDEC",
    ],
  },
  {
    name: "Mai Thanh Nhã",
    role: "Cố vấn chuyên môn • Cử nhân",
    badgeText: "Ban Cố vấn",
    department: "Giám Đốc",
    unit: "Công ty TNHH OLYM3",
    avatar: "/images/gioi-thieu/mai-thanh-nha.jpeg",
    bio: "Giám đốc Công ty TNHH OLYM3, Đại sứ Cộng đồng và Chuyên gia Phát triển tại Chainlink Labs với hơn 17 năm kinh nghiệm Công nghệ phần mềm, AI, Blockchain và Web3.",
    highlights: [
      "Hơn 17 năm kinh nghiệm phần mềm, thực tiễn về AI, Blockchain và Web3",
      "Chuyên sâu về AI Agent, hệ thống AI tự động và kết hợp AI với Blockchain",
      "Đào tạo, kết nối và hỗ trợ thế hệ nhà phát triển trẻ trong nước và quốc tế",
    ],
  },
  {
    name: "Bùi Quang Minh",
    role: "Cố vấn chuyên môn • Cử nhân",
    badgeText: "Ban Cố vấn",
    department: "Ambassador Leader",
    unit: "Midnight Network",
    avatar: "/images/gioi-thieu/bui-quang-minh.jpeg",
    bio: "Cardano Stakepool Operator • Midnight Ambassador Lead • Catalyst MR • Software Dev.",
    highlights: [
      "Chia sẻ kinh nghiệm phát triển cộng đồng đại sứ công nghệ",
      "Cố vấn chuyên đề về bảo mật dữ liệu và ứng dụng công nghệ mới",
      "Kết nối sinh viên NDEC với các chương trình học thuật và cộng đồng mở",
    ],
  },
  {
    name: "Lương Nguyễn Gia Huy",
    role: "Chủ nhiệm CLB NDEC",
    badgeText: "Ban Chủ nhiệm",
    department: "Điều hành chung • CLB Kinh tế Số NDEC",
    unit: "Khoa Quản trị Kinh doanh • Trường Đại học Nguyễn Tất Thành",
    avatar: "/images/gioi-thieu/luong-nguyen-gia-huy.png",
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
    avatar: "/images/gioi-thieu/nguyen-dao-quynh-nhu.png",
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
    avatar: "/images/gioi-thieu/ninh-nguyen-quang-son.png",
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
    avatar: "/images/gioi-thieu/nguyen-ngoc-khanh-linh.png",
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
    avatar: "/images/gioi-thieu/ly-thi-my-thi.jpg",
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
    avatar: "/images/gioi-thieu/nguyen-pham-khanh-nhi.png",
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
  const [activeGroup, setActiveGroup] =
    useState<CharacterWaveGroup>("executive");
  const [selectedProfile, setSelectedProfile] =
    useState<MemberFacebookProfile | null>(null);
  const [bioExpanded, setBioExpanded] = useState(false);

  useEffect(() => {
    setBioExpanded(false);
  }, [selectedProfile]);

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
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Chọn nhóm nhân sự trên dải phim"
          className="inline-flex rounded-xl border border-border bg-surface-muted p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeGroup === "executive"}
            onClick={() => setActiveGroup("executive")}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
              activeGroup === "executive"
                ? "bg-primary text-white shadow-xs"
                : "text-muted hover:text-ink"
            }`}
          >
            Ban Điều hành (6)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeGroup === "advisor"}
            onClick={() => setActiveGroup("advisor")}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
              activeGroup === "advisor"
                ? "bg-primary text-white shadow-xs"
                : "text-muted hover:text-ink"
            }`}
          >
            Ban Cố vấn (9)
          </button>
        </div>

        <span className="text-xs text-muted">
          Bấm vào thẻ thành viên để xem hồ sơ chi tiết
        </span>
      </div>

      <div className="shader-frame">
        <CharacterCarousel
          key={activeGroup}
          variant="wave"
          group={activeGroup}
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
            className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-border bg-surface shadow-2xl"
          >
            {/* Ảnh bìa (Cover) theo nhận diện NDEC */}
            <div className="relative flex h-36 flex-col items-center justify-center overflow-hidden bg-ink sm:h-40">
              <span
                aria-hidden="true"
                className="mb-1.5 select-none text-xs font-bold uppercase tracking-[0.28em] text-white/90 sm:text-sm"
              >
                {selectedProfile.badgeText === "Ban Cố vấn"
                  ? "Ban Cố vấn"
                  : "Ban Điều hành"}
              </span>
              <span
                aria-hidden="true"
                style={{
                  textShadow:
                    "0 2px 0 #1d4ed8, 0 4px 0 #1e40af, 0 8px 18px rgba(2, 6, 23, 0.75)",
                }}
                className="select-none text-6xl font-black leading-none tracking-tight text-sky-200 sm:text-7xl"
              >
                NDEC
              </span>

              <button
                type="button"
                onClick={() => setSelectedProfile(null)}
                aria-label="Đóng hồ sơ"
                className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Phần đầu hồ sơ: Avatar tròn + Tên + Chức vụ */}
            <div className="relative z-10 px-6 pb-6">
              <div className="-mt-12 flex flex-wrap items-end justify-between gap-3">
                <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-4 border-surface bg-primary text-2xl font-bold text-white shadow-md">
                  {selectedProfile.avatar ? (
                    <img
                      src={selectedProfile.avatar}
                      alt={`Chân dung ${selectedProfile.name}`}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    getInitials(selectedProfile.name)
                  )}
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
                <p
                  className={`mt-2.5 text-sm leading-relaxed text-muted ${
                    selectedProfile.bio.length > 160 && !bioExpanded
                      ? "line-clamp-3"
                      : ""
                  }`}
                >
                  {selectedProfile.bio}
                </p>
                {selectedProfile.bio.length > 160 && (
                  <button
                    type="button"
                    onClick={() => setBioExpanded((prev) => !prev)}
                    className="mt-1 cursor-pointer text-xs font-semibold text-primary transition-colors hover:text-primary-hover"
                  >
                    {bioExpanded ? "Thu gọn" : "Xem thêm →"}
                  </button>
                )}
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
                  {selectedProfile.email && (
                    <li className="flex items-start gap-2.5">
                      <Mail
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span>{selectedProfile.email}</span>
                    </li>
                  )}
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
