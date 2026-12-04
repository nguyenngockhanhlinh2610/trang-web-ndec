feature/trang-su-kien
import type { Metadata } from "next";
import { Badge, Section } from "@/components/shared";
import { getAllEvents } from "@/content/events";
import { EventCatalog } from "./_components/EventCatalog";

export const metadata: Metadata = {
  title: "Sự kiện",
  description: "Các sự kiện, workshop và hoạt động của Câu lạc bộ NDEC.",
};

export default function SuKienPage() {
  const events = getAllEvents();

  return (
    <div className="min-h-screen bg-primary-light">
      <Section className="border-b border-primary-border/60 bg-primary-light pt-12 pb-10">
        <div className="max-w-3xl">
          <Badge className="!px-3.5 !py-1 !text-xs sm:!text-sm">
            Sự kiện CLB NDEC
          </Badge>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Sự kiện &amp; Hoạt động
          </h1>
          <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
            Khám phá các buổi workshop chuyên môn, talkshow cùng chuyên gia và
            những hoạt động kết nối thành viên của Câu lạc bộ NDEC.
          </p>
        </div>
      </Section>

      <Section className="pt-8">
        <EventCatalog events={events} />
      </Section>
    </div>
  );
}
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
 main
