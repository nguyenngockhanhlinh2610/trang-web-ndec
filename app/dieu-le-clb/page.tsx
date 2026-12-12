import type { Metadata } from "next";
import { BookOpen, CheckCircle2, ShieldCheck, Users } from "lucide-react";
import { Badge, Button, Card, Section } from "@/components/shared";

export const metadata: Metadata = {
  title: "Điều lệ CLB",
  description:
    "Quy định, nguyên tắc hoạt động, quyền lợi và trách nhiệm của thành viên Câu lạc bộ Kinh tế số (NDEC).",
};

const principles = [
  {
    icon: Users,
    title: "Tư cách thành viên",
    items: [
      "Sinh viên đang theo học tại Trường Đại học Nguyễn Tất Thành, yêu thích kinh tế số, công nghệ, dữ liệu và đổi mới sáng tạo.",
      "Tham gia sinh hoạt định kỳ và các hoạt động chuyên môn, sự kiện, cuộc thi do CLB tổ chức hoặc phối hợp thực hiện.",
      "Tôn trọng nội quy nhà trường, Khoa Quản trị Kinh doanh và các quy định chung của NDEC.",
    ],
  },
  {
    icon: CheckCircle2,
    title: "Quyền lợi thành viên",
    items: [
      "Được đào tạo, chia sẻ kiến thức thực tế về kinh tế số, phân tích dữ liệu, công nghệ tài chính và kỹ năng nghề nghiệp.",
      "Có cơ hội kết nối doanh nghiệp, tham gia dự án thực chiến và mở rộng mạng lưới học thuật.",
      "Được ghi nhận thành tích, xét khen thưởng và giới thiệu tham gia các cuộc thi, chương trình học thuật.",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Trách nhiệm & Kỷ luật",
    items: [
      "Chấp hành sự phân công của Ban Chủ nhiệm và trưởng các ban chuyên môn (Chuyên môn, Truyền thông, Sự kiện).",
      "Giữ gìn hình ảnh, uy tín của Câu lạc bộ Kinh tế số (NDEC) trong mọi hoạt động nội bộ và đối ngoại.",
      "Chủ động đóng góp ý kiến xây dựng môi trường sinh hoạt năng động, chuyên nghiệp và đoàn kết.",
    ],
  },
];

export default function DieuLeClbPage() {
  return (
    <Section
      title="Điều lệ Câu lạc bộ Kinh tế số (NDEC)"
      subtitle="Những nguyên tắc chung định hướng tổ chức, quyền lợi và trách nhiệm của thành viên trong quá trình học tập, rèn luyện và hoạt động tại CLB."
    >
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <Badge variant="primary">
          <BookOpen className="mr-1.5 inline h-3.5 w-3.5" />
          Văn bản định hướng hoạt động
        </Badge>
        <Badge>Khoa Quản trị Kinh doanh — ĐH Nguyễn Tất Thành</Badge>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {principles.map((block) => {
          const Icon = block.icon;
          return (
            <Card key={block.title} className="flex flex-col gap-3 p-6">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary-light text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <h2 className="text-base font-semibold text-ink">
                  {block.title}
                </h2>
              </div>
              <ul className="space-y-2 text-sm leading-relaxed text-muted">
                {block.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          );
        })}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Button href="/ung-tuyen">Ứng tuyển thành viên</Button>
        <Button href="/" variant="outline">
          Về trang chủ
        </Button>
      </div>
    </Section>
  );
}
