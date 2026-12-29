export type ContestStatus = "open" | "upcoming" | "ended";

export interface ContestTimelineItem {
  phase: string;
  date: string;
  title: string;
  description: string;
  isCurrent?: boolean;
}

export interface ContestPrize {
  rank: string;
  title: string;
  value: string;
  quantity: string;
  benefits: string[];
  featured?: boolean;
}

export interface ContestRuleGroup {
  title: string;
  items: string[];
}

export interface ContestPostLink {
  label: string;
  url: string;
}

export interface ClubContest {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  status: ContestStatus;
  season: string;
  totalPrize: string;
  registrationDeadline: string;
  teamSize: string;
  eligibility: string;
  location: string;
  organizer: string;
  banner: string;
  bannerAlt: string;
  galleryImage?: string;
  galleryImageAlt?: string;
  postLinks: ContestPostLink[];
  summary: string;
  introduction: string[];
  objectives: string[];
  timeline: ContestTimelineItem[];
  prizes: ContestPrize[];
  rules: ContestRuleGroup[];
}

export const CLUB_CONTESTS: ClubContest[] = [
  {
    slug: "sang-tao-cung-gen-ai-2026",
    title: "Cuộc thi “Sáng tạo cùng Gen A.I”",
    tagline:
      "Chọn đại diện NTTU thi quốc tế cùng ĐH CJCU (Đài Loan)",
    category: "Cuộc thi (CLB NDEC chia sẻ phát động)",
    status: "ended",
    season: "Mùa giải 2026",
    totalPrize: "Suất thi quốc tế ĐH CJCU",
    registrationDeadline: "09/11/2026",
    teamSize: "Nhóm 1 – 5 sinh viên",
    eligibility: "Sinh viên Trường Đại học Nguyễn Tất Thành (NTTU)",
    location: "Trường Đại học Nguyễn Tất Thành (NTTU)",
    organizer: "CLB Tiếng Anh tổ chức • CLB NDEC chia sẻ phát động",
    banner: "/images/cuoc-thi/sang-tao-cung-gen-ai-2026.jpg",
    bannerAlt:
      "Poster Cuộc thi Sáng tạo cùng Gen A.I do CLB Tiếng Anh NTTU tổ chức và CLB NDEC chia sẻ phát động",
    postLinks: [
      {
        label: "Xem bài viết phát động trên Facebook CLB NDEC",
        url: "https://www.facebook.com/CLBKinhTeSoNTTU/posts/pfbid02SXTscX5LgchzyMjk7ZEPGZoFGB38TPrv8zYeXJwxRh5yDhoNGkNgoM8XGPddkGfTl",
      },
    ],
    summary:
      "Nhóm 1–5 sinh viên viết bài luận tiếng Anh ứng dụng Gen A.I giải quyết vấn đề thực tiễn và thuyết trình vòng chung kết để chọn đại diện NTTU thi quốc tế cùng ĐH CJCU Đài Loan.",
    introduction: [
      "Cuộc thi “Sáng tạo cùng Gen A.I” do Câu lạc bộ Tiếng Anh NTTU tổ chức và được Câu lạc bộ Kinh tế Số NDEC chia sẻ phát động rộng rãi tới cộng đồng sinh viên.",
      "Các đội thi gồm 1–5 thành viên viết bài luận bằng tiếng Anh đề xuất giải pháp ứng dụng trí tuệ nhân tạo tạo sinh (Gen A.I) nhằm giải quyết các vấn đề thực tiễn.",
      "Những nhóm xuất sắc nhất bước vào vòng chung kết thuyết trình để tuyển chọn đội đại diện Trường Đại học Nguyễn Tất Thành (NTTU) tham gia thi đấu quốc tế cùng Đại học CJCU (Đài Loan).",
    ],
    objectives: [
      "Ứng dụng Gen A.I để giải quyết bài toán thực tiễn bằng tư duy sáng tạo.",
      "Rèn luyện kỹ năng viết luận học thuật và thuyết trình bằng tiếng Anh.",
      "Cơ hội trở thành đại diện NTTU giao lưu và thi đấu quốc tế cùng ĐH CJCU Đài Loan.",
    ],
    timeline: [
      {
        phase: "Vòng nộp bài",
        date: "Hạn chót: 09/11/2026",
        title: "Nộp bài luận tiếng Anh ứng dụng Gen A.I",
        description:
          "Nhóm 1–5 sinh viên hoàn thiện bài luận tiếng Anh trình bày ý tưởng và giải pháp ứng dụng Gen A.I giải quyết vấn đề thực tiễn.",
      },
      {
        phase: "Vòng Chung kết",
        date: "Sau vòng sơ loại",
        title: "Thuyết trình & Chọn đại diện NTTU",
        description:
          "Các nhóm xuất sắc thuyết trình trực tiếp để chọn đại diện NTTU thi quốc tế cùng ĐH CJCU Đài Loan.",
      },
    ],
    prizes: [
      {
        rank: "Giải Đặc biệt",
        title: "Đại diện NTTU thi quốc tế cùng ĐH CJCU (Đài Loan)",
        value: "Suất thi quốc tế",
        quantity: "Theo quy định BTC",
        featured: true,
        benefits: [
          "Trở thành đại diện Trường ĐH Nguyễn Tất Thành (NTTU) tham dự đấu trường quốc tế cùng Đại học CJCU Đài Loan",
          "Cơ hội giao lưu học thuật và trình bày giải pháp Gen A.I trước hội đồng quốc tế",
        ],
      },
    ],
    rules: [
      {
        title: "Hình thức & Đối tượng dự thi",
        items: [
          "Tham gia theo nhóm từ 1 đến 5 sinh viên.",
          "Viết bài luận bằng tiếng Anh ứng dụng Gen A.I giải quyết vấn đề thực tiễn và thuyết trình tại vòng chung kết.",
          "Nộp bài đúng hạn trước ngày 09/11/2026 theo hướng dẫn tại bài viết phát động.",
        ],
      },
    ],
  },
  {
    slug: "ceo-thoi-dai-so-2026",
    title: "Cuộc thi “CEO Thời đại số” 2026",
    tagline:
      "Bản lĩnh điều hành và tư duy chiến lược trong kỷ nguyên kinh tế số",
    category: "Cuộc thi (Chia sẻ từ Ngành QTKD - NTTU)",
    status: "ended",
    season: "Mùa giải 2026",
    totalPrize: "19.000.000 VNĐ",
    registrationDeadline: "22/08/2026",
    teamSize: "Đội 2 – 7 thành viên",
    eligibility: "Sinh viên Trường Đại học Nguyễn Tất Thành (NTTU)",
    location: "Trường Đại học Nguyễn Tất Thành (NTTU)",
    organizer: "Ngành Quản trị kinh doanh – NTTU (CLB NDEC chia sẻ phát động)",
    banner: "/images/cuoc-thi/ceo-thoi-dai-so-2026.jpg",
    bannerAlt:
      "Poster Cuộc thi CEO Thời đại số 2026 được CLB NDEC chia sẻ từ Ngành Quản trị kinh doanh NTTU",
    postLinks: [
      {
        label: "Xem bài viết trên Facebook CLB NDEC",
        url: "https://www.facebook.com/CLBKinhTeSoNTTU/posts/pfbid0316UHz4j4gxyvis8vcFr9gd8UG2QPfnHoKheTPXEVEaqSwFToeKZp4ZTwzxoAAYCyl",
      },
    ],
    summary:
      "Cuộc thi do Ngành Quản trị kinh doanh – NTTU tổ chức (CLB NDEC chia sẻ phát động). Hạn nộp bài 22/08/2026, Chung kết 12/09/2026 với tổng giải thưởng 19 triệu VNĐ.",
    introduction: [
      "Cuộc thi “CEO Thời đại số” 2026 được Ngành Quản trị kinh doanh – Trường Đại học Nguyễn Tất Thành (NTTU) tổ chức và được Câu lạc bộ NDEC chia sẻ đến đông đảo sinh viên.",
      "Sân chơi quy tụ các đội thi gồm 2–7 thành viên cùng nhập vai nhà điều hành doanh nghiệp, giải quyết các bài toán quản trị và chuyển đổi số trong bối cảnh thị trường hiện đại.",
      "Cuộc thi có tổng giá trị giải thưởng lên tới 19 triệu VNĐ, thu hút sự quan tâm và tham gia sôi nổi của các đội thi sinh viên.",
    ],
    objectives: [
      "Phát triển tư duy điều hành, lãnh đạo và ra quyết định kinh doanh số.",
      "Rèn luyện kỹ năng phối hợp đội nhóm từ 2–7 thành viên.",
      "Cọ xát thực tiễn cùng hội đồng chuyên môn Ngành Quản trị kinh doanh – NTTU.",
    ],
    timeline: [
      {
        phase: "Nộp bài dự thi",
        date: "Hạn nộp: 22/08/2026",
        title: "Hoàn thiện & Nộp đề án dự thi",
        description:
          "Các đội từ 2 đến 7 thành viên đăng ký và hoàn thành bài dự thi gửi về Ban Tổ chức trước ngày 22/08/2026.",
      },
      {
        phase: "Chung kết",
        date: "12/09/2026",
        title: "Đêm Chung kết “CEO Thời đại số” 2026",
        description:
          "Các đội xuất sắc nhất tranh tài trực tiếp tại vòng Chung kết ngày 12/09/2026 để chinh phục tổng giải thưởng 19 triệu VNĐ.",
      },
    ],
    prizes: [
      {
        rank: "Tổng cơ cấu giải thưởng",
        title: "Tổng giải thưởng mùa giải 2026",
        value: "19.000.000 VNĐ",
        quantity: "Theo cơ cấu BTC",
        featured: true,
        benefits: [
          "Tổng giá trị giải thưởng 19 triệu VNĐ dành cho các đội đạt thành tích cao tại Chung kết 12/09/2026",
          "Giấy chứng nhận tham gia và thành tích từ Ban Tổ chức",
        ],
      },
    ],
    rules: [
      {
        title: "Thông tin đội thi & Mốc thời gian",
        items: [
          "Mỗi đội dự thi gồm từ 2 đến 7 thành viên.",
          "Hạn chót nộp bài dự thi: 22/08/2026.",
          "Vòng Chung kết diễn ra vào ngày 12/09/2026.",
        ],
      },
    ],
  },
  {
    slug: "sinh-vien-kinh-doanh-so-nttu-2026",
    title: "Cuộc thi Sinh viên Kinh doanh số – Lần I | NTTU 2026",
    tagline:
      "6 đội xuất sắc nhất Chung kết với 3 hạng mục: Sáng tạo, Thực chiến, Tiềm năng",
    category: "Cuộc thi (CLB NDEC đồng tổ chức)",
    status: "ended",
    season: "Lần I • 2026",
    totalPrize: "3 Hạng mục giải thưởng",
    registrationDeadline: "14/08/2026 (Chung kết)",
    teamSize: "Top 6 đội Chung kết",
    eligibility: "Sinh viên Trường Đại học Nguyễn Tất Thành (NTTU)",
    location: "Trường Đại học Nguyễn Tất Thành (NTTU)",
    organizer: "CLB NDEC đồng tổ chức cùng Khoa QTKD & Ngành Kinh tế số – NTTU",
    banner: "/images/cuoc-thi/sinh-vien-kinh-doanh-so-nttu-2026.jpg",
    bannerAlt:
      "Hình ảnh tổng kết chúc mừng Cuộc thi Sinh viên Kinh doanh số – Lần I NTTU 2026",
    galleryImage: "/images/cuoc-thi/sinh-vien-kinh-doanh-so-nttu-top6-2026.jpg",
    galleryImageAlt:
      "Hình ảnh Top 6 đội Chung kết Cuộc thi Sinh viên Kinh doanh số – Lần I NTTU 2026",
    postLinks: [
      {
        label: "Bài viết Tổng kết chúc mừng (CLB NDEC)",
        url: "https://www.facebook.com/CLBKinhTeSoNTTU/posts/pfbid0PMEAHqjhxLkT6nhCNrA6KHH6HoG2o96QC7NmoiquDC7qFHhxXtnhvSF52E5aEBgWl",
      },
      {
        label: "Bài viết Top 6 Chung kết (Khoa QTKD NTTU)",
        url: "https://www.facebook.com/KhoaQuantriKinhdoanh.NTTU/posts/pfbid0U1JdQGqTeqFiNH5s8jc4c6o68EK9hiTdW8SdUYGFHQwg4oN7chYFww1jH8TNG8Yrl",
      },
    ],
    summary:
      "Chung kết ngày 14/08/2026 (13:00 – 17:00). 6 đội vào Chung kết và đạt các hạng mục giải thưởng: M2C, The Z-Marketing (Sáng tạo); Nấm Mối Đen Digital Lab, Nova (Thực chiến); NEXORA, GPD & Flex (Tiềm năng).",
    introduction: [
      "Cuộc thi Sinh viên Kinh doanh số – Lần I | NTTU 2026 do Câu lạc bộ Kinh tế Số NDEC đồng tổ chức cùng Khoa Quản trị Kinh doanh và Ngành Kinh tế số – Trường Đại học Nguyễn Tất Thành (NTTU).",
      "Vòng Chung kết diễn ra vào ngày 14/08/2026 (từ 13:00 đến 17:00) với sự tranh tài ấn tượng của 6 đội thi xuất sắc nhất.",
      "Kết thúc chương trình, Ban Tổ chức đã vinh danh cả 6 đội vào Chung kết ở 3 hạng mục giải thưởng: Sáng tạo (M2C, The Z-Marketing), Thực chiến (Nấm Mối Đen Digital Lab, Nova) và Tiềm năng (NEXORA, GPD & Flex).",
    ],
    objectives: [
      "Tạo sân chơi học thuật thực chiến đầu tiên dành riêng cho sinh viên Kinh doanh số tại NTTU.",
      "Khuyến khích tinh thần đổi mới sáng tạo, triển khai giải pháp số gắn với thực tế thị trường.",
      "Kết nối sinh viên với giảng viên Khoa QTKD, Ngành Kinh tế số và CLB NDEC.",
    ],
    timeline: [
      {
        phase: "Chung kết",
        date: "14/08/2026 (13:00 – 17:00)",
        title: "Vòng Chung kết & Lễ Vinh danh 6 đội xuất sắc",
        description:
          "6 đội vào Chung kết tranh tài trực tiếp từ 13:00 – 17:00 ngày 14/08/2026 và nhận các hạng mục giải thưởng Sáng tạo, Thực chiến, Tiềm năng.",
      },
    ],
    prizes: [
      {
        rank: "Hạng mục Sáng tạo",
        title: "Đội M2C & Đội The Z-Marketing",
        value: "Giải Sáng tạo",
        quantity: "02 đội xuất sắc",
        featured: true,
        benefits: [
          "Vinh danh 02 đội đạt giải Sáng tạo: M2C và The Z-Marketing",
          "Ghi nhận ý tưởng đột phá và cách tiếp cận mới mẻ trong kinh doanh số",
        ],
      },
      {
        rank: "Hạng mục Thực chiến",
        title: "Đội Nấm Mối Đen Digital Lab & Đội Nova",
        value: "Giải Thực chiến",
        quantity: "02 đội xuất sắc",
        benefits: [
          "Vinh danh 02 đội đạt giải Thực chiến: Nấm Mối Đen Digital Lab và Nova",
          "Đánh giá cao tính ứng dụng và khả năng triển khai thực tế",
        ],
      },
      {
        rank: "Hạng mục Tiềm năng",
        title: "Đội NEXORA & Đội GPD & Flex",
        value: "Giải Tiềm năng",
        quantity: "02 đội xuất sắc",
        benefits: [
          "Vinh danh 02 đội đạt giải Tiềm năng: NEXORA và GPD & Flex",
          "Khích lệ tinh thần phát triển và hoàn thiện mô hình kinh doanh số",
        ],
      },
    ],
    rules: [
      {
        title: "Kết quả Top 6 Chung kết ngày 14/08/2026",
        items: [
          "Hạng mục Sáng tạo: M2C, The Z-Marketing.",
          "Hạng mục Thực chiến: Nấm Mối Đen Digital Lab, Nova.",
          "Hạng mục Tiềm năng: NEXORA, GPD & Flex.",
        ],
      },
    ],
  },
];

