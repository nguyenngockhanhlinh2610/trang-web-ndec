import type { Metadata } from "next";
import { Badge, Card, Section } from "@/components/shared";

export const metadata: Metadata = {
  title: "Tin tức",
  description: "Tin tức và bài viết mới nhất từ Câu lạc bộ NDEC.",
};

export default function TinTucPage() {
  return (
    <Section
      title="Tin tức CLB NDEC"
      subtitle="Khung trang Tin tức (phụ trách trong thư mục app/tin-tuc/ và content/posts/)."
    >
      <Card>
        <Badge>Đang xây dựng</Badge>
        <p className="mt-3 text-sm text-muted">
          Thành viên phụ trách sẽ bổ sung danh sách bài viết, bộ lọc chuyên mục và trang chi tiết tại đây.
        </p>
      </Card>
    </Section>
  );
}
