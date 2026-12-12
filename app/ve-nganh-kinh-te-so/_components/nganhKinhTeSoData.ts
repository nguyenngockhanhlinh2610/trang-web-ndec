export interface OutcomeItem {
  code: string;
  description: string;
  subItems: string[];
}

export interface OutcomeGroup {
  groupTitle: string;
  items: OutcomeItem[];
}

export interface DocumentItem {
  image: string;
  alt: string;
  buttonLabel: string;
  href: string;
}

export const generalInfo = [
  { label: "Mã ngành", value: "7310109" },
  { label: "Văn bằng", value: "Cử nhân" },
  { label: "Thời gian đào tạo", value: "3.5 năm" },
  { label: "Học phí trung bình", value: "50 triệu/năm" },
];

export const studyLocation = {
  label: "Địa điểm học",
  segments: [
    "331 Đỗ Mười,",
    "Phường An Phú Đông,",
    "Thành phố Hồ Chí Minh",
  ],
};

export const specificObjectives = [
  "– PEO1: Lập kế hoạch, tổ chức thực hiện, lãnh đạo và kiểm soát các hoạt động của tổ chức một cách hiệu quả, đáp ứng mục tiêu kinh doanh bền vững và thích nghi với xu hướng chuyển đổi số toàn cầu.",
  "– PEO2: Sử dụng thiết bị và phần mềm chuyển đổi số, khai thác thông tin và dữ liệu, kỹ năng giao tiếp và hợp tác số, bảo mật và an ninh số, sáng tạo nội dung số để xử lý tình huống và giải quyết các vấn đề trong môi trường số.",
  "– PEO3: Liên tục mở rộng kiến thức, tinh thần khởi nghiệp và đổi mới sáng tạo, tuân thủ đạo đức nghề nghiệp và ý thức trong việc học tập suốt đời nhằm mang lại giá trị tích cực cho cộng đồng và xã hội.",
];

