import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BookOpen, Calendar, ExternalLink, FileText, Users } from "lucide-react";
import { Badge, Button, Card, Section } from "@/components/shared";

export const metadata: Metadata = {
  title: "Điều lệ CLB",
  description:
    "Điều lệ hoạt động Câu lạc bộ Kinh tế số (Digital Economics Club - NDEC), Khoa Quản trị Kinh doanh, Trường Đại học Nguyễn Tất Thành.",
};

const regularActivities = [
  {
    stt: "1",
    time: "Tháng 02 hằng năm",
    name: "Ra mắt CLB vào Tháng 02/2026\nKỷ niệm thành lập CLB vào tháng 2 hàng năm",
    content: [
      "– Gặp gỡ giao lưu giữa SV các khóa của ngành Kinh tế số",
      "– Tổng kết hoạt động bầu BCN định kỳ",
    ],
    partners: [
      "– Ban chủ nhiệm CLB;",
      "– Bộ môn Kinh tế số, Khoa QTKD",
      "– Đoàn/Hội sinh viên.",
    ],
    note: "",
  },
  {
    stt: "2",
    time: "Tháng 04 hằng năm",
    name: "Tổ chức cuộc thi Sinh viên kinh doanh doanh số.",
    content: [
      "– Phát động cuộc thi",
      "– Tập huấn kiến thức, kỹ năng các đội thi",
      "– Chọn các đội thi xuất sắc để tham gia cuộc thi DBC (VECOM) và các cuộc thi khởi nghiệp.",
    ],
    partners: [
      "– Ban chủ nhiệm CLB;",
      "– Bộ môn Kinh tế số, Khoa QTKD",
      "– Đoàn/Hội sinh viên",
    ],
    note: "",
  },
  {
    stt: "3",
    time: "Tháng 07 hằng năm",
    name: "Gặp mặt SV Kinh tế số",
    content: [
      "– Gặp gỡ giao lưu giữa SV các khóa của ngành Kinh tế số",
      "– Trao đổi học thuật, kinh nghiệm sống.",
      "– Thăm hỏi về đời sống của SV",
    ],
    partners: [
      "– Ban chủ nhiệm CLB;",
      "– Bộ môn Kinh tế số, Khoa QTKD",
      "– Đoàn/Hội sinh viên",
    ],
    note: "",
  },
  {
    stt: "4",
    time: "Tháng 10 hằng năm",
    name: "Chào đón tân sinh viên",
    content: [
      "– Gặp gỡ giao lưu giữa SV các khóa của ngành Kinh tế số",
      "– Tổ chức các hoạt động văn nghệ chào đón tân sinh viên",
      "– Chia sẻ các bí quyết học tập từ thầy cô và các bạn SV khóa trước",
    ],
    partners: [
      "– Ban chủ nhiệm CLB;",
      "– Bộ môn Kinh tế số, Khoa QTKD",
      "– Đoàn/Hội sinh viên",
      "– Phòng CTSV",
    ],
    note: "",
  },
  {
    stt: "5",
    time: "Tháng 12 hằng năm",
    name: "Gặp mặt cuối năm – mừng năm mới",
    content: [
      "– Gặp gỡ giao lưu giữa SV các khóa của ngành Kinh tế số",
      "– Tổng kết hoạt động năm vừa qua của CLB",
    ],
    partners: [
      "– Ban chủ nhiệm CLB;",
      "– Bộ môn Kinh tế số, Khoa QTKD",
      "– Đoàn/Hội sinh viên",
      "– Phòng CTSV",
    ],
    note: "",
  },
];

const partsNav = [
  { id: "phan-1", label: "Phần 1: Quy định chung" },
  { id: "phan-2", label: "Phần 2: Các hoạt động chính" },
  { id: "phan-3", label: "Phần 3: Cơ cấu tổ chức" },
  { id: "phan-4", label: "Phần 4: Điều khoản thi hành" },
];

