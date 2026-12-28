export interface ClubStat {
  value: string;
  label: string;
  detail: string;
}

export interface DepartmentMember {
  name: string;
  role: string;
  cohort: string;
  studentId?: string;
  className?: string;
  major?: string;
  year?: string;
  gender?: string;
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
  deputy?: DepartmentMember;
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
      studentId: "2500011610",
      className: "25DKTS1A",
      major: "Kinh tế số",
      year: "Năm 2",
      gender: "Nam",
      avatar: "/images/gioi-thieu/luong-nguyen-gia-huy.png",
    },
    {
      name: "Nguyễn Đào Quỳnh Như",
      role: "Phó Chủ nhiệm CLB NDEC",
      cohort: "Phụ trách Đối ngoại & Vận hành",
      studentId: "2500018712",
      className: "25DKTS1A",
      major: "Kinh tế số",
      year: "Năm 2",
      gender: "Nữ",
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
      cohort: "25DKTS1A • Kinh tế số (Năm 2)",
      studentId: "2500020455",
      className: "25DKTS1A",
      major: "Kinh tế số",
      year: "Năm 2",
      gender: "Nam",
      avatar: "/images/gioi-thieu/ninh-nguyen-quang-son.png",
    },
    deputy: {
      name: "Nguyễn Ngọc Khánh Linh",
      role: "Phó ban Truyền thông",
      cohort: "25DKTS1A • Kinh tế số (Năm 2)",
      studentId: "2500016006",
      className: "25DKTS1A",
      major: "Kinh tế số",
      year: "Năm 2",
      gender: "Nữ",
      avatar: "/images/gioi-thieu/nguyen-ngoc-khanh-linh.png",
    },
    members: [
      {
        name: "Nguyễn Hoàng Anh",
        role: "Thành viên",
        cohort: "25DKTS1A • Kinh tế số (Năm 2)",
        studentId: "2500016990",
        className: "25DKTS1A",
        major: "Kinh tế số",
        year: "Năm 2",
        gender: "Nam",
      },
      {
        name: "Phạm Lê Trúc Anh",
        role: "Thành viên",
        cohort: "25DKTS1A • Kinh tế số (Năm 2)",
        studentId: "2500010410",
        className: "25DKTS1A",
        major: "Kinh tế số",
        year: "Năm 2",
        gender: "Nữ",
      },
      {
        name: "Huỳnh Chí Bảo",
        role: "Thành viên",
        cohort: "25DKTS1A • Kinh tế số (Năm 2)",
        studentId: "2500011417",
        className: "25DKTS1A",
        major: "Kinh tế số",
        year: "Năm 2",
        gender: "Nam",
      },
      {
        name: "Bùi Quang Hoàng",
        role: "Thành viên",
        cohort: "26DQT1B • Quản trị kinh doanh (Năm 1)",
        studentId: "2600026498",
        className: "26DQT1B",
        major: "Quản trị kinh doanh",
        year: "Năm 1",
        gender: "Nam",
      },
      {
        name: "Phạm Thành Long",
        role: "Thành viên",
        cohort: "25DKTS1A • Kinh tế số (Năm 2)",
        studentId: "2500020356",
        className: "25DKTS1A",
        major: "Kinh tế số",
        year: "Năm 2",
        gender: "Nam",
      },
      {
        name: "Nguyễn Ngọc Ngân",
        role: "Thành viên",
        cohort: "25DKTS1A • Kinh tế số (Năm 2)",
        studentId: "2500016610",
        className: "25DKTS1A",
        major: "Kinh tế số",
        year: "Năm 2",
        gender: "Nữ",
      },
      {
        name: "Đỗ Duy Nhân",
        role: "Thành viên",
        cohort: "25DKTS1A • Kinh tế số (Năm 2)",
        studentId: "2500019496",
        className: "25DKTS1A",
        major: "Kinh tế số",
        year: "Năm 2",
        gender: "Nam",
      },
      {
        name: "Nguyễn Đào Quỳnh Như",
        role: "Phó Chủ nhiệm",
        cohort: "25DKTS1A • Kinh tế số (Năm 2)",
        studentId: "2500018712",
        className: "25DKTS1A",
        major: "Kinh tế số",
        year: "Năm 2",
        gender: "Nữ",
        avatar: "/images/gioi-thieu/nguyen-dao-quynh-nhu.png",
      },
      {
        name: "Vũ Thị Kiều Oanh",
        role: "Thành viên",
        cohort: "26DQT2A • Quản trị kinh doanh (Năm 1)",
        studentId: "2600032458",
        className: "26DQT2A",
        major: "Quản trị kinh doanh",
        year: "Năm 1",
        gender: "Nữ",
      },
      {
        name: "Lê Phát Tài",
        role: "Thành viên",
        cohort: "25DKTS1A • Kinh tế số (Năm 2)",
        studentId: "2500017428",
        className: "25DKTS1A",
        major: "Kinh tế số",
        year: "Năm 2",
        gender: "Nam",
      },
      {
        name: "Lý Thanh Uyên",
        role: "Thành viên",
        cohort: "25DKTS1A • Kinh tế số (Năm 2)",
        studentId: "2500018192",
        className: "25DKTS1A",
        major: "Kinh tế số",
        year: "Năm 2",
        gender: "Nữ",
      },
      {
        name: "Nguyễn Nhật Quỳnh Uyên",
        role: "Thành viên",
        cohort: "26DQT1A • Quản trị kinh doanh (Năm 1)",
        studentId: "2600023614",
        className: "26DQT1A",
        major: "Quản trị kinh doanh",
        year: "Năm 1",
      },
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
      cohort: "25DKTS1A • Kinh tế số (Năm 2)",
      studentId: "2500010414",
      className: "25DKTS1A",
      major: "Kinh tế số",
      year: "Năm 2",
      gender: "Nữ",
      avatar: "/images/gioi-thieu/ly-thi-my-thi.jpg",
    },
    members: [
      {
        name: "Huỳnh Thị Lan Anh",
        role: "Thành viên",
        cohort: "26DKTS1A • Kinh tế số (Năm 1)",
        studentId: "2600024631",
        className: "26DKTS1A",
        major: "Kinh tế số",
        year: "Năm 1",
        gender: "Nữ",
      },
      {
        name: "Nguyễn Hoàng Anh",
        role: "Thành viên",
        cohort: "25DKTS1A • Kinh tế số (Năm 2)",
        studentId: "2500016990",
        className: "25DKTS1A",
        major: "Kinh tế số",
        year: "Năm 2",
        gender: "Nam",
      },
      {
        name: "Nguyễn Hoàng Kim Anh",
        role: "Thành viên",
        cohort: "26DKTS1A • Kinh tế số (Năm 1)",
        studentId: "2600025699",
        className: "26DKTS1A",
        major: "Kinh tế số",
        year: "Năm 1",
        gender: "Nữ",
      },
      {
        name: "Phạm Lê Trúc Anh",
        role: "Thành viên",
        cohort: "25DKTS1A • Kinh tế số (Năm 2)",
        studentId: "2500010410",
        className: "25DKTS1A",
        major: "Kinh tế số",
        year: "Năm 2",
        gender: "Nữ",
      },
      {
        name: "Nguyễn Trần Tấn Đạt",
        role: "Thành viên",
        cohort: "25DKTS1A • Kinh tế số (Năm 2)",
        studentId: "2500010238",
        className: "25DKTS1A",
        major: "Kinh tế số",
        year: "Năm 2",
        gender: "Nam",
      },
      {
        name: "Trần Thị Bích Hà",
        role: "Thành viên",
        cohort: "25DKTS1A • Kinh tế số (Năm 2)",
        studentId: "2500015532",
        className: "25DKTS1A",
        major: "Kinh tế số",
        year: "Năm 2",
        gender: "Nữ",
      },
      {
        name: "Đỗ Duy Nhân",
        role: "Thành viên",
        cohort: "25DKTS1A • Kinh tế số (Năm 2)",
        studentId: "2500019496",
        className: "25DKTS1A",
        major: "Kinh tế số",
        year: "Năm 2",
        gender: "Nam",
      },
      {
        name: "Nguyễn Đào Quỳnh Như",
        role: "Phó Chủ nhiệm",
        cohort: "25DKTS1A • Kinh tế số (Năm 2)",
        studentId: "2500018712",
        className: "25DKTS1A",
        major: "Kinh tế số",
        year: "Năm 2",
        gender: "Nữ",
        avatar: "/images/gioi-thieu/nguyen-dao-quynh-nhu.png",
      },
      {
        name: "Bùi Thị Ngọc Trâm",
        role: "Thành viên",
        cohort: "25DKTS1A • Kinh tế số (Năm 2)",
        studentId: "2500010949",
        className: "25DKTS1A",
        major: "Kinh tế số",
        year: "Năm 2",
        gender: "Nữ",
      },
      {
        name: "Đặng Hồ Tú Uyên",
        role: "Thành viên",
        cohort: "25DKTS1A • Kinh tế số (Năm 2)",
        studentId: "2500019169",
        className: "25DKTS1A",
        major: "Kinh tế số",
        year: "Năm 2",
        gender: "Nữ",
      },
      {
        name: "Huỳnh Văn Uyên Vy",
        role: "Thành viên",
        cohort: "26DMK1D • Marketing (Năm 1)",
        studentId: "2600030425",
        className: "26DMK1D",
        major: "Marketing",
        year: "Năm 1",
        gender: "Nữ",
      },
      {
        name: "Trịnh Thị Ngọc Yến",
        role: "Thành viên",
        cohort: "25DKTS1A • Kinh tế số (Năm 2)",
        studentId: "2500015013",
        className: "25DKTS1A",
        major: "Kinh tế số",
        year: "Năm 2",
        gender: "Nữ",
      },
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
      cohort: "25DKTS1A • Kinh tế số (Năm 2)",
      studentId: "2500010347",
      className: "25DKTS1A",
      major: "Kinh tế số",
      year: "Năm 2",
      gender: "Nữ",
      avatar: "/images/gioi-thieu/nguyen-pham-khanh-nhi.png",
    },
    members: [
      {
        name: "Nguyễn Lâm Phương Băng",
        role: "Thành viên",
        cohort: "25DQT1D • Quản trị kinh doanh (Năm 2)",
        studentId: "2500020509",
        className: "25DQT1D",
        major: "Quản trị kinh doanh",
        year: "Năm 2",
        gender: "Nữ",
      },
      {
        name: "Huỳnh Chí Bảo",
        role: "Thành viên",
        cohort: "25DKTS1A • Kinh tế số (Năm 2)",
        studentId: "2500011417",
        className: "25DKTS1A",
        major: "Kinh tế số",
        year: "Năm 2",
        gender: "Nam",
      },
      {
        name: "Đỗ Hữu Cảnh",
        role: "Thành viên",
        cohort: "25DMK1A • Marketing (Năm 2)",
        studentId: "2500011137",
        className: "25DMK1A",
        major: "Marketing",
        year: "Năm 2",
        gender: "Nam",
      },
      {
        name: "Hoàng Văn Cừ",
        role: "Thành viên",
        cohort: "25DTMDT1B • Thương mại điện tử (Năm 2)",
        studentId: "2500016046",
        className: "25DTMDT1B",
        major: "Thương mại điện tử",
        year: "Năm 2",
        gender: "Nam",
      },
      {
        name: "Lê Kiều Mỹ Diệu",
        role: "Thành viên",
        cohort: "26DKTS1A • Kinh tế số (Năm 1)",
        studentId: "2600030806",
        className: "26DKTS1A",
        major: "Kinh tế số",
        year: "Năm 1",
        gender: "Nữ",
      },
      {
        name: "Vũ Quang Dũng",
        role: "Thành viên",
        cohort: "26DKTS1A • Kinh tế số (Năm 1)",
        studentId: "2600026709",
        className: "26DKTS1A",
        major: "Kinh tế số",
        year: "Năm 1",
        gender: "Nam",
      },
      {
        name: "Lê Nguyễn Bá Dương",
        role: "Thành viên",
        cohort: "25DKTS1A • Kinh tế số (Năm 2)",
        studentId: "2500019840",
        className: "25DKTS1A",
        major: "Kinh tế số",
        year: "Năm 2",
        gender: "Nam",
      },
      {
        name: "Nguyễn Thị Thùy Dương",
        role: "Thành viên",
        cohort: "26DKTS1A • Kinh tế số (Năm 1)",
        studentId: "2600025828",
        className: "26DKTS1A",
        major: "Kinh tế số",
        year: "Năm 1",
        gender: "Nữ",
      },
      {
        name: "Trần Thị Bích Hà",
        role: "Thành viên",
        cohort: "25DKTS1A • Kinh tế số (Năm 2)",
        studentId: "2500015532",
        className: "25DKTS1A",
        major: "Kinh tế số",
        year: "Năm 2",
        gender: "Nữ",
      },
      {
        name: "Mai Minh Huy",
        role: "Thành viên",
        cohort: "25DTMDT1B • Thương mại điện tử (Năm 2)",
        studentId: "2500013614",
        className: "25DTMDT1B",
        major: "Thương mại điện tử",
        year: "Năm 2",
        gender: "Nam",
      },
      {
        name: "Đặng Trần Như Huỳnh",
        role: "Thành viên",
        cohort: "26DKTS1A • Kinh tế số (Năm 1)",
        studentId: "2600027236",
        className: "26DKTS1A",
        major: "Kinh tế số",
        year: "Năm 1",
        gender: "Nữ",
      },
      {
        name: "Nguyễn Thị Yến Khoa",
        role: "Thành viên",
        cohort: "26DKTS1A • Kinh tế số (Năm 1)",
        studentId: "2600032038",
        className: "26DKTS1A",
        major: "Kinh tế số",
        year: "Năm 1",
        gender: "Nữ",
      },
      {
        name: "Y Phúc Buôn Krông",
        role: "Thành viên",
        cohort: "26DQT2A • Quản trị kinh doanh (Năm 1)",
        studentId: "2600031306",
        className: "26DQT2A",
        major: "Quản trị kinh doanh",
        year: "Năm 1",
        gender: "Nam",
      },
      {
        name: "Nguyễn Ngọc Khánh Linh",
        role: "Phó ban Truyền thông",
        cohort: "25DKTS1A • Kinh tế số (Năm 2)",
        studentId: "2500016006",
        className: "25DKTS1A",
        major: "Kinh tế số",
        year: "Năm 2",
        gender: "Nữ",
        avatar: "/images/gioi-thieu/nguyen-ngoc-khanh-linh.png",
      },
      {
        name: "Nguyễn Thị Trà My",
        role: "Thành viên",
        cohort: "25DKTS1A • Kinh tế số (Năm 2)",
        studentId: "2500013251",
        className: "25DKTS1A",
        major: "Kinh tế số",
        year: "Năm 2",
        gender: "Nữ",
      },
      {
        name: "Huỳnh Trần Thanh Ngân",
        role: "Thành viên",
        cohort: "26DQT1A • Quản trị kinh doanh (Năm 1)",
        studentId: "2600033163",
        className: "26DQT1A",
        major: "Quản trị kinh doanh",
        year: "Năm 1",
        gender: "Nữ",
      },
      {
        name: "Nguyễn Thị Thuý Ngân",
        role: "Thành viên",
        cohort: "25DKTS1A • Kinh tế số (Năm 2)",
        studentId: "2500013205",
        className: "25DKTS1A",
        major: "Kinh tế số",
        year: "Năm 2",
        gender: "Nữ",
      },
      {
        name: "Nguyễn Đào Quỳnh Như",
        role: "Phó Chủ nhiệm",
        cohort: "25DKTS1A • Kinh tế số (Năm 2)",
        studentId: "2500018712",
        className: "25DKTS1A",
        major: "Kinh tế số",
        year: "Năm 2",
        gender: "Nữ",
        avatar: "/images/gioi-thieu/nguyen-dao-quynh-nhu.png",
      },
      {
        name: "Nguyễn Minh Tân",
        role: "Thành viên",
        cohort: "25DTMDT1B • Thương mại điện tử (Năm 2)",
        studentId: "2500016071",
        className: "25DTMDT1B",
        major: "Thương mại điện tử",
        year: "Năm 2",
        gender: "Nam",
      },
      {
        name: "Đoàn Triệu Thanh Thanh",
        role: "Thành viên",
        cohort: "26DKTS1A • Kinh tế số (Năm 1)",
        studentId: "2600027999",
        className: "26DKTS1A",
        major: "Kinh tế số",
        year: "Năm 1",
        gender: "Nữ",
      },
      {
        name: "Đinh Anh Tiến",
        role: "Thành viên",
        cohort: "25DKTS1A • Kinh tế số (Năm 2)",
        studentId: "2500016530",
        className: "25DKTS1A",
        major: "Kinh tế số",
        year: "Năm 2",
        gender: "Nam",
      },
      {
        name: "Lý Lục Trân Trân",
        role: "Thành viên",
        cohort: "26DKTS1A • Kinh tế số (Năm 1)",
        studentId: "2600026761",
        className: "26DKTS1A",
        major: "Kinh tế số",
        year: "Năm 1",
        gender: "Nữ",
      },
      {
        name: "Phạm Phú Lâm Vinh",
        role: "Thành viên",
        cohort: "25DXN1B • Kỹ thuật xét nghiệm y học (Năm 2)",
        studentId: "2500012981",
        className: "25DXN1B",
        major: "Kỹ thuật xét nghiệm y học",
        year: "Năm 2",
        gender: "Nam",
      },
      {
        name: "Nguyễn Thanh Yến",
        role: "Thành viên",
        cohort: "26DKTS1A • Kinh tế số (Năm 1)",
        studentId: "2600031728",
        className: "26DKTS1A",
        major: "Kinh tế số",
        year: "Năm 1",
        gender: "Nữ",
      },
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