export const learningOutcomeGroups: OutcomeGroup[] = [
  {
    groupTitle: "Kiến thức tổng quát",
    items: [
      {
        code: "PLO1 (K1)",
        description:
          "Vận dụng kiến thức khoa học tự nhiên, khoa học xã hội, liên ngành, công nghệ, chính trị, pháp luật, và sự hiểu biết về các vấn đề đương đại và các mục tiêu phát triển bền vững của Liên Hợp Quốc trong thực tế lĩnh vực ngành nghề.",
        subItems: [
          "PPC-K1.1 – Vận dụng các kiến thức khoa học tự nhiên vào việc giải quyết các vấn đề của ngành",
          "PPC-K1.2 – Vận dụng các kiến thức khoa học xã hội vào việc giải quyết các vấn đề của ngành",
          "PPC-K1.3 – Vận dụng các kiến thức liên ngành và công nghệ vào việc giải quyết các vấn đề của ngành",
          "PPC-K1.4 – Vận dụng các kiến thức về chính trị, pháp luật, sự hiểu biết các vấn đề đương đại và các mục tiêu phát triển bền vững của Liên Hợp Quốc vào việc giải quyết các vấn đề của ngành",
        ],
      },
    ],
  },
  {
    groupTitle: "Kiến thức chuyên môn",
    items: [
      {
        code: "PLO2 (K2)",
        description:
          "Phân tích các xu hướng công nghệ trong kinh tế và quản trị, hành vi người tiêu dùng trên không gian số nhằm mục đích đề ra chiến lược phát triển cho tổ chức",
        subItems: [
          "PPC-K2.1 – Phân tích các xu hướng công nghệ trong kinh tế và quản trị, hành vi người tiêu dùng trên không gian số.",
          "PPC-K2.2 – Đề xuất các chiến lược phát triển phù hợp cho tổ chức dựa trên phân tích các yếu tố liên quan",
        ],
      },
      {
        code: "PLO3 (K3)",
        description:
          "Đánh giá mức độ ảnh hưởng của các yếu tố bên trong và bên ngoài đến quá trình kinh doanh số của tổ chức",
        subItems: [
          "PPC-K3.1 – Đánh giá mức độ ảnh hưởng của các yếu tố bên trong đến quá trình kinh doanh số của tổ chức",
          "PPC-K3.2 – Đánh giá mức độ ảnh hưởng của các yếu tố bên ngoài đến quá trình kinh doanh số của tổ chức",
        ],
      },
      {
        code: "PLO4 (K4)",
        description:
          "Đề xuất các chiến lược kinh doanh số mang tính bền vững cho tổ chức dựa trên cơ sở xác định, đánh giá, phân tích các yếu tố liên quan",
        subItems: [
          "PPC-K4.1 – Xây dựng chiến lược kinh doanh số bền vững giúp tổ chức tồn tại và phát triển bền vững.",
          "PPC-K4.2 – Đảm bảo chiến lược kinh doanh số của tổ chức, luôn quan tâm đến các vấn đề bảo vệ môi trường, phục vụ cộng đồng, phát triển xã hội.",
        ],
      },
    ],
  },
  {
    groupTitle: "Kỹ năng tổng quát",
    items: [
      {
        code: "PLO5 (S1)",
        description:
          "Giao tiếp hiệu quả trong các bối cảnh với nhiều phương thức khác nhau trong kỷ nguyên số",
        subItems: [
          "PPC-S1.1 – Giao tiếp bằng lời nói, văn bản và đa phương tiện trong kỷ nguyên số",
          "PPC-S1.2 – Ứng xử với cá nhân, tổ chức liên quan trong môi trường đa dạng, tôn trọng sự khác biệt đa văn hóa.",
        ],
      },
      {
        code: "PLO6 (S2)",
        description:
          "Phối hợp làm việc với người khác một cách hiệu quả trong vai trò là một thành viên trong nhóm hay một nhà lãnh đạo truyền cảm hứng",
        subItems: [
          "PPC-S2.1 – Lập kế hoạch làm việc hợp lý cho bản thân và đội nhóm một cách khoa học",
          "PPC-S2.2 – Phối hợp làm việc với đội nhóm một cách hiệu quả",
          "PPC-S2.3 – Kiểm soát tiến độ công việc và đề xuất các cải tiến phù hợp",
        ],
      },
    ],
  },
  {
    groupTitle: "Kỹ năng chuyên môn",
    items: [
      {
        code: "PLO7 (S3)",
        description:
          "Ứng dụng công cụ số để vận hành hiệu quả hoạt động của tổ chức",
        subItems: [
          "PPC-S3.1 – Ứng dụng thiết bị và phần mềm chuyển đổi số",
          "PPC-S3.2 – Khai thác thông tin và dữ liệu nhằm bảo mật an ninh số",
        ],
      },
      {
        code: "PLO8 (S4)",
        description:
          "Giải quyết các vấn đề trong môi trường số, đồng thời có khả năng sáng tạo nội dung kỹ thuật số",
        subItems: [
          "PPC-S4.1 – Xử lý tình huống và giải quyết vấn đề trong môi trường số",
          "PPC-S4.2 – Sáng tạo nội dung kỹ thuật số",
        ],
      },
    ],
  },
  {
    groupTitle: "Mức độ tự chủ và chịu trách nhiệm chung",
    items: [
      {
        code: "PLO9 (A1)",
        description:
          "Tuân thủ pháp luật, thể hiện sự hiểu biết về các chuẩn mực đạo đức và trách nhiệm xã hội",
        subItems: [
          "PPC-A1.1 – Tuân thủ pháp luật khi thực hiện các nghiệp vụ về kinh tế số",
          "PPC-A1.2 – Giải thích tầm quan trọng của đạo đức nghề nghiệp và trách nhiệm xã hội trong việc thực hiện các nghiệp vụ kinh tế số.",
        ],
      },
      {
        code: "PLO10 (A2)",
        description:
          "Thích ứng sự thay đổi trong nhiều bối cảnh, định hướng tương lai rõ ràng, thể hiện động cơ khởi nghiệp, đổi mới sáng tạo và học tập suốt đời.",
        subItems: [
          "PPC-A2.1 – Có thói quen suy ngẫm về những nhận xét, phản hồi kết quả làm việc của bản thân",
          "PPC-A2.2 – Tìm hiểu xu hướng và sự thay đổi của nghề nghiệp trong bối cảnh toàn cầu hoá để định hướng cho việc học tập suốt đời",
          "PPC-A2.3 – Thể hiện tinh thần khởi nghiệp, đổi mới sáng tạo trong lĩnh vực Kinh tế số.",
        ],
      },
    ],
  },
];

