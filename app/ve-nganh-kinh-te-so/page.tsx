import type { Metadata } from "next";
import Image from "next/image";
import {
  BookOpen,
  Briefcase,
  Building2,
  Download,
  ExternalLink,
  GraduationCap,
  Mail,
  Target,
  Users,
} from "lucide-react";
import { Badge, Button, Card, Section } from "@/components/shared";
import {
  careerOpportunities,
  featuredDocuments,
  generalInfo,
  leaders,
  learningEnvironmentPoints,
  learningOutcomeGroups,
  sliderDocuments,
  specificObjectives,
  studyLocation,
} from "./_components/nganhKinhTeSoData";

export const metadata: Metadata = {
  title: "Về ngành Kinh tế số",
  description:
    "Thông tin chính thức về ngành Kinh tế số (Mã ngành 7310109), mục tiêu đào tạo, chuẩn đầu ra, chương trình đào tạo, cơ hội nghề nghiệp và tài liệu hữu ích tại Khoa Quản trị Kinh doanh — ĐH Nguyễn Tất Thành.",
};

const quickNav = [
  { id: "thong-tin-chung", label: "Thông tin chung" },
  { id: "muc-tieu", label: "Mục tiêu đào tạo" },
  { id: "chuan-dau-ra", label: "Chuẩn đầu ra" },
  { id: "gioi-thieu-chung", label: "Giới thiệu chung" },
  { id: "chuong-trinh-dao-tao", label: "Chương trình đào tạo" },
  { id: "co-hoi-nghe-nghiep", label: "Cơ hội nghề nghiệp" },
  { id: "tai-lieu", label: "Tài liệu hữu ích" },
  { id: "moi-truong-hoc-tap", label: "Môi trường học tập" },
];