export interface ResearchActivity {
  id: string;
  title: string;
  category: string;
  status: ContestStatus;
  timeline: string;
  target: string;
  location: string;
  summary: string;
  highlights: string[];
}

export const RESEARCH_ACTIVITIES: ResearchActivity[] = [
  {
    id: "nhom-nckh-sinh-vien-kinh-te-so",
    title: "Nhóm Nghiên cứu Khoa học Sinh viên Kinh tế Số (NDEC Research)",
    category: "Đề tài NCKH",
    status: "open",
    timeline: "Năm học 2026 – 2027",
    target: "Sinh viên NTTU yêu thích nghiên cứu",
    location: "Khoa QTKD & Ngành Kinh tế số – NTTU",
    summary:
      "Kết nối sinh viên thành lập nhóm thực hiện đề tài nghiên cứu khoa học cấp Khoa, cấp Trường và hướng tới các hội thảo học thuật.",
    highlights: [
      "Ghép nhóm nghiên cứu theo chủ đề kinh tế số, AI, thương mại điện tử và tài chính số.",
      "Kết nối giảng viên hướng dẫn chuyên môn từ Ngành Kinh tế số – NTTU.",
    ],
  },
  {
    id: "seminar-phuong-phap-nghien-cuu-du-lieu",
    title: "Chuỗi Seminar: Phương pháp Nghiên cứu & Phân tích Dữ liệu Kinh tế Số",
    category: "Seminar Học thuật",
    status: "upcoming",
    timeline: "Định kỳ theo học kỳ",
    target: "Thành viên CLB NDEC & Sinh viên toàn trường",
    location: "Cơ sở 331 Đỗ Mười (An Phú Đông), NTTU",
    summary:
      "Trang bị kỹ năng tìm tài liệu khoa học, thiết kế bảng hỏi, xử lý dữ liệu định lượng và trình bày báo cáo nghiên cứu chuẩn học thuật.",
    highlights: [
      "Hướng dẫn cấu trúc bài nghiên cứu khoa học và cách trích dẫn chuẩn.",
      "Thực hành xử lý số liệu phục vụ đề tài NCKH và khóa luận tốt nghiệp.",
    ],
  },
  {
    id: "hoi-thao-sinh-vien-nghien-cuu-khoa-hoc",
    title: "Đồng hành Hội nghị Sinh viên Nghiên cứu Khoa học NTTU",
    category: "Hội nghị Khoa học",
    status: "ended",
    timeline: "Tổng kết năm học",
    target: "Các nhóm đề tài sinh viên Ngành Kinh tế số",
    location: "Trường Đại học Nguyễn Tất Thành (NTTU)",
    summary:
      "Hỗ trợ truyền thông, rà soát hình thức trình bày poster/slide và cổ vũ các nhóm đề tài sinh viên Ngành Kinh tế số tham gia báo cáo.",
    highlights: [
      "Lan tỏa tinh thần nghiên cứu khoa học trong cộng đồng sinh viên Kinh tế số.",
      "Lưu trữ và chia sẻ kinh nghiệm từ các đề tài đã bảo vệ thành công.",
    ],
  },
];

export function getAllContests(): ClubContest[] {
  return CLUB_CONTESTS;
}

export function getAllResearchActivities(): ResearchActivity[] {
  return RESEARCH_ACTIVITIES;
}

export function getContestBySlug(slug: string): ClubContest | undefined {
  return CLUB_CONTESTS.find((contest) => contest.slug === slug);
}