export const leaders = [
  {
    image: "/images/ve-nganh-kinh-te-so/ts-bui-van-thoi.jpg",
    alt: "TS. Bùi văn thời - Phó Trưởng Khoa, Trưởng bộ môn kinh tế số",
    name: "TS. Bùi văn thời",
    role: "Phó Trưởng KHOA, Trưởng bộ môn kinh tế số",
    email: "bvthoi@ntt.edu.vn",
  },
  {
    image: "/images/ve-nganh-kinh-te-so/ths-tran-thanh-tung.jpg",
    alt: "THS. TRẦN THANH TÙNG - Phó Trưởng bộ môn kinh tế số",
    name: "THS. TRẦN THANH TÙNG",
    role: "PHÓ TRƯỞNG BỘ MÔN KINH TẾ SỐ",
    email: "tran.tung@nttu.edu.vn",
  },
];

export const careerOpportunities = [
  {
    title: "Chuyên viên kinh doanh số:",
    description:
      "Lập kế hoạch, tổ chức thực hiện, giám sát các hoạt động kinh doanh số.",
  },
  {
    title: "Chuyên viên Digital Marketing:",
    description:
      "Lập kế hoạch, tổ chức thực hiện và giám sát các chiến dịch tiếp thị trực tuyến trên các nền tảng số như: YouTube, Google, Facebook, TikTok, Instagram, …",
  },
  {
    title: "Chuyên viên thương mại điện tử:",
    description:
      "Lập kế hoạch, tổ chức thực hiện và quản lý vận hành kinh doanh trên các sàn thương mại điện tử như Shopee, Lazada, Amazon,…",
  },
  {
    title: "Chuyên viên chuyển đổi số:",
    description:
      "Số hóa thông tin, quy trình, phương thức sản xuất dựa trên các công nghệ số.",
  },
  {
    title: "Chuyên viên ứng dụng AI:",
    description:
      "Nghiên cứu và triển khai các công nghệ AI tiên tiến có sẵn trên thị trường nhằm hỗ trợ và nâng cao hiệu suất làm việc của các bộ phận trong công ty.",
  },
  {
    title: "Quản lý dự án công nghệ thông tin (IT Project Manager):",
    description:
      "Xác định mục tiêu, lập kế hoạch, quản lý nguồn lực, quản lý chất lượng, quản lý tiến độ, quản lý rủi ro, đánh giá và phản hồi. – Quản lý và phát triển hệ thống chăm sóc khách hàng qua nền tảng số.",
  },
];

export const featuredDocuments: DocumentItem[] = [
  {
    image: "/images/ve-nganh-kinh-te-so/cam-nang-kts.png",
    alt: "Cẩm nang nghề nghiệp ngành Kinh tế số",
    buttonLabel: "Tải về",
    href: "https://fba.ntt.edu.vn/wp-content/uploads/2026/07/Cam-nang-Nghe-nghiep-Nganh-Kinh-te-so-V1.pdf",
  },
  {
    image: "/images/ve-nganh-kinh-te-so/phan-tich-vi-tri-kts.png",
    alt: "Phân tích vị trí cơ hội việc làm ngành Kinh tế số NTTU",
    buttonLabel: "Tải về",
    href: "https://fba.ntt.edu.vn/wp-content/uploads/2026/07/Phan-tich-vi-tri-co-hoi-viec-lam-Nganh-Kinh-te-so-NTTU.pdf",
  },
  {
    image: "/images/ve-nganh-kinh-te-so/thuc-tap-viec-lam-kts.png",
    alt: "Cẩm nang thực tập việc làm thêm cho sinh viên Kinh tế số NTTU",
    buttonLabel: "Tải về",
    href: "https://fba.ntt.edu.vn/wp-content/uploads/2026/07/Cam-nang-Thuc-tap-Viec-lam-them-cho-sinh-vien-Kinh-te-so_NTTU.pdf",
  },
];

