import type { Metadata } from "next";
import { Badge, Card, Section } from "@/components/shared";

export const metadata: Metadata = {
  title: "Ứng tuyển thành viên CLB",
  description: "Đăng ký ứng tuyển trở thành thành viên Câu lạc bộ NDEC.",
};

export default function UngTuyenPage() {
  return (
    <Section
      title="Ứng tuyển thành viên CLB NDEC"
      subtitle="Khung trang Ứng tuyển (phụ trách trong thư mục app/ung-tuyen/ và app/api/)."
    >
      <Card>
        <Badge>Đang xây dựng</Badge>
        <p className="mt-3 text-sm text-muted">
          Thành viên phụ trách sẽ xây dựng biểu mẫu ứng tuyển và kết nối API lưu dữ liệu tại đây.
        </p>
      </Card>
    </Section>
  );
}
