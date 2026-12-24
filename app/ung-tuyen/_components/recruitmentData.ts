export interface DepartmentItem {
  id: "truyen-thong" | "hoc-thuat" | "su-kien";
  name: string;
  shortTag: string;
  summary: string;
  highlights: string[];
}

export interface RecruitmentStep {
  step: string;
  title: string;
  time: string;
  description: string;
}

export interface CohortDetection {
  cohortLabel: string;
  entryYear: number;
  studyYearNumber: number;
  studyYearLabel: string;
  googleFormYearOption: string;
  isOtherYear: boolean;
}

export const CLUB_LINKS = {
  googleFormViewUrl: "https://forms.gle/apBB5ertXMA1fv3L8",
  zaloGroupUrl: "https://zalo.me/g/ozan5o5tk2dtb3nodnnl",
  fanpageUrl: "https://www.facebook.com/share/1CmCLT7Zm7/?mibextid=wwXIfr",
};

export const RECRUITMENT_PERIOD = {
  batch: "Đợt tuyển thành viên CLB Kinh tế Số (NDEC) – NTTU",
  deadlineText: "Mở đơn trực tuyến đợt học kỳ 2026 – 2027 (Khoa Quản trị Kinh doanh – NTTU)",
  interviewNote: "Phỏng vấn & làm quen Ban chuyên môn trong vòng 5–7 ngày sau khi nộp đơn",
};

export const RECRUITMENT_STEPS: RecruitmentStep[] = [
  {
    step: "01",
    title: "Nộp đơn trực tuyến",
    time: "Đang mở đơn",
    description:
      "Điền thông tin sinh viên NTTU (MSSV 10 số, Khoa/Ngành/Lớp), chọn 1 trong 3 Ban phù hợp và gửi trực tiếp về hệ thống CLB.",
  },
  {
    step: "02",
    title: "Phỏng vấn làm quen",
    time: "Sau 5–7 ngày nộp đơn",
    description:
      "Trò chuyện cởi mở cùng Ban Điều hành và Trưởng ban để hiểu rõ định hướng, thế mạnh và kỳ vọng của bạn tại NDEC.",
  },
  {
    step: "03",
    title: "Thử thách cùng Ban",
    time: "2 tuần trải nghiệm",
    description:
      "Tham gia hoạt động thực tế cùng Ban chuyên môn để nhận Thẻ Thành Viên Số NDEC và chính thức trở thành thành viên CLB.",
  },
];

export const DEPARTMENTS: DepartmentItem[] = [
  {
    id: "truyen-thong",
    name: "Ban Truyền thông",
    shortTag: "Sáng tạo nội dung & Thiết kế",
    summary:
      "Xây dựng hình ảnh, quản trị fanpage/website, thiết kế ấn phẩm và quay dựng video lan tỏa các hoạt động của CLB Kinh tế Số NDEC.",
    highlights: [
      "Lên kế hoạch nội dung và quản trị các kênh truyền thông chính thức của CLB",
      "Thiết kế poster sự kiện, ấn phẩm số và bộ nhận diện thương hiệu NDEC",
      "Chụp ảnh, quay dựng video recap các buổi talkshow, workshop và cuộc thi",
    ],
  },
  {
    id: "hoc-thuat",
    name: "Ban Học thuật",
    shortTag: "Nghiên cứu & Chuyên môn số",
    summary:
      "Nghiên cứu chuyên sâu về Kinh tế số, AI, Chuyển đổi số; biên soạn tài liệu sinh hoạt học thuật, bộ đề cuộc thi và kết nối nghiên cứu khoa học.",
    highlights: [
      "Nghiên cứu chủ đề Kinh tế số, Thương mại điện tử, Fintech và ứng dụng AI",
      "Xây dựng nội dung chuyên môn cho workshop, talkshow và cuộc thi học thuật",
      "Đồng hành hỗ trợ sinh viên NTTU tham gia NCKH và các cuộc thi Business Case",
    ],
  },
  {
    id: "su-kien",
    name: "Ban Sự kiện",
    shortTag: "Tổ chức & Điều phối chương trình",
    summary:
      "Lên ý tưởng kịch bản, lập kế hoạch vận hành, điểm danh và trực tiếp điều phối các buổi workshop, talkshow, giao lưu doanh nghiệp của CLB.",
    highlights: [
      "Thiết kế kịch bản chi tiết, timeline và điều phối sân khấu chương trình",
      "Quản lý công tác hậu cần, đón tiếp diễn giả và check-in thành viên",
      "Tạo không gian gắn kết cộng đồng sinh viên năng động tại Đại học Nguyễn Tất Thành",
    ],
  },
];

export const COMPETITION_INTERESTS = [
  "Khởi nghiệp và đổi mới sáng tạo",
  "Nghiên cứu khoa học",
  "Ứng dụng công nghệ chuyển đổi số",
  "Business case",
] as const;

/**
 * Tự động nhận diện Khóa & Năm học từ MSSV Trường ĐH Nguyễn Tất Thành (10 chữ số).
 * Quy ước CLB: mốc K25 (2 chữ số đầu = 25, năm nhập học 2025) là Sinh viên năm 1.
 */
export function detectCohortFromMssv(mssv: string): CohortDetection | null {
  const digits = mssv.replace(/\D/g, "");
  if (digits.length < 2) return null;

  const prefix = Number.parseInt(digits.slice(0, 2), 10);
  if (!Number.isFinite(prefix) || prefix < 19 || prefix > 29) {
    return null;
  }

  const entryYear = 2000 + prefix;
  // Mốc K25 = 2025 là năm 1 -> năm học = max(1, 2025 - entryYear + 1)
  const rawStudyYear = 2025 - entryYear + 1;
  const studyYearNumber = Math.max(1, Math.min(5, rawStudyYear));
  const cohortLabel = `K${prefix}`;

  if (studyYearNumber <= 3) {
    const label = `Sinh viên năm ${studyYearNumber}`;
    return {
      cohortLabel,
      entryYear,
      studyYearNumber,
      studyYearLabel: label,
      googleFormYearOption: label,
      isOtherYear: false,
    };
  }

  const otherLabel = `Sinh viên năm ${studyYearNumber}`;
  return {
    cohortLabel,
    entryYear,
    studyYearNumber,
    studyYearLabel: otherLabel,
    googleFormYearOption: otherLabel,
    isOtherYear: true,
  };
}
