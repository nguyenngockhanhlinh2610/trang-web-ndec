import { Badge, Button, Card, Section } from "@/components/shared";

export default function HomePage() {
  return (
    <>
      <Section className="bg-gradient-to-b from-primary-light/70 to-surface-muted pt-14 pb-12">
        <div className="max-w-3xl">
          <Badge>Chào mừng đến với CLB NDEC</Badge>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            Trang chủ Câu lạc bộ NDEC
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Đây là khung khởi tạo cho Trang chủ (phụ trách bởi Thành viên 1 trong thư mục{" "}
            <code className="rounded bg-primary-light px-1.5 py-0.5 text-sm text-primary">
              app/(home)/
            </code>
            ).
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/ung-tuyen">Ứng tuyển thành viên</Button>
            <Button href="/su-kien" variant="outline">
              Xem sự kiện sắp tới
            </Button>
          </div>
        </div>
      </Section>

      <Section
        title="Các chuyên mục chính"
        subtitle="Khung điều hướng sẵn sàng để các thành viên phát triển nội dung chi tiết."
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <Card hoverable>
            <Badge>Tin tức</Badge>
            <h3 className="mt-3 text-lg font-semibold text-ink">Tin tức CLB</h3>
            <p className="mt-2 text-sm text-muted">
              Cập nhật hoạt động, bài viết chia sẻ kiến thức và thông báo mới.
            </p>
          </Card>
          <Card hoverable>
            <Badge>Sự kiện</Badge>
            <h3 className="mt-3 text-lg font-semibold text-ink">Sự kiện</h3>
            <p className="mt-2 text-sm text-muted">
              Workshop, talkshow và các buổi sinh hoạt định kỳ của CLB.
            </p>
          </Card>
          <Card hoverable>
            <Badge variant="accent">Cuộc thi</Badge>
            <h3 className="mt-3 text-lg font-semibold text-ink">Cuộc thi</h3>
            <p className="mt-2 text-sm text-muted">
              Thông tin thể lệ, mốc thời gian và giải thưởng các sân chơi học thuật.
            </p>
          </Card>
          <Card hoverable>
            <Badge>Tuyển thành viên</Badge>
            <h3 className="mt-3 text-lg font-semibold text-ink">Ứng tuyển CLB</h3>
            <p className="mt-2 text-sm text-muted">
              Đăng ký gia nhập các ban chuyên môn và đồng hành cùng NDEC.
            </p>
          </Card>
        </div>
      </Section>
    </>
  );
}
