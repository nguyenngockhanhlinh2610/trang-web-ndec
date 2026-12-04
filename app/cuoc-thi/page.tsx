import type { Metadata } from "next";
import { Badge, Card, Section } from "@/components/shared";

export const metadata: Metadata = {
  title: "Cuộc thi",
  description: "Thông tin các cuộc thi do Câu lạc bộ NDEC tổ chức.",
};

export default function CuocThiPage() {
  return (
    <Section
      title="Cuộc thi"
      subtitle="Khung trang Cuộc thi (phụ trách trong thư mục app/cuoc-thi/ và content/contests/)."
    >
      <Card>
        <Badge variant="accent">Đang xây dựng</Badge>
        <p className="mt-3 text-sm text-muted">
          Thành viên phụ trách sẽ bổ sung thông tin cuộc thi, thể lệ, timeline và link đăng ký tại đây.
        </p>
      </Card>
    </Section>
  );
}
