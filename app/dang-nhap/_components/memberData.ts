import { detectCohortFromMssv } from "@/app/ung-tuyen/_components/recruitmentData";

export type ClubDepartmentName =
  | "Ban Truyền thông"
  | "Ban Học thuật"
  | "Ban Sự kiện"
  | "Ban Chủ nhiệm";

export interface AttendanceRecord {
  id: string;
  eventTitle: string;
  eventCode: string;
  date: string;
  checkedInAt: string;
  method: "Quét QR Thẻ số" | "Mã phiên sự kiện";
  status: "Đã điểm danh" | "Đã đăng ký";
  points: number;
}

export interface MemberProfile {
  mssv: string;
  fullName: string;
  classCode: string;
  faculty: string;
  department: ClubDepartmentName;
  role: string;
  email: string;
  phone: string;
  joinedTerm: string;
  cardSerial: string;
  attendanceHistory: AttendanceRecord[];
}

export interface InternalMemberAccount extends MemberProfile {
  /** Mật khẩu mặc định theo chuẩn CLB: ndec@ddmmyyyy (VD: ndec@15082007) */
  defaultPassword: string;
}

export interface ActiveAttendanceEvent {
  code: string;
  title: string;
  date: string;
  location: string;
  points: number;
}

export const ACTIVE_ATTENDANCE_EVENTS: ActiveAttendanceEvent[] = [
  {
    code: "NDEC2026",
    title: "Sinh hoạt chuyên đề: Ứng dụng AI & Kinh tế số thực chiến",
    date: "Thứ Sáu, 26/12/2026 • 14:00 – 16:30",
    location: "Hội trường A.301 – Cơ sở An Phú Đông, ĐH Nguyễn Tất Thành",
    points: 10,
  },
  {
    code: "NDECWORKSHOP",
    title: "Workshop Phân tích Dữ liệu Kinh doanh cho Sinh viên NTTU",
    date: "Chủ Nhật, 10/01/2027 • 08:30 – 11:30",
    location: "Phòng Lab Kinh tế số – Khoa Quản trị Kinh doanh, NTTU",
    points: 15,
  },
];

