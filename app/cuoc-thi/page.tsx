import type { Metadata } from "next";
import { Award, CalendarClock, Trophy, Users } from "lucide-react";
import { Badge, Card, Section } from "@/components/shared";
import { getAllContests } from "@/content/contests";
import { ContestCatalog } from "./_components/ContestCatalog";

export const metadata: Metadata = {
  title: "Cuộc thi",
  description:
    "Khám phá các cuộc thi học thuật, hackathon và giải quyết tình huống kinh tế số do Câu lạc bộ NDEC tổ chức.",
};

export default function CuocThiPage() {
  const contests = getAllContests();
  const activeCount = contests.filter((c) => c.status !== "ended").length;

  const stats = [
    {
      icon: Trophy,
      label: "Tổng giải thưởng mùa giải",
      value: "110+ Triệu VNĐ",
    },
    {
      icon: CalendarClock,
      label: "Cuộc thi đang & sắp mở",
      value: `${activeCount} cuộc thi`,
    },
    {
      icon: Users,
      label: "Sinh viên tham gia mỗi năm",
      value: "500+ thí sinh",
    },
    {
      icon: Award,
      label: "Doanh nghiệp & Mentor đồng hành",
      value: "20+ đối tác",
    },
  ];

  return (
    <div className="min-h-screen bg-primary-light">
      <Section className="border-b border-primary-border/70 bg-gradient-to-b from-primary-light via-primary-light to-surface pt-12 pb-12">
        <div className="max-w-3xl">
          <Badge variant="primary" className="!px-3.5 !py-1 !text-xs sm:!text-sm">
            Đấu trường học thuật CLB NDEC
          </Badge>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            Cuộc thi Kinh tế Số
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Nơi sinh viên thử sức với các bài toán thực tiễn từ doanh nghiệp,
            bứt phá tư duy dữ liệu và kiến tạo những giải pháp công nghệ đột phá
            cùng Câu lạc bộ NDEC.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon;
            return (
              <Card
                key={item.label}
                className="flex items-center gap-3.5 border-primary-border/80 !p-4"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary border border-primary-border">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-lg font-bold text-ink">{item.value}</p>
                  <p className="text-xs text-muted">{item.label}</p>
                </div>
              </Card>
            );
          })}
        </div>
      </Section>

      <Section
        title="Danh sách cuộc thi"
        subtitle="Chọn một cuộc thi để xem chi tiết giới thiệu, các mốc thời gian, cơ cấu giải thưởng, thể lệ và đăng ký đội thi."
        className="pt-10"
      >
        <ContestCatalog contests={contests} />
      </Section>
    </div>
  );
}
