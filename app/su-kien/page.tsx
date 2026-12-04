import type { Metadata } from "next";
import { Badge, Card, Section } from "@/components/shared";

export const metadata: Metadata = {
  title: "Sự kiện",
  description: "Các sự kiện, workshop và hoạt động của Câu lạc bộ NDEC.",
};

export default function SuKienPage() {
  return (
    <Section
      title="Sự kiện"
      subtitle="Khung trang Sự kiện (phụ trách trong thư mục app/su-kien/ và content/events/)."
    >
      <Card>
        <Badge>Đang xây dựng</Badge>
        <p className="mt-3 text-sm text-muted">
          Thành viên phụ trách sẽ bổ sung danh sách sự kiện sắp diễn ra, đã kết thúc và trang chi tiết tại đây.
        </p>
      </Card>
    </Section>
  );
}