export const INTERNAL_MEMBER_ACCOUNTS: InternalMemberAccount[] = [
  {
    mssv: "2500012345",
    defaultPassword: "ndec@15082007",
    fullName: "Nguyễn Minh Anh",
    classCode: "25DKTS1A",
    faculty: "Khoa Quản trị Kinh doanh",
    department: "Ban Truyền thông",
    role: "Thành viên chính thức",
    email: "2500012345@nttu.edu.vn",
    phone: "0912345678",
    joinedTerm: "Nhiệm kỳ 2026 – 2027",
    cardSerial: "NDEC-K25-0142",
    attendanceHistory: [
      {
        id: "ATT-2026-001",
        eventTitle: "Sinh hoạt đầu năm Ngành Kinh tế số – Năm học 2026–2027",
        eventCode: "SHDN2026",
        date: "13/11/2026",
        checkedInAt: "08:05 • 13/11/2026",
        method: "Quét QR Thẻ số",
        status: "Đã điểm danh",
        points: 10,
      },
      {
        id: "ATT-2026-002",
        eventTitle: "HUB Network HCMC Recruitment 2026 | The Entry Point",
        eventCode: "HUB2026",
        date: "05/12/2026",
        checkedInAt: "13:52 • 05/12/2026",
        method: "Quét QR Thẻ số",
        status: "Đã điểm danh",
        points: 10,
      },
      {
        id: "ATT-2026-003",
        eventTitle: "Sinh hoạt nội bộ Ban Truyền thông – Lập kế hoạch truyền thông Q1",
        eventCode: "BTT-Q1",
        date: "18/12/2026",
        checkedInAt: "18:10 • 18/12/2026",
        method: "Mã phiên sự kiện",
        status: "Đã điểm danh",
        points: 5,
      },
    ],
  },
  {
    mssv: "2400056789",
    defaultPassword: "ndec@20102006",
    fullName: "Trần Gia Bảo",
    classCode: "24DKTS1B",
    faculty: "Khoa Quản trị Kinh doanh",
    department: "Ban Học thuật",
    role: "Thành viên nòng cốt",
    email: "2400056789@nttu.edu.vn",
    phone: "0987654321",
    joinedTerm: "Nhiệm kỳ 2026 – 2027",
    cardSerial: "NDEC-K24-0089",
    attendanceHistory: [
      {
        id: "ATT-2026-101",
        eventTitle: "Sinh hoạt đầu năm Ngành Kinh tế số – Năm học 2026–2027",
        eventCode: "SHDN2026",
        date: "13/11/2026",
        checkedInAt: "07:55 • 13/11/2026",
        method: "Quét QR Thẻ số",
        status: "Đã điểm danh",
        points: 10,
      },
      {
        id: "ATT-2026-102",
        eventTitle: "Tọa đàm Nghiên cứu Khoa học & Business Case Kinh tế số",
        eventCode: "NCKH2026",
        date: "29/11/2026",
        checkedInAt: "14:02 • 29/11/2026",
        method: "Quét QR Thẻ số",
        status: "Đã điểm danh",
        points: 15,
      },
    ],
  },
  {
    mssv: "2500098765",
    defaultPassword: "ndec@05032007",
    fullName: "Lê Thảo Vy",
    classCode: "25DKTS2A",
    faculty: "Khoa Quản trị Kinh doanh",
    department: "Ban Sự kiện",
    role: "Thành viên chính thức",
    email: "2500098765@nttu.edu.vn",
    phone: "0934567890",
    joinedTerm: "Nhiệm kỳ 2026 – 2027",
    cardSerial: "NDEC-K25-0198",
    attendanceHistory: [
      {
        id: "ATT-2026-201",
        eventTitle: "Sinh hoạt đầu năm Ngành Kinh tế số – Năm học 2026–2027",
        eventCode: "SHDN2026",
        date: "13/11/2026",
        checkedInAt: "07:40 • 13/11/2026",
        method: "Quét QR Thẻ số",
        status: "Đã điểm danh",
        points: 15,
      },
    ],
  },
  {
    mssv: "2300011610",
    defaultPassword: "ndec@01012005",
    fullName: "Lương Nguyễn Gia Huy",
    classCode: "23DKTS1A",
    faculty: "Khoa Quản trị Kinh doanh",
    department: "Ban Chủ nhiệm",
    role: "Chủ nhiệm CLB NDEC",
    email: "2500011610@nttu.edu.vn",
    phone: "0901234567",
    joinedTerm: "Nhiệm kỳ 2026 – 2027",
    cardSerial: "NDEC-BCN-0001",
    attendanceHistory: [
      {
        id: "ATT-2026-301",
        eventTitle: "Sinh hoạt đầu năm Ngành Kinh tế số – Năm học 2026–2027",
        eventCode: "SHDN2026",
        date: "13/11/2026",
        checkedInAt: "07:30 • 13/11/2026",
        method: "Quét QR Thẻ số",
        status: "Đã điểm danh",
        points: 15,
      },
      {
        id: "ATT-2026-302",
        eventTitle: "Họp Ban Điều hành & Cố vấn Khoa QTKD – Triển khai học kỳ mới",
        eventCode: "BCN-HK1",
        date: "02/12/2026",
        checkedInAt: "09:00 • 02/12/2026",
        method: "Mã phiên sự kiện",
        status: "Đã điểm danh",
        points: 10,
      },
    ],
  },
];

export const TEST_ACCOUNTS_PREVIEW = INTERNAL_MEMBER_ACCOUNTS.map((acc) => ({
  mssv: acc.mssv,
  password: acc.defaultPassword,
  fullName: acc.fullName,
  department: acc.department,
  classCode: acc.classCode,
}));

export function toPublicProfile(account: InternalMemberAccount): MemberProfile {
  const { defaultPassword: _ignored, ...profile } = account;
  void _ignored;
  return profile;
}

export function findMemberByMssv(mssv: string): InternalMemberAccount | undefined {
  const clean = mssv.trim().replace(/\s+/g, "");
  return INTERNAL_MEMBER_ACCOUNTS.find((item) => item.mssv === clean);
}

/**
 * Tạo chuỗi định danh chuẩn ISO cho mã QR trên Thẻ Thành Viên Số NDEC
 * (gọn <= 40 ký tự để mã QR Version 3-M cực thoáng và dễ quét ở mọi khoảng cách).
 */
export function buildMemberQrPayload(member: MemberProfile): string {
  const cohort = detectCohortFromMssv(member.mssv)?.cohortLabel ?? "NTTU";
  return `NDEC|${member.mssv}|${cohort}|${member.cardSerial}`;
}