export default function VeNganhKinhTeSoPage() {
  return (
    <Section
      title="Kinh tế số"
      subtitle="Khoa Quản trị Kinh doanh — Trường Đại học Nguyễn Tất Thành (NTTU)."
    >
      {/* Badges & Source Link */}
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <Badge variant="primary">
          <GraduationCap className="mr-1.5 inline h-3.5 w-3.5" />
          Mã ngành: 7310109
        </Badge>
        <Badge variant="neutral">Khoa Quản trị Kinh doanh — ĐH Nguyễn Tất Thành</Badge>
        <a
          href="https://fba.ntt.edu.vn/kinh-te-so/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted transition-colors hover:border-primary-border hover:text-primary"
        >
          Nguồn: fba.ntt.edu.vn/kinh-te-so
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>

      {/* Top Banner */}
      <div className="mb-8 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs">
        <Image
          src="/images/ve-nganh-kinh-te-so/banner-tuyen-sinh.jpg"
          alt="Tuyển sinh ngành Kinh tế số Trường Đại học Nguyễn Tất Thành"
          width={1400}
          height={600}
          className="h-auto w-full object-cover"
          priority
        />
      </div>

      {/* Quick Navigation */}
      <Card className="mb-10 bg-surface-muted/60 p-4 sm:p-5">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">
          Mục lục nhanh
        </p>
        <div className="flex flex-wrap gap-2">
          {quickNav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="rounded-lg border border-border bg-surface px-3 py-1.5 text-sm font-medium text-ink transition-colors hover:border-primary-border hover:bg-primary-light hover:text-primary"
            >
              {item.label}
            </a>
          ))}
        </div>
      </Card>

      <div className="space-y-12">
        {/* 1. Giới thiệu ngắn, Video & THÔNG TIN CHUNG */}
        <section id="thong-tin-chung" className="scroll-mt-24 space-y-6">
          <Card className="space-y-6">
            <div className="grid gap-6 md:grid-cols-[180px_1fr] md:items-center">
              <div className="overflow-hidden rounded-xl border border-border bg-surface-muted p-2">
                <Image
                  src="/images/ve-nganh-kinh-te-so/logo-nganh-kts.jpg"
                  alt="Logo ngành Kinh tế số"
                  width={300}
                  height={300}
                  className="mx-auto h-40 w-40 rounded-lg object-contain"
                />
              </div>
              <div className="space-y-3">
                <h2 className="text-xl font-bold text-ink sm:text-2xl">
                  Kinh tế số
                </h2>
                <p className="text-sm leading-relaxed text-muted sm:text-base">
                  Ngành Kinh tế số (Chuyên ngành Kinh doanh số) giúp người học làm chủ công nghệ AI, blockchain, big data để phân tích dữ liệu và đưa ra quyết định thông minh. Kết hợp kiến thức kinh tế-công nghệ hiện đại, bạn sẽ phát triển tư duy kinh doanh sáng tạo, làm chủ xu hướng chuyển đổi số và tự tin chinh phục thị trường toàn cầu!
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-border bg-surface-muted">
              <div className="aspect-video w-full">
                <iframe
                  src="https://player.vimeo.com/video/1184496040?dnt=1&app_id=122963"
                  title="Ngành Kinh tế số tại NTTU: Học gì, cơ hội việc làm ra sao?"
                  className="h-full w-full"
                  allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
                  allowFullScreen
                />
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-bold text-primary">THÔNG TIN CHUNG</h3>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {generalInfo.map((info) => (
                  <div
                    key={info.label}
                    className="rounded-xl border border-border bg-surface-muted/60 p-4"
                  >
                    <p className="text-xs font-medium text-muted">{info.label}</p>
                    <p className="mt-1 text-base font-bold text-ink">{info.value}</p>
                  </div>
                ))}
                <div className="rounded-xl border border-border bg-surface-muted/60 p-4 sm:col-span-2 lg:col-span-4">
                  <p className="text-xs font-medium text-muted">
                    {studyLocation.label}
                  </p>
                  <p className="mt-1 flex flex-wrap gap-x-1.5 text-base font-bold text-ink">
                    {studyLocation.segments.map((segment) => (
                      <span key={segment} className="whitespace-nowrap">
                        {segment}
                      </span>
                    ))}
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </section>

        {/* 2. Mục tiêu của Chương Trình đào tạo */}
        <section id="muc-tieu" className="scroll-mt-24 space-y-6">
          <div className="flex items-center gap-2 border-b border-border pb-3">
            <Target className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-bold text-primary sm:text-2xl">
              Mục tiêu của Chương Trình đào tạo
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="space-y-3">
              <h3 className="text-lg font-bold text-ink">Mục tiêu chung</h3>
              <p className="text-sm leading-relaxed text-muted sm:text-base">
                Cử nhân Kinh tế số được trang bị kiến thức chung về kinh tế, kiến thức chuyên sâu về công nghệ và kinh doanh số, bao gồm các hoạt động như xây dựng chiến lược kinh doanh trên nền tảng số trong bối cảnh hội nhập kinh tế toàn cầu, phân tích và quản lý dữ liệu doanh nghiệp, phát triển và quản lý các sản phẩm/dịch vụ số. Đây là nền tảng giúp sinh viên giải quyết các vấn đề liên quan đến chuyển đổi số trong các tổ chức, từ quản lý chuỗi cung ứng số đến tối ưu hóa trải nghiệm khách hàng trực tuyến. Sinh viên tốt nghiệp có năng lực khởi nghiệp đổi mới, sáng tạo và tinh thần học tập suốt đời.
              </p>
            </Card>

            <Card className="space-y-3">
              <h3 className="text-lg font-bold text-ink">Mục tiêu cụ thể</h3>
              <ul className="space-y-2.5 text-sm leading-relaxed text-muted sm:text-base">
                {specificObjectives.map((obj) => (
                  <li key={obj}>{obj}</li>
                ))}
              </ul>
              <div className="pt-2">
                <a
                  href="https://fba.ntt.edu.vn/kinh-te-so/kham-pha-tuong-lai-voi-nganh-kinh-te-so-tai-dai-hoc-nguyen-tat-thanh/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                >
                  Xem thêm về mục tiêu đào tạo cho sinh viên Kinh tế số
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </Card>
          </div>
        </section>

        {/* 3. CHUẨN ĐẦU RA CỦA CHƯƠNG TRÌNH ĐÀO TẠO */}
        <section id="chuan-dau-ra" className="scroll-mt-24 space-y-6">
          <div className="flex items-center gap-2 border-b border-border pb-3">
            <BookOpen className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-bold text-primary sm:text-2xl">
              CHUẨN ĐẦU RA CỦA CHƯƠNG TRÌNH ĐÀO TẠO
            </h2>
          </div>

          <div className="space-y-6">
            {learningOutcomeGroups.map((group) => (
              <Card key={group.groupTitle} className="space-y-4">
                <h3 className="text-lg font-bold text-ink">{group.groupTitle}</h3>
                <div className="space-y-4">
                  {group.items.map((plo) => (
                    <div
                      key={plo.code}
                      className="rounded-xl border border-border bg-surface-muted/50 p-4 space-y-2"
                    >
                      <p className="text-sm font-semibold text-ink sm:text-base">
                        <span className="text-primary">{plo.code}</span> - {plo.description}
                      </p>
                      <ul className="space-y-1.5 pl-2 text-sm leading-relaxed text-muted">
                        {plo.subItems.map((sub) => (
                          <li key={sub}>{sub}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* 4. Giới thiệu chung, Trang thông tin & Lãnh đạo bộ môn */}
        <section id="gioi-thieu-chung" className="scroll-mt-24 space-y-6">
          <div className="border-b border-border pb-3">
            <h2 className="text-xl font-bold text-primary sm:text-2xl">
              Giới thiệu chung
            </h2>
          </div>

          <Card className="space-y-5">
            <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-start">
              <div className="space-y-3 text-sm leading-relaxed text-muted sm:text-base">
                <p>
                  Ngành Kinh tế số được thiết kế để đáp ứng nhu cầu cấp thiết của nền kinh tế số trong bối cảnh chuyển đổi số mạnh mẽ hiện nay.
                </p>
                <p>
                  Sinh viên không chỉ được trang bị kiến thức nền tảng vững chắc về kinh tế số mà còn có cơ hội trải nghiệm thực tế thông qua các dự án hợp tác với doanh nghiệp hàng đầu.
                </p>
                <p>
                  Điều này giúp sinh viên rèn luyện kỹ năng công nghệ tiên tiến, khả năng phân tích dữ liệu, tư duy sáng tạo và tinh thần khởi nghiệp.
                </p>
                <p>
                  Điểm độc đáo của ngành Kinh tế số của trường Đại học Nguyễn Tất Thành là đào tạo cho sinh viên khả năng ứng dụng các công nghệ tiên tiến như trí tuệ nhân tạo, blockchain và big data để phân tích dữ liệu và đưa ra các quyết định kinh tế thông minh.
                </p>
                <p>
                  Do đó, người học tốt nghiệp cử nhân ngành Kinh tế số có nền tảng vững về kinh tế, có kỹ năng thành thạo về công nghệ, có khả năng ứng biến linh hoạt với sự biến động của nền kinh tế của thời đại 4.0, có khả năng phân tích dữ liệu, đưa ra quyết định chiến lược dựa trên số liệu và góp phần dự báo xu hướng kinh tế một cách chính xác.
                </p>
                <p>
                  Sau khi tốt nghiệp, sinh viên có thể tự tin đảm nhiệm vai trò chuyên gia chuyển đổi số, nhà tiếp thị số hoặc nhà sáng lập startup trong lĩnh vực kinh tế số.
                </p>
                <p>
                  Các vị trí này thường có mức thu nhập cao và tiềm năng phát triển sự nghiệp lớn, bắt kịp sự phát triển của công nghệ thông tin trong môi trường kinh doanh xuyên biên giới, góp phần thúc đẩy sự phát triển của nền kinh tế số Việt Nam và hội nhập toàn cầu.
                </p>
                <div className="pt-1">
                  <a
                    href="https://fba.ntt.edu.vn/kinh-te-so/tam-quan-trong-cua-kinh-te-so-nhu-cau-dao-tao-nhan-luc-dap-ung-su-tang-truong-cua-nen-kinh-te-so/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                  >
                    Xem thêm về tầm quan trọng của Ngành Kinh tế số
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="overflow-hidden rounded-xl border border-border bg-surface-muted">
                <Image
                  src="/images/ve-nganh-kinh-te-so/gioi-thieu-chung.jpg"
                  alt="Hoạt động sinh viên ngành Kinh tế số"
                  width={800}
                  height={600}
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </Card>

          {/* Trang thông tin & Lãnh đạo bộ môn */}
          <Card className="space-y-4">
            <h3 className="text-lg font-bold text-ink">
              Trang thông tin ngành kinh tế số
            </h3>
            <div className="grid gap-3 text-sm sm:grid-cols-3">
              <a
                href="https://www.facebook.com/NganhKinhTeSoNTTU"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-border bg-surface-muted/60 px-4 py-3 font-medium text-ink transition-colors hover:border-primary-border hover:text-primary"
              >
                <span>Follow on Facebook</span>
                <ExternalLink className="h-4 w-4 shrink-0 text-primary" />
              </a>
              <a
                href="https://www.tiktok.com/@nganhkinhteso_nttu"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-border bg-surface-muted/60 px-4 py-3 font-medium text-ink transition-colors hover:border-primary-border hover:text-primary"
              >
                <span>Follow on TikTok</span>
                <ExternalLink className="h-4 w-4 shrink-0 text-primary" />
              </a>
              <a
                href="mailto:tran.tung@nttu.edu.vn"
                className="flex min-w-0 items-center justify-between gap-2 rounded-xl border border-border bg-surface-muted/60 px-4 py-3 font-medium text-ink transition-colors hover:border-primary-border hover:text-primary"
              >
                <span className="truncate">Send us an email: tran.tung@nttu.edu.vn</span>
                <Mail className="h-4 w-4 shrink-0 text-primary" />
              </a>
            </div>
          </Card>

          <Card className="space-y-4">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-bold text-ink">
                Lãnh đạo bộ môn kinh tế số
              </h3>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {leaders.map((leader) => (
                <div
                  key={leader.name}
                  className="flex flex-col items-start gap-4 rounded-xl border border-border bg-surface-muted/40 p-4 sm:flex-row sm:items-center"
                >
                  <Image
                    src={leader.image}
                    alt={leader.alt}
                    width={96}
                    height={96}
                    className="h-20 w-20 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0 space-y-1">
                    <p className="text-sm font-bold text-ink sm:text-base">
                      {leader.name}
                    </p>
                    <p className="text-xs font-medium text-muted">{leader.role}</p>
                    <a
                      href={`mailto:${leader.email}`}
                      className="inline-block text-xs font-medium text-primary hover:underline"
                    >
                      Email: {leader.email}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </section>

        {/* 5. Chương trình đào tạo */}
        <section id="chuong-trinh-dao-tao" className="scroll-mt-24 space-y-6">
          <div className="border-b border-border pb-3">
            <h2 className="text-xl font-bold text-primary sm:text-2xl">
              Chương trình đào tạo
            </h2>
          </div>

          <Card className="space-y-6">
            <div className="space-y-3 text-sm leading-relaxed text-muted sm:text-base">
              <p>
                Ngành Kinh tế số tại Trường Đại học Nguyễn Tất Thành (NTTU) là lựa chọn lý tưởng cho những bạn trẻ đam mê công nghệ và kinh doanh, mong muốn trở thành nhân tố tiên phong trong kỷ nguyên số.
              </p>
              <p>
                Chương trình đào tạo được thiết kế hiện đại, tích hợp kiến thức kinh tế với công nghệ số, giúp sinh viên nắm vững các môn học như Chuyển đổi số, Kinh doanh thông minh, Trí tuệ nhân tạo trong kinh doanh, Thương mại điện tử và Digital Marketing.
              </p>
              <p>
                Sinh viên sẽ được thực hành với các công nghệ web tiên tiến, phát triển kỹ năng triển khai giải pháp số hóa doanh nghiệp và xây dựng mô hình kinh doanh trực tuyến hiệu quả.
              </p>
              <p>
                NTTU còn tạo điều kiện cho sinh viên tham gia các dự án thực tế, từ đó phát triển ý tưởng khởi nghiệp ngay trong quá trình học tập.Với sự hỗ trợ từ Đề án 844, nhà trường xây dựng hệ sinh thái khởi nghiệp đổi mới sáng tạo, đào tạo đội ngũ huấn luyện viên chuyên nghiệp và hỗ trợ sinh viên phát triển dự án khởi nghiệp khả thi.
              </p>
              <p>
                Tốt nghiệp ngành Kinh tế số tại NTTU, sinh viên có cơ hội làm việc tại các tập đoàn công nghệ, công ty thương mại điện tử hoặc tự khởi nghiệp với dự án kinh doanh số của riêng mình.
              </p>
              <p>
                Chương trình đào tạo không chỉ trang bị kiến thức chuyên môn mà còn phát triển tư duy sáng tạo, kỹ năng mềm và khả năng thích ứng với môi trường kinh doanh số hóa toàn cầu.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href="https://fba.ntt.edu.vn/tes/kinh-te-so-chuong-trinh-dao-tao-tien-phong-cho-ky-nguyen-chuyen-doi-so-tai-truong-dai-hoc-nguyen-tat-thanh/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
              >
                Xem thêm CTĐT Kinh tế số
                <ExternalLink className="h-4 w-4" />
              </a>
              <a
                href="https://fba.ntt.edu.vn/tuyen-sinh/hanh-trinh-hoc-tap-day-thu-vi-hop-xu-huong-tai-nganh-kinh-te-so-truong-dai-hoc-nguyen-tat-thanh/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
              >
                Khối kiến thức ngành kinh tế số
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            <div className="overflow-hidden rounded-xl border border-border bg-surface-muted p-3">
              <Image
                src="/images/ve-nganh-kinh-te-so/so-do-ctdt.png"
                alt="Sơ đồ chương trình đào tạo ngành Kinh tế số"
                width={1200}
                height={800}
                className="mx-auto h-auto w-full max-w-4xl rounded-lg object-contain"
              />
            </div>
          </Card>
        </section>

        {/* 6. Cơ hội nghề nghiệp */}
        <section id="co-hoi-nghe-nghiep" className="scroll-mt-24 space-y-6">
          <div className="flex items-center gap-2 border-b border-border pb-3">
            <Briefcase className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-bold text-primary sm:text-2xl">
              Cơ hội nghề nghiệp
            </h2>
          </div>

          <Card className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-start">
              <div className="space-y-4">
                {careerOpportunities.map((job) => (
                  <div
                    key={job.title}
                    className="rounded-xl border border-border bg-surface-muted/50 p-4"
                  >
                    <p className="font-semibold text-ink">{job.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {job.description}
                    </p>
                  </div>
                ))}
                <div className="pt-1">
                  <a
                    href="https://fba.ntt.edu.vn/tuyen-sinh/co-hoi-viec-lam-cua-sinh-vien-hoc-nganh-kinh-te-so-tai-truong-dai-hoc-nguyen-tat-thanh/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                  >
                    Xem thêm cơ hội nghề nghiệp Ngành Kinh tế số
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="overflow-hidden rounded-xl border border-border bg-surface-muted">
                <Image
                  src="/images/ve-nganh-kinh-te-so/co-hoi-nghe-nghiep.webp"
                  alt="Cơ hội nghề nghiệp ngành Kinh tế số"
                  width={800}
                  height={600}
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </Card>
        </section>

        {/* 7. Tài liệu hữu ích cho phụ huynh, học sinh & Sinh viên */}
        <section id="tai-lieu" className="scroll-mt-24 space-y-6">
          <div className="flex items-center gap-2 border-b border-border pb-3">
            <Download className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-bold text-primary sm:text-2xl">
              Tài liệu hữu ích cho phụ huynh, học sinh &amp; Sinh viên
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {featuredDocuments.map((doc) => (
              <Card key={doc.href} className="flex flex-col justify-between gap-4 p-4">
                <div className="overflow-hidden rounded-xl border border-border bg-surface-muted">
                  <Image
                    src={doc.image}
                    alt={doc.alt}
                    width={600}
                    height={360}
                    className="h-auto w-full object-cover"
                  />
                </div>
                <a
                  href={doc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
                >
                  <Download className="h-4 w-4" />
                  {doc.buttonLabel}
                </a>
              </Card>
            ))}
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {sliderDocuments.map((doc) => (
              <Card key={doc.href} className="flex flex-col justify-between gap-3 p-4">
                <div className="overflow-hidden rounded-xl border border-border bg-surface-muted">
                  <Image
                    src={doc.image}
                    alt={doc.alt}
                    width={600}
                    height={360}
                    className="h-auto w-full object-cover"
                  />
                </div>
                <a
                  href={doc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-primary-border bg-primary-light px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
                >
                  <Download className="h-4 w-4" />
                  {doc.buttonLabel}
                </a>
              </Card>
            ))}
          </div>
        </section>

        {/* 8. Môi trường học tập hiện đại */}
        <section id="moi-truong-hoc-tap" className="scroll-mt-24 space-y-6">
          <div className="flex items-center gap-2 border-b border-border pb-3">
            <Building2 className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-bold text-primary sm:text-2xl">
              Môi trường học tập hiện đại
            </h2>
          </div>

          <Card className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-start">
              <div className="space-y-4 text-sm leading-relaxed text-muted sm:text-base">
                <p>
                  Trường xây dựng môi trường học lấy người học làm trung tâm, với chương trình tiên tiến, cơ sở vật chất hiện đại, giảng viên doanh nhân đồng hành giảng dạy, giúp sinh viên nâng cao kỹ năng nghề nghiệp và khả năng thực chiến.
                </p>
                <p className="font-semibold text-ink">
                  Cụ thể trường Đại học Nguyễn Tất Thành còn có:
                </p>
                <ul className="space-y-2">
                  {learningEnvironmentPoints.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <div className="pt-1">
                  <a
                    href="https://fba.ntt.edu.vn/tuyen-sinh/he-thong-co-so-vat-chat-nttu-co-so-an-phu-dong/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                  >
                    Hệ thống cơ sở vật chất NTTU – Cơ sở An Phú Đông
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="overflow-hidden rounded-xl border border-border bg-surface-muted">
                <Image
                  src="/images/ve-nganh-kinh-te-so/moi-truong-hoc-tap.webp"
                  alt="Môi trường học tập hiện đại tại Đại học Nguyễn Tất Thành"
                  width={800}
                  height={600}
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </Card>
        </section>
      </div>

      {/* Footer Actions */}
      <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-border pt-6">
        <Button href="/cuoc-thi">Khám phá cuộc thi</Button>
        <Button href="/ung-tuyen" variant="outline">
          Tham gia CLB NDEC
        </Button>
      </div>
    </Section>
  );
}