export const sliderDocuments: DocumentItem[] = [
  {
    image: "/images/ve-nganh-kinh-te-so/phan-tich-du-lieu-kts.png",
    alt: "Cẩm nang nghề Phân tích dữ liệu cho Sinh viên Ngành Kinh tế số",
    buttonLabel: "Tải tài liệu về",
    href: "https://fba.ntt.edu.vn/wp-content/uploads/2026/07/Cam-nang-nghe-Phan-tich-du-lieu-cho-Sinh-vien-Nganh-Kinh-te-so_NTTU.pdf",
  },
  {
    image: "/images/ve-nganh-kinh-te-so/web3-blockchain-kts.png",
    alt: "Cẩm nang nghề nghiệp Lĩnh vực Web3 - Blockchain cho Sinh viên ngành Kinh tế số",
    buttonLabel: "Tải tài liệu về",
    href: "https://fba.ntt.edu.vn/wp-content/uploads/2026/07/Cam-nang-nghe-nghiep-Linh-vuc-Web3-Blockchain-cho-Sinh-vien-nganh-Kinh-te-so_NTTU.pdf",
  },
  {
    image: "/images/ve-nganh-kinh-te-so/ung-dung-ai-kts.png",
    alt: "Cẩm nang nghề Ứng dụng AI cho Sinh viên Ngành Kinh tế số",
    buttonLabel: "Tải tài liệu về",
    href: "https://fba.ntt.edu.vn/wp-content/uploads/2026/07/Cam-nang-nghe-Ung-dung-AI-cho-Sinh-vien-Nganh-Kinh-te-so_NTTU.pdf",
  },
  {
    image: "/images/ve-nganh-kinh-te-so/chuyen-doi-so-kts.png",
    alt: "Cẩm nang nghề Chuyển đổi số cho Sinh viên Ngành Kinh tế số",
    buttonLabel: "Tải tài liệu về",
    href: "https://fba.ntt.edu.vn/wp-content/uploads/2026/07/Cam-nang-nghe-Chuyen-doi-so-cho-Sinh-vien-Nganh-Kinh-te-so_NTTU.pdf",
  },
  {
    image: "/images/ve-nganh-kinh-te-so/marketing-so-kts.png",
    alt: "Cẩm nang nghề Marketing số cho Sinh viên ngành Kinh tế số",
    buttonLabel: "Tải tài liệu về",
    href: "https://fba.ntt.edu.vn/wp-content/uploads/2026/07/Cam-nang-nghe-Marketing-so-cho-Sinh-vien-nganh-Kinh-te-so_NTTU.pdf",
  },
  {
    image: "/images/ve-nganh-kinh-te-so/thuong-mai-so-kts.png",
    alt: "Cẩm nang nghề Thương mại số cho Sinh viên Ngành Kinh tế số",
    buttonLabel: "Tải tài liệu về",
    href: "https://fba.ntt.edu.vn/wp-content/uploads/2026/07/Cam-nang-nghe-Thuong-mai-so-cho-Sinh-vien-Nganh-Kinh-te-so_NTTU.pdf",
  },
  {
    image: "/images/ve-nganh-kinh-te-so/kinh-doanh-so-kts.png",
    alt: "Cẩm nang nghề Kinh doanh số cho Sinh viên Ngành Kinh tế số",
    buttonLabel: "Tải tài liệu về",
    href: "https://fba.ntt.edu.vn/wp-content/uploads/2026/07/Cam-nang-nghe-Kinh-doanh-so-cho-Sinh-vien-Nganh-Kinh-te-so_NTTU.pdf",
  },
];

export const learningEnvironmentPoints = [
  "– Đội ngũ giảng viên trẻ, năng động, nhiệt tình, có các giáo sư đến từ các trường quốc tế và đội ngũ chuyên gia đến từ Doanh nghiệp",
  "– 100% phòng học và phòng thực hành đều được trang bị máy lạnh, hệ thống wifi miễn phí khắp các phòng học. Hệ thống 11 phòng thí nghiệm được xây dựng qui mô và hiện đại theo tiêu chuẩn quốc tế",
  "– Hằng năm đều có những đợt kiến tập, thực tập tại nhà máy, doanh nghiệp nhằm kết hợp giữa kiến thức lý thuyết và thực tiễn",
  "– Hệ thống thư viện, nhà ăn, siêu thị được trang bị đầy đủ",
];
