import type { Metadata } from "next";
import {
  BarChart3,
  Briefcase,
  Cpu,
  GraduationCap,
  Lightbulb,
} from "lucide-react";
import { Badge, Button, Card, Section } from "@/components/shared";

export const metadata: Metadata = {
  title: "Về ngành Kinh tế số",
  description:
    "Tổng quan về ngành Kinh tế số, các trụ cột kiến thức và cơ hội nghề nghiệp trong kỷ nguyên chuyển đổi số.",
};

const pillars = [
  {
    icon: BarChart3,
    title: "Phân tích dữ liệu & Kinh doanh số",
    description:
      "Ứng dụng dữ liệu lớn, thống kê và công cụ phân tích để hỗ trợ ra quyết định chiến lược, tối ưu vận hành và trải nghiệm khách hàng.",
  },
  {
    icon: Cpu,
    title: "Công nghệ & Chuyển đổi số",
    description:
      "Tìm hiểu nền tảng thương mại điện tử, công nghệ tài chính (FinTech), tự động hóa quy trình và các mô hình kinh doanh trên nền tảng số.",
  },
  {
    icon: Lightbulb,
    title: "Đổi mới sáng tạo & Khởi nghiệp",
    description:
      "Phát triển tư duy thiết kế sản phẩm số, xây dựng dự án thực tế và kết nối cùng chuyên gia, doanh nghiệp trong hệ sinh thái số.",
  },
  {
    icon: Briefcase,
    title: "Cơ hội nghề nghiệp rộng mở",
    description:
      "Định hướng các vị trí như Chuyên viên Phân tích Kinh doanh (BA), Phân tích Dữ liệu, Quản trị Dự án Số, Digital Marketing và Vận hành TMĐT.",
  },
];

export default function VeNganhKinhTeSoPage() {
  return (
    <Section
      title="Về ngành Kinh tế số"
      subtitle="Tìm hiểu lĩnh vực kết hợp giữa kinh tế, quản trị kinh doanh, công nghệ và dữ liệu — nền tảng cho nguồn nhân lực thời đại số."
    >
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <Badge variant="primary">
          <GraduationCap className="mr-1.5 inline h-3.5 w-3.5" />
          Định hướng học thuật & nghề nghiệp
        </Badge>
        <Badge>Khoa Quản trị Kinh doanh — ĐH Nguyễn Tất Thành</Badge>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {pillars.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.title} className="flex flex-col gap-3 p-6">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary-light text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <h2 className="text-base font-semibold text-ink">
                  {item.title}
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-muted">
                {item.description}
              </p>
            </Card>
          );
        })}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Button href="/cuoc-thi">Khám phá cuộc thi</Button>
        <Button href="/ung-tuyen" variant="outline">
          Tham gia CLB NDEC
        </Button>
      </div>
    </Section>
  );
}
