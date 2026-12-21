export interface ClubStat {
  value: string;
  label: string;
  detail: string;
}

export interface DepartmentMember {
  name: string;
  role: string;
  cohort: string;
  email?: string;
  avatar?: string;
}

export interface ClubDepartment {
  id: "truyen-thong" | "su-kien" | "hoc-thuat";
  name: string;
  shortDesc: string;
  description: string;
  highlights: string[];
  head: DepartmentMember;
  deputy: DepartmentMember;
  members: DepartmentMember[];
}

export interface LatestNewsItem {
  id: string;
  tag: string;
  date: string;
  title: string;
  summary: string;
}

export interface ClubLeadershipOverview {
  name: string;
  badgeText: string;
  shortDesc: string;
  description: string;
  highlights: string[];
  advisors: DepartmentMember[];
  executives: DepartmentMember[];
}

export const CLUB_LEADERSHIP_OVERVIEW: ClubLeadershipOverview = {
  name: "Ban Cố vấn & Chủ Nhiệm NDEC",
  badgeText: "Định hướng & Điều hành",
  shortDesc:
    "Đồng hành định hướng học thuật, bảo trợ chuyên môn và điều phối chung mọi hoạt động của Câu lạc bộ.",
  description:
    "Ban Cố vấn gồm quý Thầy/Cô Khoa Quản trị Kinh doanh – Trường Đại học Nguyễn Tất Thành cùng các chuyên gia doanh nghiệp, kết hợp cùng Chủ Nhiệm & Phó Chủ nhiệm NDEC trong việc định hướng chiến lược, phê duyệt kế hoạch và kết nối 3 ban chuyên môn.",
  highlights: [
    "Định hướng chiến lược, nội dung học thuật và chuẩn chuyên môn cho CLB",
    "Điều phối chung và đại diện CLB làm việc với Khoa, Nhà trường và đối tác",
    "Cố vấn dự án, cuộc thi và kết nối cơ hội thực tập cho thành viên",
  ],
  advisors: [
    {
      name: "TS. Bùi Văn Thời",
      role: "Phó Trưởng Khoa • Tiến sĩ",
      cohort: "Khoa QTKD, Trường Đại học Nguyễn Tất Thành",
      email: "bvthoi@ntt.edu.vn",
    },
    {
      name: "ThS. Trần Thanh Tùng",
      role: "Phó Trưởng Bộ môn Kinh tế số • Thạc sĩ",
      cohort: "Khoa QTKD, Trường Đại học Nguyễn Tất Thành",
      email: "tran.tung@ntt.edu.vn",
    },
    {
      name: "Nguyễn Minh Phú",
      role: "Trưởng Ban Hoạt động • Cử nhân",
      cohort: "Chi hội Blockchain TP. HCM",
      email: "phunm@hcmba.vn",
    },
    {
      name: "Đỗ Anh Việt",
      role: "Giám Đốc • Cử nhân",
      cohort: "Công Ty TNHH TM DV GTVSEO & Công Ty TNHH TMDV The AI Growth",
      email: "Vincent@gtvseo.com",
    },
    {
      name: "Nguyễn Minh Sang",
      role: "Chuyên gia đào tạo Công nghệ số • Kỹ sư",
      cohort: "Cardano Vietnam Community",
      email: "nguyenminhsang1508@gmail.com",
    },
    {
      name: "Đỗ Đức Châu",
      role: "Giám Đốc • Cử nhân",
      cohort: "Công Ty TNHH Giải Pháp Công Nghệ Tre Việt",
    },
    {
      name: "Bùi Văn Hưng",
      role: "Co-Founder • Cử nhân",
      cohort: "Công Ty TNHH Giải Pháp Công Nghệ Tre Việt",
    },
    {
      name: "Mai Thanh Nhã",
      role: "Giám Đốc • Cử nhân",
      cohort: "Công ty TNHH OLYM3",
    },
    {
      name: "Bùi Quang Minh",
      role: "Ambassador Leader • Cử nhân",
      cohort: "Midnight Network",
    },
  ],
  executives: [
    {
      name: "Lương Nguyễn Gia Huy",
      role: "Chủ nhiệm CLB NDEC",
      cohort: "Điều hành chung • Nhiệm kỳ 2026–2027",
      avatar: "/images/gioi-thieu/luong-nguyen-gia-huy.png",
    },
    {
      name: "Nguyễn Đào Quỳnh Như",
      role: "Phó Chủ nhiệm CLB NDEC",
      cohort: "Phụ trách Đối ngoại & Vận hành",
      avatar: "/images/gioi-thieu/nguyen-dao-quynh-nhu.png",
    },
  ],
};

