import type { Metadata } from "next";
import { MemberLoginView } from "./_components/MemberLoginView";

export const metadata: Metadata = {
  title: "Đăng nhập",
  description:
    "Cổng đăng nhập dành cho thành viên CLB Kinh tế số (NDEC) bằng MSSV và ngày tháng năm sinh.",
};

export default function DangNhapPage() {
  return <MemberLoginView />;
}