export default function DieuLeClbPage() {
  return (
    <Section
      title="ĐIỀU LỆ HOẠT ĐỘNG CÂU LẠC BỘ KINH TẾ SỐ"
      subtitle="CLB Kinh tế số (Digital Economics Club - NDEC) — Khoa Quản trị Kinh doanh, Trường Đại học Nguyễn Tất Thành."
    >
      {/* Header Badges & Quick Navigation */}
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <Badge variant="primary">
          <BookOpen className="mr-1.5 inline h-3.5 w-3.5" />
          Điều lệ hoạt động
        </Badge>
        <Badge variant="neutral">Khoa Quản trị Kinh doanh — ĐH Nguyễn Tất Thành</Badge>
        <a
          href="https://fba.ntt.edu.vn/sinh-vien/clb-kinh-te-so/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted transition-colors hover:border-primary-border hover:text-primary"
        >
          Nguồn: fba.ntt.edu.vn
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>

      <Card className="mb-8 bg-surface-muted/60 p-4 sm:p-5">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">
          Mục lục nhanh
        </p>
        <div className="flex flex-wrap gap-2">
          {partsNav.map((part) => (
            <a
              key={part.id}
              href={`#${part.id}`}
              className="rounded-lg border border-border bg-surface px-3 py-1.5 text-sm font-medium text-ink transition-colors hover:border-primary-border hover:bg-primary-light hover:text-primary"
            >
              {part.label}
            </a>
          ))}
        </div>
      </Card>

      <div className="space-y-10">
        {/* PHẦN 1 */}
        <section id="phan-1" className="scroll-mt-24 space-y-6">
          <div className="border-b border-border pb-3">
            <h2 className="text-xl font-bold text-primary sm:text-2xl">
              PHẦN 1: QUY ĐỊNH CHUNG
            </h2>
          </div>

          {/* ĐIỀU 1 */}
          <Card className="space-y-4">
            <h3 className="text-lg font-bold text-ink">
              ĐIỀU 1: TÊN GỌI CÂU LẠC BỘ
            </h3>
            <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-start">
              <div className="space-y-2.5 text-sm leading-relaxed text-ink sm:text-base">
                <p>
                  <span className="font-semibold">Tên gọi tiếng Việt:</span> CLB Kinh tế số
                </p>
                <p>
                  <span className="font-semibold">Tên gọi tiếng Anh:</span> Digital Economics Club
                </p>
                <p>
                  <span className="font-semibold">Viết tắt:</span> NDEC
                </p>
                <p>
                  <span className="font-semibold">Slogan:</span> “Think Digital, Act Global” (Tư duy số, hành động toàn cầu)
                </p>
                <p>
                  <span className="font-semibold">Fanpage:</span>{" "}
                  <a
                    href="https://www.facebook.com/CLBKinhTeSoNTTU"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary underline-offset-4 hover:underline"
                  >
                    https://www.facebook.com/CLBKinhTeSoNTTU
                  </a>
                </p>
              </div>
              <div className="flex flex-col items-center gap-2 rounded-xl border border-border bg-surface-muted p-4">
                <Image
                  src="/images/dieu-le-clb/logo-clb-kts.png"
                  alt="Logo Câu lạc bộ Kinh tế số (NDEC)"
                  width={140}
                  height={140}
                  className="h-32 w-32 rounded-lg object-contain sm:h-36 sm:w-36"
                />
                <span className="text-xs font-medium text-muted">Logo CLB Kinh tế số</span>
              </div>
            </div>
            <div className="rounded-xl border border-border bg-surface-muted/50 p-4 text-sm leading-relaxed text-ink sm:text-base">
              <p>
                <span className="font-semibold">Giới thiệu khái quát về câu lạc bộ:</span>{" "}
                Câu lạc bộ (CLB) Kinh tế số là một chi hội thuộc Khoa Quản trị kinh doanh của Trường Đại học Nguyễn Tất Thành. Mục tiêu hoạt động của CLB là tạo sân chơi học thuật, thực hành và sáng tạo dành cho những bạn trẻ đam mê công nghệ, kinh tế, và kinh doanh số. Đây cũng là nơi quy tụ các sinh viên năng động, tích cực khám phá và luôn sẵn sàng thích ứng với những thay đổi của nền kinh tế hiện đại. Thông qua các hoạt động của CLB, sinh viên được giao lưu, rèn luyện các kỹ năng số, kỹ năng xã hội, tiếp xúc và gắn kết với các doanh nghiệp và hiệp hội trong lĩnh vực Kinh tế số.
              </p>
            </div>
          </Card>

          {/* ĐIỀU 2 */}
          <Card className="space-y-3">
            <h3 className="text-lg font-bold text-ink">
              ĐIỀU 2: TÔN CHỈ, MỤC ĐÍCH
            </h3>
            <p className="text-sm font-medium text-ink sm:text-base">
              CLB Kinh tế số được thành lập nhằm:
            </p>
            <ul className="space-y-2 text-sm leading-relaxed text-muted sm:text-base">
              <li>– Tạo nơi giao lưu, học hỏi giữa các sinh viên ngành Kinh tế số nói riêng và của khoa Quản trị kinh doanh nói chung</li>
              <li>– Tạo môi trường hoạt động năng động, chuyên nghiệp, phát huy năng lực của từng sinh viên</li>
              <li>– Là cầu nối giữa sinh viên với giảng viên của khoa Quản trị kinh doanh nói chung và ngành Kinh tế số nói riêng</li>
              <li>– Kết nối sinh viên với doanh nghiệp, chuyên gia và cộng đồng, mở rộng cơ hội thực tập, nghiên cứu và khởi nghiệp;</li>
            </ul>
          </Card>

          {/* ĐIỀU 3 */}
          <Card className="space-y-4">
            <h3 className="text-lg font-bold text-ink">
              ĐIỀU 3: LĨNH VỰC VÀ PHẠM VI HOẠT ĐỘNG
            </h3>
            <div className="space-y-3 text-sm leading-relaxed text-ink sm:text-base">
              <p>
                <span className="font-semibold">a) Lĩnh vực:</span> CLB học thuật (trao đổi chuyên môn, nghiên cứu khoa học, sáng tạo khởi nghiệp)
              </p>
              <div className="space-y-2">
                <p className="font-semibold">b) Phạm vi hoạt động:</p>
                <ul className="space-y-2 pl-1 text-muted">
                  <li>– Tổ chức các hoạt động gặp gỡ, giao lưu giữa sinh viên các khóa và giữa sinh viên với giảng viên của ngành Kinh tế số</li>
                  <li>– Tổ chức các hoạt động tập thể giúp sinh viên trao dồi kỹ năng, rèn luyện đạo đức, xây dựng thói quen tốt, trao đổi kiến thức mới;</li>
                  <li>– Thực hiện tư vấn, giúp đỡ sinh viên trong đời sống và quá trình học tập;</li>
                  <li>– Tham dự các cuộc thi nghiên cứu khoa học, sáng tạo khởi nghiệp các cấp.</li>
                </ul>
              </div>
            </div>
          </Card>

          {/* ĐIỀU 4 */}
          <Card className="space-y-4">
            <h3 className="text-lg font-bold text-ink">
              ĐIỀU 4: NGUYÊN TẮC, QUYỀN LỢI VÀ NGHĨA VỤ CỦA THÀNH VIÊN
            </h3>
            <div className="space-y-4 text-sm leading-relaxed text-ink sm:text-base">
              <p>
                <span className="font-semibold">a) Nguyên tắc kết nạp:</span> Việc gia nhập CLB mang tính chất tự nguyện theo mong muốn của sinh viên.
              </p>
              <div className="space-y-2">
                <p className="font-semibold">b) Quyền lợi thành viên:</p>
                <ul className="list-disc space-y-1.5 pl-5 text-muted">
                  <li>Được tham gia tất cả các hoạt động của CLB.</li>
                  <li>Được ứng cử, đề cử, và bầu cử Ban chủ nhiệm CLB, được thảo luận và biểu quyết các công việc của CLB.</li>
                  <li>Được xin ra khỏi CLB vì yêu cầu cá nhân, bằng một thư thông báo gởi Ban chủ nhiệm.</li>
                </ul>
              </div>
              <div className="space-y-2">
                <p className="font-semibold">c) Trách nhiệm thành viên:</p>
                <ul className="list-disc space-y-1.5 pl-5 text-muted">
                  <li>Thi hành nghiêm chỉnh điều lệ của CLB.</li>
                  <li>Tham gia các hoạt động của CLB, thực hiện các nhiệm vụ của CLB theo sự phân công của Ban chủ nhiệm CLB.</li>
                  <li>Góp phần quảng bá, mở rộng tầm ảnh hưởng của CLB, và phát triển hoạt động của CLB.</li>
                  <li>Bảo vệ uy tín của CLB và tất cả các thành viên, không nhân danh CLB cho những mối quan hệ cá nhân làm ảnh hưởng xấu đến CLB.</li>
                </ul>
              </div>
            </div>
          </Card>

          {/* ĐIỀU 5 */}
          <Card className="space-y-3">
            <h3 className="text-lg font-bold text-ink">
              ĐIỀU 5: TỔ CHỨC VÀ ĐIỀU HÀNH
            </h3>
            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted sm:text-base">
              <li>
                <span className="font-semibold text-ink">Chủ nhiệm CLB:</span> Đại diện pháp lý, điều phối chung, chịu trách nhiệm trước các cấp cao hơn.
              </li>
              <li>
                <span className="font-semibold text-ink">Phó Chủ nhiệm:</span> Hỗ trợ Chủ nhiệm, phụ trách các mảng được phân công
              </li>
              <li>
                <span className="font-semibold text-ink">Ban cố vấn:</span> hỗ trợ tư vấn, kết nối các nguồn lực cho sự phát triển của CLB
              </li>
              <li>
                <span className="font-semibold text-ink">Ủy viên:</span> Thực hiện các hoạt động hậu cần phục vụ cho hoạt động của CLB
              </li>
              <li>
                <span className="font-semibold text-ink">Thành viên:</span> Thực hiện nhiệm vụ theo phân công, đóng góp ý kiến, tham gia hoạt động.
              </li>
            </ul>
          </Card>
        </section>

        {/* PHẦN 2 */}
        <section id="phan-2" className="scroll-mt-24 space-y-6">
          <div className="border-b border-border pb-3">
            <h2 className="text-xl font-bold text-primary sm:text-2xl">
              PHẦN 2: CÁC HOẠT ĐỘNG CHÍNH
            </h2>
          </div>

          {/* ĐIỀU 6 */}
          <Card className="space-y-3">
            <h3 className="text-lg font-bold text-ink">
              ĐIỀU 6: TỔ CHỨC THÔNG TIN QUẢNG BÁ
            </h3>
            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted sm:text-base">
              <li>Xây dựng trang mạng xã hội nhằm mục đích giới thiệu CLB cho sinh viên, cập nhật các hoạt động của CLB cho các đối tượng liên quan</li>
              <li>In poster, tờ rơi để quảng bá cho các hoạt động sắp diễn ra của CLB</li>
            </ul>
          </Card>

          {/* ĐIỀU 7 */}
          <Card className="space-y-4">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-bold text-ink">
                ĐIỀU 7: TỔ CHỨC CÁC HOẠT ĐỘNG THƯỜNG XUYÊN
              </h3>
            </div>
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-border bg-surface-muted text-ink">
                    <th className="px-3 py-3 font-semibold">STT</th>
                    <th className="px-3 py-3 font-semibold">Thời gian</th>
                    <th className="px-3 py-3 font-semibold">Tên hoạt động</th>
                    <th className="px-3 py-3 font-semibold">Nội dung hoạt động</th>
                    <th className="px-3 py-3 font-semibold">Đơn vị phối hợp</th>
                    <th className="px-3 py-3 font-semibold">Ghi chú</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-muted">
                  {regularActivities.map((row) => (
                    <tr key={row.stt} className="align-top hover:bg-surface-muted/40">
                      <td className="px-3 py-3 font-semibold text-ink">{row.stt}</td>
                      <td className="px-3 py-3 whitespace-nowrap font-medium text-ink">
                        {row.time}
                      </td>
                      <td className="px-3 py-3 whitespace-pre-line font-medium text-ink">
                        {row.name}
                      </td>
                      <td className="px-3 py-3">
                        <div className="space-y-1">
                          {row.content.map((line) => (
                            <p key={line}>{line}</p>
                          ))}
                        </div>
                      </td>
                      <td className="px-3 py-3">
                        <div className="space-y-1">
                          {row.partners.map((partner) => (
                            <p key={partner}>{partner}</p>
                          ))}
                        </div>
                      </td>
                      <td className="px-3 py-3">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* ĐIỀU 8 */}
          <Card className="space-y-3">
            <h3 className="text-lg font-bold text-ink">
              ĐIỀU 8: QUY ĐỊNH VỀ THÔNG TIN HOẠT ĐỘNG
            </h3>
            <div className="space-y-2 text-sm leading-relaxed text-muted sm:text-base">
              <p>a) Tất cả thành viên đều cam kết thực hiện truyền thông theo đúng quy định của Pháp luật, Nhà trường, và CLB;</p>
              <p>b) Lên án các hành vi phá hoại CLB, cũng như các hành động đe dọa đến uy tín của CLB và Nhà trường;</p>
              <p>c) Khuyến khích các thành viên phát hiện, sáng tạo, CLB sẽ hỗ trợ thực hiện các sản phẩm mang thương hiệu của các thành viên.</p>
              <p>d) Các thành viên phối hợp với CLB để chiêu mộ, giới thiệu thành viên mới cho CLB</p>
            </div>
          </Card>

          {/* ĐIỀU 9 */}
          <Card className="space-y-3">
            <h3 className="text-lg font-bold text-ink">
              ĐIỀU 9: CÁC HOẠT ĐỘNG XÃ HỘI
            </h3>
            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted sm:text-base">
              <li>Quyên góp, gây quỹ giúp đỡ cho sinh viên của khoa Quản trị kinh doanh</li>
              <li>Tham gia hoạt động hiến máu, bảo vệ môi trường, trồng cây xanh, vệ sinh sân trường…</li>
              <li>Quyên góp và tặng quà cho trẻ em có hoàn cảnh khó khăn vào dịp Tết và Trung Thu.</li>
              <li>Tổ chức các buổi giáo dục, tuyên truyền nâng cao năng lực số, nhận thức số và an ninh mạng cho các bạn học sinh và sinh viên.</li>
              <li>Và các hoạt động xã hội khác phù hợp với tôn chỉ hoạt động của CLB</li>
            </ul>
          </Card>

          {/* ĐIỀU 10 */}
          <Card className="space-y-3">
            <h3 className="text-lg font-bold text-ink">
              ĐIỀU 10: TÀI CHÍNH
            </h3>
            <div className="space-y-2 text-sm leading-relaxed text-muted sm:text-base">
              <p>
                <span className="font-semibold text-ink">a) Nguồn tài trợ:</span> Kêu gọi nguồn tài trợ từ nhà trường, doanh nghiệp và các mạnh thường quân.
              </p>
              <p>
                <span className="font-semibold text-ink">b) Nguồn kinh phí chỉ để phục vụ cho các hoạt động của CLB:</span> Nguồn kinh phí của CLB được trích từ quỹ chung của khoa Quản trị kinh doanh hoặc được CLB tự vận động quyên góp tùy theo hoạt động.
              </p>
              <p>
                <span className="font-semibold text-ink">c) Việc quản lý các tài sản, vật dụng của CLB:</span> Các tài sản, vật dụng của CLB do Nhà trường đầu tư và quản lý.
              </p>
            </div>
          </Card>

          {/* ĐIỀU 11 */}
          <Card className="space-y-4">
            <h3 className="text-lg font-bold text-ink">
              ĐIỀU 11: KHEN THƯỞNG VÀ KỶ LUẬT
            </h3>
            <div className="space-y-4 text-sm leading-relaxed text-ink sm:text-base">
              <div className="space-y-2">
                <p className="font-semibold">a) Khen thưởng:</p>
                <ul className="list-disc space-y-1.5 pl-5 text-muted">
                  <li>Thành viên chấp hành tốt điều lệ CLB, hoàn thành xuất sắc nhiệm vụ được giao, có đóng góp quan trọng vào sự phát triển của CLB, do Ban chủ nhiệm bình chọn sẽ được khen thưởng xứng đáng.</li>
                  <li>Hình thức khen thưởng bao gồm: tuyên dương trên kênh truyền thông của CLB – Bộ môn – Khoa – Trường, trao thưởng bằng tiền mặt hoặc hiện vật.</li>
                  <li>Các hình thức khen thưởng khác do Ban Chủ nhiệm CLB quyết định.</li>
                </ul>
              </div>
              <div className="space-y-2">
                <p className="font-semibold">b) Kỷ luật:</p>
                <ul className="list-disc space-y-1.5 pl-5 text-muted">
                  <li>Thành viên có hành vi gây gỗ, loan truyền tin đồn sai sự thật, gây mất đoàn kết trong CLB sẽ bị cảnh cáo.</li>
                  <li>Các hình thức kỷ luật khác do Ban Chủ nhiệm CLB quyết định.</li>
                </ul>
              </div>
            </div>
          </Card>

          {/* ĐIỀU 12 */}
          <Card className="space-y-3">
            <h3 className="text-lg font-bold text-ink">
              ĐIỀU 12: THỦ TỤC KẾT NẠP
            </h3>
            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted sm:text-base">
              <li>Để gia nhập CLB, các sinh viên cung cấp thông tin cá nhân (tên, mã số sinh viên, số điện thoại, mail…) thông qua mẫu đăng ký của CLB.</li>
              <li>Ban chủ nhiệm CLB sẽ xem xét đơn xin của sinh viên để quyết định kết nạp.</li>
            </ul>
          </Card>

          {/* ĐIỀU 13 */}
          <Card className="space-y-3">
            <h3 className="text-lg font-bold text-ink">
              ĐIỀU 13: TRƯỜNG HỢP THÀNH VIÊN BỊ BUỘC KHAI TRỪ
            </h3>
            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted sm:text-base">
              <li>Thành viên không sinh hoạt CLB 3 lần liên tiếp mà không có lí do chính đáng.</li>
              <li>Không hoàn thành nhiệm vụ được giao hoặc bị cảnh cáo 3 lần liên tiếp.</li>
              <li>Có những hành vi làm ảnh hưởng đến uy tín hoặc thiệt hại đến tài sản của CLB</li>
              <li>Vi phạm các quy định của nhà trường (tùy theo mức độ nghiêm trọng).</li>
              <li>Các trường hợp khác do quyết định của Ban Chủ nhiệm CLB.</li>
            </ul>
          </Card>
        </section>

        {/* PHẦN 3 */}
        <section id="phan-3" className="scroll-mt-24 space-y-6">
          <div className="border-b border-border pb-3">
            <h2 className="text-xl font-bold text-primary sm:text-2xl">
              PHẦN 3: CƠ CẤU TỔ CHỨC
            </h2>
          </div>

          {/* ĐIỀU 14 */}
          <Card className="space-y-3">
            <h3 className="text-lg font-bold text-ink">
              ĐIỀU 14: CHỨC NĂNG NHIỆM VỤ BAN CHỦ NHIỆM
            </h3>
            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted sm:text-base">
              <li>Ban Chủ nhiệm là bộ phận lãnh đạo, điều hành cao nhất của CLB.</li>
              <li>Ban Chủ nhiệm chịu trách nhiệm quản lý, định hướng, triển khai và giám sát toàn bộ hoạt động của CLB.</li>
              <li>Là bộ phận điều phối công việc giữa các thành viên và các bên liên quan khác để duy trì hoạt động của CLB.</li>
              <li>Là cầu nối giữa CLB với Khoa, Đoàn – Hội Sinh viên và các đơn vị đối tác bên ngoài.</li>
              <li>Đại diện cho CLB trước nhà trường, đoàn thể, và xã hội.</li>
            </ul>
          </Card>

          {/* ĐIỀU 15 */}
          <Card className="space-y-3">
            <h3 className="text-lg font-bold text-ink">
              ĐIỀU 15: CHỨC NĂNG NHIỆM VỤ HỘI ĐỒNG CỐ VẤN
            </h3>
            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted sm:text-base">
              <li>Đề xuất hướng đi, mục tiêu, chiến lược phát triển dài hạn cho CLB.</li>
              <li>Cung cấp kiến thức chuyên môn, giải đáp các vấn đề chuyên ngành liên quan đến Kinh tế số và các lĩnh vực liên quan.</li>
              <li>Mở rộng mối quan hệ, kết nối CLB với các đối tác, tổ chức khác.</li>
              <li>Đưa ra nhận xét, phản biện, giúp CLB nhìn nhận đúng thực trạng và khắc phục điểm yếu.</li>
              <li>Hướng dẫn, truyền đạt kinh nghiệm cho các thành viên ban điều hành và thành viên CLB</li>
            </ul>
          </Card>

          {/* ĐIỀU 16 */}
          <Card className="space-y-6">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-bold text-ink">
                ĐIỀU 16: CHỨC NĂNG NHIỆM VỤ NHÂN SỰ CLB
              </h3>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-semibold text-ink sm:text-base">
                a) Sơ đồ Tổ chức CLB
              </p>
              <div className="overflow-hidden rounded-xl border border-border bg-surface p-3 sm:p-4">
                <Image
                  src="/images/dieu-le-clb/so-do-co-cau-to-chuc.png"
                  alt="Sơ đồ cơ cấu tổ chức của Câu lạc bộ Kinh tế số"
                  width={1200}
                  height={750}
                  className="mx-auto h-auto w-full max-w-4xl rounded-lg object-contain"
                />
              </div>
            </div>

            <div className="space-y-5 text-sm leading-relaxed text-ink sm:text-base">
              <p className="font-semibold">
                b) Chức năng từng thành phần cơ cấu tổ chức
              </p>

              <p className="text-muted">
                <span className="font-semibold text-ink">– ĐƠN VỊ CHỦ QUẢN:</span>{" "}
                Khoa Quản trị kinh doanh là đơn vị quản lý trực tiếp và định hướng chuyên môn cho CLB ngành Kinh tế số. Khoa có trách nhiệm bảo trợ, giám sát, và hỗ trợ CLB trong quá trình hoạt động nhằm đảm bảo các chương trình của CLB phù hợp với quy định của Nhà trường, đúng định hướng học thuật và gắn liền với mục tiêu đào tạo của ngành Kinh tế số.
              </p>

              <div className="space-y-2">
                <p className="font-semibold text-ink">– BAN CỐ VẤN:</p>
                <div className="space-y-2 pl-2 text-muted">
                  <p>
                    <span className="font-semibold text-ink">a) Lãnh đạo Khoa và Trưởng bộ môn:</span>{" "}
                    Tư vấn cho Ban chủ nhiệm CLB để đảm bảo rằng tôn chỉ hoạt động của CLB luôn tuân theo các chủ trương, chính sách, quy định của nhà trường và Nhà nước.
                  </p>
                  <p>
                    <span className="font-semibold text-ink">b) Đại diện Doanh nghiệp, Hiệp hội ngành nghề:</span>{" "}
                    Kết nối và tài trợ hoạt động của CLB; thúc đẩy quan hệ giữa Nhà trường – Doanh nghiệp – Sinh viên; tư vấn chuyên môn, định hướng nghề nghiệp, và hỗ trợ đào tạo và phát triển kỹ năng cho sinh viên thuộc CLB.
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <p className="font-semibold text-ink">– BAN CHỦ NHIỆM:</p>
                <div className="space-y-3 pl-2">
                  <div>
                    <p className="font-semibold text-ink">a) Chủ nhiệm CLB</p>
                    <ul className="list-disc space-y-1.5 pl-5 text-muted">
                      <li>Chủ tọa các phiên họp của CLB, đề ra các phương hướng phát triển và trực tiếp điều hành hoạt động của CLB.</li>
                      <li>Quản lý công tác khen thưởng, kỷ luật, kết nạp, khai trừ thành viên của CLB</li>
                      <li>Xây dựng và phê duyệt các kế hoạch tổ chức, thực hiện các hoạt động của CLB</li>
                      <li>Thu nhận những ý kiến đóng góp để CLB ngày càng hoàn thiện và phát triển.</li>
                    </ul>
                  </div>

                  <div>
                    <p className="font-semibold text-ink">b) Phó chủ nhiệm CLB</p>
                    <ul className="list-disc space-y-1.5 pl-5 text-muted">
                      <li>Phối hợp điều hành các hoạt động chung của CLB cùng với chủ nhiệm CLB.</li>
                      <li>Phối hợp cùng chủ nhiệm CLB lên kế hoạch tổ chức các hoạt động của CLB.</li>
                      <li>Phối hợp cùng chủ nhiệm lên kế hoạch phát triển CLB trong tương lai ngắn và dài.</li>
                      <li>Phụ trách lĩnh vực liên quan đến tài chính, hậu cần của CLB.</li>
                      <li>Phụ trách lĩnh vực truyền thông, quảng bá CLB; quản lý trang Facebook của CLB</li>
                    </ul>
                  </div>

                  <div>
                    <p className="font-semibold text-ink">c) Ủy viên CLB</p>
                    <ul className="list-disc space-y-1.5 pl-5 text-muted">
                      <li>Thực hiện công tác hậu cầu cho các hoạt động của CLB (chuẩn bị cơ sở vật chất, nội dung sinh hoạt)</li>
                      <li>Quản lý các thành viên của CLB</li>
                      <li>Quản lý công tác kết nạp, khai trừ thành viên của CLB</li>
                      <li>Quản lý thu, chi ngân sách cho CLB</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <p className="font-semibold text-ink">– CÁC BAN CHỨC NĂNG:</p>
                <div className="space-y-2 pl-2 text-muted">
                  <p>
                    <span className="font-semibold text-ink">a) Ban Sự kiện &amp; hậu cần:</span>{" "}
                    Chuẩn bị cơ sở vật chất, hậu cần cho các chương trình cộng đồng của CLB.
                  </p>
                  <p>
                    <span className="font-semibold text-ink">b) Ban Học thuật &amp; Nghiên cứu:</span>{" "}
                    Phụ trách nội dung học thuật; tổ chức workshop, seminar, v.v.; xây dựng tài liệu, chia sẻ kiến thức về kinh tế số, công nghệ, chuyển đổi số.
                  </p>
                  <p>
                    <span className="font-semibold text-ink">c) Ban truyền thông:</span>{" "}
                    thiết kế ấn phẩm truyền thông, quay dựng video, viết bài đăng…để quảng bá hình ảnh và hoạt động của CLB đến sinh viên và đối tác.
                  </p>
                  <div>
                    <p className="font-semibold text-ink">d) Nhiệm vụ chung của các thành viên:</p>
                    <ul className="space-y-1 pl-2">
                      <li>– Đoàn kết xây dựng CLB phát triển vững mạnh;</li>
                      <li>– Thực hiện nhiệm vụ, vai trò của cá nhân để đảm bảo sự hoạt động liên tục của CLB.</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* ĐIỀU 17 */}
          <Card className="space-y-3">
            <h3 className="text-lg font-bold text-ink">
              ĐIỀU 17: CƠ CẤU TỔ CHỨC NHÂN SỰ
            </h3>
            <ul className="space-y-2 text-sm leading-relaxed text-muted sm:text-base">
              <li>– Chủ nhiệm và Phó chủ nhiệm CLB giữ chức vụ thường trực trong công tác quản lý CLB nhiệm kỳ 01 năm.</li>
              <li>– Ủy viên CLB có nhiệm kỳ 1 năm. Mỗi khi Ủy viên CLB sắp hết nhiệm kỳ thì sẽ tổ chức bình bầu Ủy viên mới.</li>
              <li>– Việc bình bầu cho các vị trí của CLB sẽ diễn ra theo hình thức ứng cử và bỏ phiếu trực tiếp.</li>
            </ul>
          </Card>

          {/* ĐIỀU 18 */}
          <Card className="space-y-3">
            <h3 className="text-lg font-bold text-ink">
              ĐIỀU 18: CÁC NGÀY KỶ NIỆM
            </h3>
            <div className="space-y-2 text-sm leading-relaxed text-muted sm:text-base">
              <p>– Ngày thành lập CLB: 09/04/2026</p>
              <p className="inline-flex items-center gap-1.5 font-medium text-ink">
                <FileText className="h-4 w-4 text-primary" />
                QĐ 813 Thành lập CLB Kinh tế số thuộc khoa QTKD
              </p>
              <p>– Cách thức tổ chức ngày kỷ niệm CLB: Tổ chức buổi gặp mặt chung cho các thành viên CLB.</p>
            </div>
          </Card>
        </section>

        {/* PHẦN 4 */}
        <section id="phan-4" className="scroll-mt-24 space-y-6">
          <div className="border-b border-border pb-3">
            <h2 className="text-xl font-bold text-primary sm:text-2xl">
              PHẦN 4: ĐIỀU KHOẢN THI HÀNH
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Card className="space-y-2">
              <h3 className="text-lg font-bold text-ink">ĐIỀU 19</h3>
              <p className="text-sm leading-relaxed text-muted sm:text-base">
                Trong quá trình thực hiện, Ban chủ nhiệm có thể xem xét, bổ sung hoặc sửa đổi các Điều khoản trong Điều lệ này.
              </p>
            </Card>

            <Card className="space-y-2">
              <h3 className="text-lg font-bold text-ink">ĐIỀU 20</h3>
              <p className="text-sm leading-relaxed text-muted sm:text-base">
                Điều lệ này có hiệu lực từ ngày ký ban hành.
              </p>
            </Card>
          </div>
        </section>
      </div>

      {/* Footer Actions */}
      <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-border pt-6">
        <Button href="/ung-tuyen">Ứng tuyển thành viên</Button>
        <Button href="/" variant="outline">
          Về trang chủ
        </Button>
        <Link
          href="/ve-nganh-kinh-te-so"
          className="ml-auto text-sm font-medium text-primary hover:underline"
        >
          Tìm hiểu về ngành Kinh tế số →
        </Link>
      </div>
    </Section>
  );
}
