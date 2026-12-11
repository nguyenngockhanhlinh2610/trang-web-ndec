import type { Metadata } from "next";
import {
  ArrowRight,
  Award,
  Compass,
  Lightbulb,
  MapPin,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { Badge, Button, Card, Section } from "@/components/shared";

export const metadata: Metadata = {
  title: "Giới thiệu",
  description:
    "Tìm hiểu về Câu lạc bộ Kinh tế số (NDEC) — Khoa Quản trị Kinh doanh, Trường Đại học Nguyễn Tất Thành.",
};

const coreValues = [
  {
    icon: Lightbulb,
    title: "Tư duy Kinh tế số",
    description:
      "Tiếp cận kiến thức mới về chuyển đổi số, thương mại điện tử, Fintech và phân tích dữ liệu kinh doanh.",
  },
  {
    icon: Target,
    title: "Thực học – Thực chiến",
    description:
      "Học đi đôi với hành thông qua các workshop chuyên môn, dự án thực tế và sân chơi học thuật.",
  },
  {
    icon: Users,
    title: "Kết nối & Phát triển",
    description:
      "Môi trường cởi mở giúp sinh viên rèn luyện kỹ năng làm việc nhóm, lãnh đạo và mở rộng mạng lưới.",
  },
];

const departments = [
  {
    name: "Ban Chuyên môn",
    description:
      "Nghiên cứu học thuật, xây dựng nội dung workshop, chia sẻ kiến thức về kinh tế số, AI và dữ liệu.",
  },
  {
    name: "Ban Truyền thông",
    description:
      "Lên ý tưởng nội dung, thiết kế ấn phẩm, quản lý Fanpage và lan tỏa hình ảnh của CLB đến sinh viên.",
  },
  {
    name: "Ban Sự kiện",
    description:
      "Lên kế hoạch, điều phối và tổ chức các buổi talkshow, workshop, cuộc thi và hoạt động nội bộ.",
  },
  {
    name: "Ban Đối ngoại",
    description:
      "Kết nối diễn giả, doanh nghiệp, nhà tài trợ và các CLB bạn trong và ngoài trường.",
  },
];

export default function GioiThieuPage() {
  return (
    <div className="min-h-screen bg-surface-muted">
      {/* Phần mở đầu */}
      <Section className="border-b border-primary-border/70 bg-gradient-to-b from-primary-light via-primary-light/50 to-surface-muted pt-14 pb-12">
        <div className="max-w-3xl">
          <Badge>Về chúng tôi</Badge>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            Câu lạc bộ Kinh tế số (NDEC)
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Trực thuộc Khoa Quản trị Kinh doanh, Trường Đại học Nguyễn Tất
            Thành — NDEC là cộng đồng dành cho sinh viên yêu thích kinh tế số,
            công nghệ, dữ liệu và đổi mới sáng tạo cùng học tập, trải nghiệm và
            phát triển.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/ung-tuyen" size="lg">
              <span>Ứng tuyển thành viên</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/su-kien" variant="outline" size="lg">
              Xem hoạt động &amp; Sự kiện
            </Button>
          </div>
        </div>
      </Section>

      {/* Sứ mệnh & Giá trị cốt lõi */}
      <Section
        title="Sứ mệnh & Giá trị cốt lõi"
        subtitle="Những định hướng giúp thành viên NDEC tự tin thích ứng và bứt phá trong kỷ nguyên số."
      >
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="border-primary-border bg-primary-light/40">
            <div className="flex items-center gap-2.5 text-primary">
              <Compass className="h-5 w-5" />
              <h2 className="text-lg font-bold text-ink">Tầm nhìn</h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Trở thành câu lạc bộ học thuật uy tín và năng động hàng đầu tại
              Trường Đại học Nguyễn Tất Thành trong lĩnh vực Kinh tế số, nơi ươm
              mầm những sinh viên bản lĩnh, sáng tạo và sẵn sàng hội nhập.
            </p>
          </Card>
          <Card className="border-primary-border bg-primary-light/40">
            <div className="flex items-center gap-2.5 text-primary">
              <Sparkles className="h-5 w-5" />
              <h2 className="text-lg font-bold text-ink">Sứ mệnh</h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Tạo cầu nối giữa kiến thức giảng đường và thực tiễn doanh nghiệp
              thông qua chuỗi workshop, cuộc thi học thuật, dự án nhóm và các
              hoạt động gắn kết sinh viên.
            </p>
          </Card>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {coreValues.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} hoverable>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-light text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </Card>
            );
          })}
        </div>
      </Section>

      {/* Cơ cấu 4 Ban chuyên môn */}
      <Section
        title="Cơ cấu 4 Ban chuyên môn"
        subtitle="Mỗi ban là một mảnh ghép quan trọng tạo nên sức mạnh tập thể của CLB NDEC."
        className="bg-surface"
      >
        <div className="grid gap-6 sm:grid-cols-2">
          {departments.map((dept) => (
            <Card key={dept.name} hoverable>
              <div className="flex items-center gap-2.5">
                <Award className="h-5 w-5 text-primary" />
                <h3 className="text-lg font-semibold text-ink">{dept.name}</h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {dept.description}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Thông tin chung & Kêu gọi tham gia */}
      <Section>
        <Card className="border-primary-border bg-primary-light/60 p-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold text-ink">
                Địa điểm sinh hoạt &amp; Kết nối
              </h2>
              <p className="mt-2 flex items-start gap-2 text-sm text-muted">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>
                  CLB Kinh tế số, Khoa QTKD, Trường Đại học Nguyễn Tất Thành —
                  Tầng 1, 331 Đỗ Mười, Phường An Phú Đông, TP. Hồ Chí Minh.
                </span>
              </p>
            </div>
            <div className="shrink-0">
              <Button href="/ung-tuyen" size="lg">
                <span>Gia nhập NDEC ngay</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      </Section>
    </div>
  );
}