export const CLUB_DEPARTMENTS: ClubDepartment[] = [
  {
    id: "truyen-thong",
    name: "Ban Truyền thông",
    shortDesc:
      "Xây dựng hình ảnh, sản xuất nội dung số, thiết kế ấn phẩm và lan tỏa hoạt động của NDEC.",
    description:
      "Ban Truyền thông là cầu nối đưa hình ảnh và các giá trị học thuật của CLB Kinh tế Số NDEC đến gần hơn với sinh viên toàn trường thông qua chiến dịch truyền thông đa nền tảng, thiết kế đồ họa và sản xuất video.",
    highlights: [
      "Quản lý fanpage, website và các kênh truyền thông chính thức của CLB",
      "Thiết kế ấn phẩm sự kiện, bộ nhận diện thương hiệu và video truyền thông",
      "Lên kế hoạch chiến dịch quảng bá các cuộc thi, workshop và đợt tuyển thành viên",
    ],
    head: {
      name: "Ninh Nguyễn Quang Sơn",
      role: "Trưởng ban Truyền thông",
      cohort: "Ban Truyền thông • NDEC",
      avatar: "/images/gioi-thieu/ninh-nguyen-quang-son.png",
    },
    deputy: {
      name: "Nguyễn Ngọc Khánh Linh",
      role: "Phó ban Truyền thông",
      cohort: "Ban Truyền thông • NDEC",
      avatar: "/images/gioi-thieu/nguyen-ngoc-khanh-linh.png",
    },
    members: [
      { name: "Lê Thảo Vy", role: "Content Creator", cohort: "K24" },
      { name: "Phạm Hoàng Phúc", role: "Thiết kế đồ họa", cohort: "K24" },
      { name: "Võ Ngọc Hân", role: "Nhiếp ảnh & Hậu kỳ", cohort: "K25" },
      { name: "Đặng Quốc Huy", role: "Quay & Dựng video", cohort: "K25" },
      { name: "Huỳnh Khánh Linh", role: "Biên tập nội dung", cohort: "K25" },
      { name: "Bùi Tấn Tài", role: "Quản trị kênh số", cohort: "K25" },
    ],
  },
  {
    id: "su-kien",
    name: "Ban Sự kiện",
    shortDesc:
      "Lên ý tưởng, điều phối hậu cần và tổ chức thành công các talkshow, workshop, cuộc thi.",
    description:
      "Ban Sự kiện chịu trách nhiệm từ khâu xây dựng kịch bản, điều phối nhân sự, kết nối diễn giả đến vận hành trực tiếp tại hội trường, mang lại trải nghiệm chuyên nghiệp cho mọi chương trình của NDEC.",
    highlights: [
      "Xây dựng kịch bản chi tiết, timeline và điều phối sân khấu chương trình",
      "Kết nối khách mời, diễn giả doanh nghiệp và các đơn vị đồng hành",
      "Quản lý hậu cần, đón tiếp đại biểu và xử lý tình huống tại sự kiện",
    ],
    head: {
      name: "Lý Thị Mỹ Thì",
      role: "Trưởng ban Sự kiện",
      cohort: "Ban Sự kiện • NDEC",
      avatar: "/images/gioi-thieu/ly-thi-my-thi.jpg",
    },
    deputy: {
      name: "Ngô Bảo Trâm",
      role: "Phó ban Sự kiện",
      cohort: "K24 • Kinh doanh Quốc tế",
    },
    members: [
      { name: "Trịnh Hoàng Nam", role: "Điều phối sân khấu", cohort: "K24" },
      { name: "Lý Mỹ Duyên", role: "Đối ngoại & Diễn giả", cohort: "K24" },
      { name: "Phan Đức Mạnh", role: "Kỹ thuật & Âm thanh", cohort: "K25" },
      { name: "Nguyễn Ngọc Nhi", role: "Biên tập kịch bản", cohort: "K25" },
      { name: "Lâm Gia Hưng", role: "Hậu cần & Vận hành", cohort: "K25" },
      { name: "Đỗ Phương Uyên", role: "MC & Điều phối khách mời", cohort: "K25" },
    ],
  },
  {
    id: "hoc-thuat",
    name: "Ban Học thuật",
    shortDesc:
      "Nghiên cứu kinh tế số, phân tích dữ liệu, xây dựng đề thi và dẫn dắt các nhóm học tập.",
    description:
      "Ban Học thuật là nòng cốt chuyên môn của NDEC, nơi các thành viên cùng nghiên cứu xu hướng kinh tế số, Fintech, AI ứng dụng và xây dựng nội dung cho các buổi sinh hoạt chuyên đề cũng như cuộc thi học thuật.",
    highlights: [
      "Biên soạn tài liệu, case study về kinh tế số, dữ liệu và công nghệ tài chính",
      "Tổ chức các buổi training nội bộ, workshop thực hành công cụ phân tích",
      "Xây dựng ngân hàng đề thi và cố vấn chuyên môn cho các đội thi CLB",
    ],
    head: {
      name: "Nguyễn Phạm Khánh Nhi",
      role: "Trưởng ban Học thuật",
      cohort: "Ban Học thuật • NDEC",
      avatar: "/images/gioi-thieu/nguyen-pham-khanh-nhi.png",
    },
    deputy: {
      name: "Vũ Thị Thanh Trúc",
      role: "Phó ban Học thuật",
      cohort: "K24 • Tài chính – Ngân hàng",
    },
    members: [
      { name: "Nguyễn Trọng Nghĩa", role: "Phân tích dữ liệu", cohort: "K24" },
      { name: "Trương Minh Thư", role: "Nghiên cứu Fintech", cohort: "K24" },
      { name: "Hoàng Gia Khánh", role: "Ứng dụng AI trong KD", cohort: "K25" },
      { name: "Mai Ngọc Ánh", role: "Biên soạn học liệu", cohort: "K25" },
      { name: "Vương Quốc Đạt", role: "Case Study & Chiến lược", cohort: "K25" },
      { name: "Cao Thị Bích Ngọc", role: "Thương mại điện tử", cohort: "K25" },
    ],
  },
];

