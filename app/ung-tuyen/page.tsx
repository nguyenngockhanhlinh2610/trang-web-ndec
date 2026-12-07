import type { Metadata } from "next";
import { UngTuyenView } from "./_components/UngTuyenView";

export const metadata: Metadata = {
  title: "Ứng tuyển thành viên CLB",
  description:
    "Tìm hiểu quy trình tuyển thành viên, các Ban đang tuyển và điền biểu mẫu ứng tuyển Câu lạc bộ NDEC.",
};

export default function UngTuyenPage() {
  return <UngTuyenView />;
}
