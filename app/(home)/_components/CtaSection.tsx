import { ArrowRight } from "lucide-react";
import { Button, Section } from "@/components/shared";

export function CtaSection() {
  return (
    <Section className="pb-16">
      <div className="rounded-3xl bg-primary px-6 py-10 text-white shadow-md sm:px-12 sm:py-14">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-primary-border uppercase">
              Đồng hành cùng NDEC
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              Sẵn sàng trở thành mảnh ghép tiếp theo của CLB Kinh tế số?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-primary-light/90 sm:text-base">
              Đăng ký ứng tuyển ngay hôm nay để trải nghiệm môi trường sinh hoạt
              năng động, mở rộng kết nối và bứt phá kỹ năng cùng NDEC.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button
              href="/ung-tuyen"
              size="lg"
              className="!bg-white !text-primary hover:!bg-primary-light"
            >
              <span>Ứng tuyển ngay</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              href="/cuoc-thi"
              size="lg"
              variant="ghost"
              className="!border !border-white/30 !text-white hover:!bg-white/10"
            >
              Xem các cuộc thi
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