export const CLUB_STATS: ClubStat[] = [
  {
    value: "200+",
    label: "Thành viên năng động",
    detail: "Sinh viên đa ngành cùng học tập và thực hành kinh tế số.",
  },
  {
    value: "24+",
    label: "Sự kiện & Workshop",
    detail: "Talkshow, bootcamp và sinh hoạt chuyên đề tổ chức mỗi năm.",
  },
  {
    value: "10+",
    label: "Cuộc thi học thuật",
    detail: "Sân chơi giải case kinh doanh, Fintech và phân tích dữ liệu.",
  },
  {
    value: "15+",
    label: "Đối tác doanh nghiệp",
    detail: "Kết nối cố vấn chuyên môn và cơ hội thực tập thực tế.",
  },
];

export const LATEST_NEWS: LatestNewsItem[] = [
  {
    id: "onchain-campus-2",
    tag: "Hoạt động CLB",
    date: "03/07/2026",
    title:
      "Onchain Campus #2: Cơ hội trong ngành Kinh tế số (Lễ ra mắt CLB & Ký kết MOU với HBA)",
    summary:
      "13:00 – 17:00, Thứ Sáu 03/07/2026 tại Thư viện Lầu 3, Cơ sở An Phú Đông. Gồm Lễ ra mắt CLB NDEC, ký kết MOU với Chi hội Blockchain TP.HCM (HBA) và tọa đàm Blockchain, AI, nghề nghiệp Kinh tế số.",
  },
  {
    id: "nttu-ndec-ra-mat",
    tag: "Tuyển thành viên",
    date: "07/05/2026",
    title:
      "[THÔNG BÁO] NTTU Digital Economics Club (NDEC) Chính thức ra mắt & Mở đăng ký thành viên",
    summary:
      "Công bố Quyết định thành lập số 813/QĐ-NTT, giới thiệu Ban Chủ nhiệm đầu tiên và mở form đăng ký thành viên.",
  },
];
