import type { Metadata } from "next";
import { DangNhapPortal } from "./_components/DangNhapPortal";

export const metadata: Metadata = {
  title: "Đăng nhập & Thẻ Thành Viên Số",
  description:
    "Cổng đăng nhập bằng MSSV dành cho thành viên CLB Kinh tế Số (NDEC – Trường ĐH Nguyễn Tất Thành) để mở Thẻ Thành Viên Số QR và điểm danh sự kiện.",
};

export default function DangNhapPage() {
  return <DangNhapPortal />;
}
