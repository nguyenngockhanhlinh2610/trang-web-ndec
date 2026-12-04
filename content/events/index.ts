export type EventStatus = "upcoming" | "ended";

export interface EventScheduleItem {
  time: string;
  title: string;
  description: string;
}

export interface ClubEvent {
  slug: string;
  title: string;
  category: string;
  status: EventStatus;
  date: string;
  time: string;
  location: string;
  poster: string;
  posterAlt: string;
  summary: string;
  description: string[];
  highlights: string[];
  speaker: string;
  capacity: string;
  schedule: EventScheduleItem[];
}

export const CLUB_EVENTS: ClubEvent[] = [
  {
    slug: "workshop-ai-kinh-te-so-2026",
    title: "Workshop: Ứng dụng AI trong Phân tích Dữ liệu Kinh tế Số",
    category: "Workshop",
    status: "upcoming",
    date: "Thứ Bảy, 19/12/2026",
    time: "08:30 – 11:30",
    location: "Hội trường B2, Tòa nhà Trung tâm",
    poster: "/images/su-kien/workshop-ai-kinh-te-so.jpg",
    posterAlt:
      "Poster Workshop Ứng dụng AI trong Phân tích Dữ liệu Kinh tế Số của CLB NDEC",
    summary:
      "Khám phá cách sử dụng các công cụ AI hiện đại để thu thập, làm sạch và trực quan hóa dữ liệu thị trường nhanh chóng, chính xác.",
    description: [
      "Trong bối cảnh kinh tế số phát triển mạnh mẽ, khả năng khai thác dữ liệu và ứng dụng trí tuệ nhân tạo (AI) đang trở thành kỹ năng cốt lõi đối với sinh viên khối ngành kinh tế, công nghệ và quản trị.",
      "Workshop do Ban Chuyên môn CLB NDEC phối hợp cùng các chuyên gia phân tích dữ liệu tổ chức, mang đến góc nhìn thực tế từ quy trình xử lý dữ liệu thô đến xây dựng báo cáo trực quan phục vụ ra quyết định kinh doanh.",
      "Người tham dự sẽ được thực hành trực tiếp trên bộ dữ liệu mẫu về hành vi tiêu dùng thương mại điện tử và nhận tài liệu hướng dẫn sau chương trình.",
    ],
    highlights: [
      "Thực hành phân tích dữ liệu thực tế với công cụ AI và Python/Excel.",
      "Tìm hiểu quy trình xây dựng dashboard báo cáo kinh doanh chuẩn doanh nghiệp.",
      "Giao lưu trực tiếp và đặt câu hỏi Q&A cùng diễn giả từ doanh nghiệp.",
      "Cấp giấy chứng nhận tham dự điện tử từ CLB NDEC.",
    ],
    speaker: "Anh Trần Minh Quang – Senior Data Analyst tại FinData",
    capacity: "120 sinh viên",
    schedule: [
      {
        time: "08:30 – 09:00",
        title: "Đón khách & Check-in",
        description:
          "Ổn định chỗ ngồi, nhận tài liệu thực hành và kết nối cùng thành viên CLB NDEC.",
      },
      {
        time: "09:00 – 09:45",
        title: "Tổng quan AI trong Kinh tế Số",
        description:
          "Xu hướng ứng dụng AI trong phân tích thị trường, hành vi khách hàng và tối ưu vận hành.",
      },
      {
        time: "09:45 – 10:45",
        title: "Thực hành: Phân tích & Trực quan hóa Dữ liệu",
        description:
          "Hướng dẫn từng bước làm sạch dữ liệu, viết prompt phân tích và tạo biểu đồ báo cáo.",
      },
      {
        time: "10:45 – 11:30",
        title: "Hỏi đáp (Q&A) & Tổng kết",
        description:
          "Giải đáp thắc mắc nghề nghiệp Data Analyst, chụp ảnh lưu niệm và bế mạc.",
      },
    ],
  },
  {
    slug: "talkshow-khoi-nghiep-fintech-2026",
    title: "Talkshow: Xu hướng Fintech & Thương mại Điện tử 2027",
    category: "Talkshow",
    status: "upcoming",
    date: "Chủ Nhật, 27/12/2026",
    time: "14:00 – 17:00",
    location: "Phòng Hội thảo 305, Khu giảng đường C",
    poster: "/images/su-kien/talkshow-fintech-2026.jpg",
    posterAlt:
      "Poster Talkshow Xu hướng Fintech và Thương mại Điện tử 2027 của CLB NDEC",
    summary:
      "Cập nhật bức tranh toàn cảnh về thanh toán số, ngân hàng mở và các cơ hội nghề nghiệp mới trong hệ sinh thái Fintech.",
    description: [
      "Fintech và Thương mại Điện tử đang bước vào giai đoạn chuyển mình mạnh mẽ với thanh toán không tiền mặt, ví điện tử, trí tuệ nhân tạo cá nhân hóa trải nghiệm mua sắm và tài chính nhúng (Embedded Finance).",
      "Talkshow là cầu nối giúp sinh viên tiếp cận trực tiếp với các nhà sáng lập và quản lý sản phẩm đang làm việc tại những nền tảng công nghệ tài chính hàng đầu.",
      "Chương trình không chỉ chia sẻ kiến thức ngành mà còn gợi mở lộ trình chuẩn bị kỹ năng để sinh viên tự tin ứng tuyển vào các vị trí Product, Business Analyst và Growth.",
    ],
    highlights: [
      "Phân tích các mô hình Fintech nổi bật tại Việt Nam và Đông Nam Á.",
      "Chia sẻ câu chuyện xây dựng sản phẩm số từ con số 0.",
      "Cơ hội kết nối thực tập sinh (Internship) dành cho sinh viên năm 3, năm 4.",
    ],
    speaker: "Chị Lê Thảo Vy – Product Lead tại PayNext Vietnam",
    capacity: "100 sinh viên",
    schedule: [
      {
        time: "14:00 – 14:20",
        title: "Check-in & Khởi động",
        description:
          "Đón tiếp khách mời, sinh viên và mini-game tìm hiểu kiến thức Fintech.",
      },
      {
        time: "14:20 – 15:20",
        title: "Keynote: Bức tranh Fintech & E-Commerce 2027",
        description:
          "Phân tích xu hướng công nghệ tài chính, hành vi thanh toán số và bài học thị trường.",
      },
      {
        time: "15:20 – 16:20",
        title: "Tọa đàm: Hành trang gia nhập ngành Công nghệ Tài chính",
        description:
          "Trao đổi mở về kỹ năng cần có cho vị trí Business Analyst và Product Manager.",
      },
      {
        time: "16:20 – 17:00",
        title: "Networking & Giao lưu tự do",
        description:
          "Đặt câu hỏi trực tiếp cho diễn giả và kết nối cùng cộng đồng NDEC.",
      },
    ],
  },
  {
    slug: "ndec-onboarding-day-2026",
    title: "NDEC Onboarding Day: Chào đón Thành viên Gen 8",
    category: "Sinh hoạt CLB",
    status: "ended",
    date: "Thứ Bảy, 14/11/2026",
    time: "08:00 – 12:00",
    location: "Sảnh lớn Tầng 1 & Hội trường C1",
    poster: "/images/su-kien/ndec-onboarding-gen8.jpg",
    posterAlt:
      "Poster Ngày hội Chào đón Thành viên Gen 8 của CLB NDEC",
    summary:
      "Ngày hội gắn kết tân thành viên Gen 8 với các anh chị Ban Điều hành và giới thiệu định hướng hoạt động năm học mới.",
    description: [
      "NDEC Onboarding Day là sự kiện thường niên đánh dấu cột mốc gia nhập đại gia đình NDEC của các bạn tân thành viên thế hệ thứ 8.",
      "Tại sự kiện, các thành viên mới được tìm hiểu văn hóa CLB, cơ cấu 4 ban chuyên môn và tham gia chuỗi hoạt động teambuilding sáng tạo để nhanh chóng hòa nhập.",
      "Chương trình đã thu hút hơn 90 thành viên cũ và mới tham gia, tạo nên khởi đầu đầy năng lượng cho nhiệm kỳ 2026 – 2027.",
    ],
    highlights: [
      "Ra mắt Ban Điều hành CLB NDEC nhiệm kỳ 2026 – 2027.",
      "Hoạt động gắn kết nhóm (Teambuilding) theo 4 ban chuyên môn.",
      "Trao bộ Welcome Kit chính thức dành cho thành viên Gen 8.",
    ],
    speaker: "Ban Điều hành CLB NDEC",
    capacity: "95 thành viên",
    schedule: [
      {
        time: "08:00 – 08:30",
        title: "Đón thành viên & Nhận Welcome Kit",
        description:
          "Check-in, chụp ảnh tại photobooth và nhận thẻ thành viên Gen 8.",
      },
      {
        time: "08:30 – 09:30",
        title: "Giới thiệu định hướng & Văn hóa NDEC",
        description:
          "Chủ nhiệm CLB chia sẻ sứ mệnh, giá trị cốt lõi và kế hoạch dự án năm học.",
      },
      {
        time: "09:30 – 11:15",
        title: "Teambuilding: Giải mã Kinh tế Số",
        description:
          "Các đội thi vượt qua 4 trạm thử thách tư duy và phối hợp đồng đội.",
      },
      {
        time: "11:15 – 12:00",
        title: "Trao giải & Tiệc trà giao lưu",
        description:
          "Tổng kết điểm các đội, trao quà lưu niệm và giao lưu giữa các thế hệ.",
      },
    ],
  },
  {
    slug: "bootcamp-product-design-2026",
    title: "Mini Bootcamp: Tư duy Sản phẩm Số & UI/UX Thực chiến",
    category: "Bootcamp",
    status: "ended",
    date: "Chủ Nhật, 18/10/2026",
    time: "13:30 – 17:30",
    location: "Không gian Sáng tạo Innovation Hub",
    poster: "/images/su-kien/bootcamp-product-design.jpg",
    posterAlt:
      "Poster Mini Bootcamp Tư duy Sản phẩm Số và UI/UX Thực chiến của CLB NDEC",
    summary:
      "Buổi huấn luyện chuyên sâu giúp sinh viên nắm vững quy trình thiết kế sản phẩm số từ nghiên cứu người dùng đến wireframe hoàn chỉnh.",
    description: [
      "Mini Bootcamp Tư duy Sản phẩm Số & UI/UX Thực chiến được thiết kế dành riêng cho các bạn sinh viên yêu thích xây dựng sản phẩm công nghệ và khởi nghiệp.",
      "Trong 4 giờ làm việc cường độ cao, các nhóm học viên đã cùng nhau xác định bài toán người dùng, phác thảo luồng trải nghiệm (User Flow) và thiết kế giao diện mẫu trên Figma.",
      "Cuối buổi, 6 nhóm xuất sắc đã thuyết trình sản phẩm trước hội đồng cố vấn và nhận góp ý chi tiết để hoàn thiện dự án tham gia các cuộc thi công nghệ.",
    ],
    highlights: [
      "Làm chủ phương pháp Design Thinking trong 4 bước.",
      "Thực hành thiết kế Wireframe và Prototype trực tiếp theo nhóm.",
      "Nhận phản hồi 1-1 từ Mentor thiết kế sản phẩm.",
    ],
    speaker: "Anh Nguyễn Hoàng Nam – Product Designer",
    capacity: "60 sinh viên",
    schedule: [
      {
        time: "13:30 – 14:00",
        title: "Check-in & Chia nhóm dự án",
        description:
          "Ổn định đội hình 10 nhóm và nhận đề bài thực hành.",
      },
      {
        time: "14:00 – 15:00",
        title: "Design Thinking & Nghiên cứu Người dùng",
        description:
          "Xác định chân dung người dùng mục tiêu và vấn đề cốt lõi cần giải quyết.",
      },
      {
        time: "15:00 – 16:30",
        title: "Thực hành Wireframe trên Figma",
        description:
          "Xây dựng luồng màn hình chính và nhận góp ý trực tiếp từ Mentor.",
      },
      {
        time: "16:30 – 17:30",
        title: "Pitching & Tổng kết",
        description:
          "Các nhóm trình bày sản phẩm mẫu và bình chọn giải Thiết kế ấn tượng.",
      },
    ],
  },
];

export function getAllEvents(): ClubEvent[] {
  return CLUB_EVENTS;
}

export function getEventBySlug(slug: string): ClubEvent | undefined {
  return CLUB_EVENTS.find((event) => event.slug === slug);
}
