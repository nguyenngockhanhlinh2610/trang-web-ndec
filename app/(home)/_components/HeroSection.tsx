import { ArrowRight, Compass, Sparkles, Users } from "lucide-react";
import { Badge, Button, Card } from "@/components/shared";

const clubPillars = [
  {
    icon: Sparkles,
    title: "Tư duy Kinh tế số",
    description: "Cập nhật xu hướng chuyển đổi số, Fintech và thương mại điện tử.",
  },
  {
    icon: Compass,
    title: "Thực hành qua Dự án",
    description: "Rèn kỹ năng qua workshop thực tế và các cuộc thi học thuật.",
  },
  {
    icon: Users,
    title: "Kết nối Cộng đồng",
    description: "Đồng hành cùng sinh viên, cố vấn và chuyên gia doanh nghiệp.",
  },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-primary-border/70 bg-gradient-to-b from-primary-light via-primary-light/50 to-surface-muted py-14 sm:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          <Badge>CLB Kinh tế số — Khoa QTKD, ĐH Nguyễn Tất Thành</Badge>
          <h1 className="mt-5 text-3xl font-bold tracking-tight text-ink sm:text-5xl sm:leading-tight">
            Chào mừng đến với{" "}
            <span className="text-primary">CLB NDEC</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Câu lạc bộ Kinh tế số (NDEC) là nơi kết nối sinh viên đam mê công
            nghệ, dữ liệu và đổi mới sáng tạo — cùng học hỏi qua workshop,
            chinh phục cuộc thi học thuật và phát triển bản thân toàn diện.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Button href="/ung-tuyen" size="lg">
              <span>Ứng tuyển ngay</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/su-kien" variant="outline" size="lg">
              Khám phá sự kiện
            </Button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <Card className="border-primary-border bg-surface/95 shadow-sm">
            <p className="text-xs font-semibold tracking-wider text-primary uppercase">
              Giá trị cốt lõi tại NDEC
            </p>
            <div className="mt-4 space-y-4">
              {clubPillars.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 rounded-xl bg-surface-muted p-3.5"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h2 className="text-sm font-semibold text-ink">
                        {item.title}
                      </h2>
                      <p className="mt-1 text-xs leading-relaxed text-muted">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
