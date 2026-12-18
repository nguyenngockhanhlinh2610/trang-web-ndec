import { Badge, Button, Card, Section } from "@/components/shared";
import { ScrollReveal } from "./ScrollReveal";

export function MemberCtaBanner() {
  return (
    <Section className="border-t border-primary-border/60 bg-gradient-to-b from-surface-muted to-primary-light/40 py-12 md:py-16">
      <ScrollReveal delay={80}>
        <Card className="border-primary-border bg-gradient-to-br from-ink via-primary-hover to-primary p-8 text-white shadow-md md:p-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <Badge className="bg-surface/15 text-white border-white/25">
              Tuyển thành viên CLB NDEC
            </Badge>
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Sẵn sàng đồng hành cùng Câu lạc bộ Kinh tế Số?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-primary-light sm:text-base">
              Đăng ký gia nhập một trong ba ban chuyên môn: Chuyên môn, Truyền thông
              hoặc Sự kiện để rèn luyện kỹ năng thực chiến và mở rộng mạng lưới kết nối.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Button
              href="/ung-tuyen"
              size="lg"
              variant="secondary"
              className="shadow-sm"
            >
              Ứng tuyển ngay
            </Button>
            <Button
              href="/su-kien"
              size="lg"
              variant="outline"
              className="border-white/40 bg-transparent text-white hover:border-white hover:bg-surface/10 hover:text-white"
            >
              Khám phá sự kiện
            </Button>
          </div>
        </div>
        </Card>
      </ScrollReveal>
    </Section>
  );
}
