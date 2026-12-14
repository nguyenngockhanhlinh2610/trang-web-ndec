export interface ClubStat {
  value: string;
  label: string;
  detail: string;
}

export interface DepartmentMember {
  name: string;
  role: string;
  cohort: string;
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
      name: "Nguyễn Minh Anh",
      role: "Trưởng ban Truyền thông",
      cohort: "K23 • Quản trị Kinh doanh",
    },
    deputy: {
      name: "Trần Gia Bảo",
      role: "Phó ban Truyền thông",
      cohort: "K24 • Marketing số",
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
      name: "Phạm Tuấn Kiệt",
      role: "Trưởng ban Sự kiện",
      cohort: "K23 • Quản trị Kinh doanh",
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
      name: "Lê Hoàng Long",
      role: "Trưởng ban Học thuật",
      cohort: "K23 • Kinh tế số",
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
    id: "news-1",
    tag: "Hoạt động CLB",
    date: "08/12/2026",
    title: "NDEC khởi động chuỗi chuyên đề AI & Dữ liệu cho sinh viên năm 2026",
    summary:
      "Chuỗi workshop thực hành giúp thành viên tiếp cận phân tích dữ liệu thương mại điện tử và ứng dụng AI trong quản trị.",
  },
  {
    id: "news-2",
    tag: "Tuyển thành viên",
    date: "02/12/2026",
    title: "Mở đơn tuyển thành viên Gen 8 cho 3 ban chuyên môn tại NDEC",
    summary:
      "Cơ hội gia nhập Ban Chuyên môn, Ban Truyền thông và Ban Sự kiện dành cho sinh viên yêu thích kinh tế số.",
  },
  {
    id: "news-3",
    tag: "Chia sẻ kiến thức",
    date: "25/11/2026",
    title: "Tổng kết những điểm nhấn từ Mini Bootcamp Thiết kế Sản phẩm Số",
    summary:
      "Hơn 60 sinh viên đã hoàn thành nguyên mẫu giao diện đầu tiên và nhận góp ý trực tiếp từ mentor doanh nghiệp.",
  },
];
