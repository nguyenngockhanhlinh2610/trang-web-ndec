export type EventStatus = "upcoming" | "ended";

export interface EventScheduleItem {
  time: string;
  title: string;
  description: string;
}

export interface EventPostLink {
  label: string;
  url: string;
}

export interface EventGalleryImage {
  src: string;
  alt: string;
}

export interface ClubEvent {
  slug: string;
  title: string;
  category: string;
  status: EventStatus;
  date: string;
  time: string;
  location: string;
  poster?: string;
  posterAlt: string;
  galleryImages?: EventGalleryImage[];
  postLinks: EventPostLink[];
  summary: string;
  description: string[];
  highlights: string[];
  speaker: string;
  capacity: string;
  schedule: EventScheduleItem[];
}

export const CLUB_EVENTS: ClubEvent[] = [
  {
    slug: "hub-network-hcmc-recruitment-2026",
    title:
      "[HỖ TRỢ TRUYỀN THÔNG] HUB Network HCMC Recruitment 2026 | The Entry Point",
    category: "Tuyển thành viên",
    status: "upcoming",
    date: "01/12/2026 – 25/12/2026",
    time: "3 vòng tuyển chọn",
    location: "Trực tuyến & TP. Hồ Chí Minh",
    poster: "/images/su-kien/hub-network-recruitment-2026.jpg",
    posterAlt:
      "Poster tuyển thành viên HUB Network HCMC Recruitment 2026 The Entry Point",
    postLinks: [
      {
        label: "Xem bài viết trên Facebook CLB NDEC",
        url: "https://www.facebook.com/CLBKinhTeSoNTTU/posts/pfbid025ExEPZYxPk9HGbiJqQTn4yvRphjXx6unnGvQVwpjiuToPj3HPuA3ShDvvEwd6VrSl",
      },
    ],
    summary:
      "Hỗ trợ truyền thông cho HUB Network HCMC mở đơn tuyển thành viên dành cho sinh viên đam mê khởi nghiệp; cuối bài có gắn kèm form đăng ký thành viên CLB NDEC.",
    description: [
      "Chương trình HUB Network HCMC Recruitment 2026 | The Entry Point mở đơn tuyển thành viên dành cho các bạn sinh viên đam mê khởi nghiệp, đổi mới sáng tạo và kết nối hệ sinh thái startup.",
      "CLB Kinh tế Số NDEC đồng hành hỗ trợ truyền thông chương trình, đồng thời gắn kèm form đăng ký thành viên CLB NDEC ở cuối bài viết để sinh viên NTTU thuận tiện tham gia.",
      "Quy trình tuyển chọn gồm 3 vòng diễn ra xuyên suốt tháng 12/2026: Điền form (01/12 – 12/12), Test tư duy (14/12 – 18/12) và Phỏng vấn (20/12 – 25/12).",
    ],
    highlights: [
      "Mở rộng kết nối với cộng đồng sinh viên khởi nghiệp tại TP. Hồ Chí Minh.",
      "Trải qua 3 vòng đánh giá bài bản: Điền form, Test tư duy và Phỏng vấn.",
      "Có gắn kèm form đăng ký gia nhập Câu lạc bộ Kinh tế Số NDEC.",
    ],
    speaker: "HUB Network HCMC & CLB NDEC",
    capacity: "Sinh viên đam mê khởi nghiệp",
    schedule: [
      {
        time: "01/12 – 12/12/2026",
        title: "Vòng 1: Điền form đăng ký",
        description:
          "Ứng viên hoàn thành biểu mẫu đăng ký trực tuyến và chia sẻ định hướng tham gia.",
      },
      {
        time: "14/12 – 18/12/2026",
        title: "Vòng 2: Test tư duy",
        description:
          "Đánh giá tư duy logic, khả năng giải quyết vấn đề và kiến thức nền tảng.",
      },
      {
        time: "20/12 – 25/12/2026",
        title: "Vòng 3: Phỏng vấn",
        description:
          "Gặp gỡ trực tiếp Ban Điều hành để trao đổi sâu về mục tiêu và sự phù hợp.",
      },
    ],
  },
  {
    slug: "sinh-hoat-dau-nam-nganh-kinh-te-so-2026-2027",
    title: "Sinh hoạt đầu năm Ngành Kinh tế số – Năm học 2026–2027",
    category: "Sinh hoạt Ngành",
    status: "ended",
    date: "Thứ Sáu, 13/11/2026",
    time: "08:00 – 11:00",
    location:
      "Thư viện Lầu 3, Cơ sở 331 Đỗ Mười (An Phú Đông), ĐH Nguyễn Tất Thành",
    poster: "/images/su-kien/sinh-hoat-dau-nam-2026-2027.jpg",
    posterAlt:
      "Thông báo Sinh hoạt đầu năm Ngành Kinh tế số Năm học 2026-2027 tại NTTU",
    galleryImages: [
      {
        src: "/images/su-kien/sinh-hoat-dau-nam-2026-2027-recap.jpg",
        alt: "Hình ảnh Recap buổi Sinh hoạt đầu năm Ngành Kinh tế số 2026-2027",
      },
    ],
    postLinks: [
      {
        label: "Bài viết Thông báo (CLB NDEC)",
        url: "https://www.facebook.com/CLBKinhTeSoNTTU/posts/pfbid028Tp2NKuLqH5hR3KahcEHLjoT7AdxQGBhKRseGCS4L9x3Y3sqH4R93NsYFbqDsCyEl",
      },
      {
        label: "Bài viết Recap (CLB NDEC)",
        url: "https://www.facebook.com/CLBKinhTeSoNTTU/posts/pfbid02VPnqdBY6b8wecLEBMBwHKHL4r674Pc1hofxQ8DdK7kyp6e7ZSafm8uMhLN5qfCqel",
      },
    ],
    summary:
      "Ngành Kinh tế số – NTTU tổ chức buổi giao lưu giữa giảng viên và sinh viên khóa K25 & K26, định hướng học tập, nghiên cứu khoa học và nghề nghiệp.",
    description: [
      "Chương trình Sinh hoạt đầu năm Ngành Kinh tế số – Năm học 2026–2027 do Ngành Kinh tế số – Trường ĐH Nguyễn Tất Thành tổ chức, được CLB NDEC đăng tải thông báo và tổng kết (recap).",
      "Sự kiện là dịp gặp gỡ ấm cúng giữa đội ngũ giảng viên và sinh viên hai khóa K25, K26 tại Thư viện Lầu 3, Cơ sở 331 Đỗ Mười.",
      "Sinh viên được định hướng lộ trình học tập toàn khóa, phương pháp tham gia nghiên cứu khoa học và chuẩn bị hành trang nghề nghiệp trong lĩnh vực kinh tế số.",
    ],
    highlights: [
      "Giao lưu trực tiếp giữa giảng viên Ngành Kinh tế số và sinh viên K25, K26.",
      "Định hướng phương pháp học đại học và tham gia nghiên cứu khoa học.",
      "Giải đáp thắc mắc về lộ trình môn học và cơ hội nghề nghiệp tương lai.",
    ],
    speaker: "Giảng viên Ngành Kinh tế số – NTTU",
    capacity: "Sinh viên K25 & K26 Ngành Kinh tế số",
    schedule: [
      {
        time: "08:00 – 08:30",
        title: "Đón tiếp giảng viên & sinh viên K25, K26",
        description:
          "Ổn định chỗ ngồi tại Thư viện Lầu 3, Cơ sở 331 Đỗ Mười (An Phú Đông).",
      },
      {
        time: "08:30 – 10:00",
        title: "Định hướng học tập & Nghiên cứu khoa học",
        description:
          "Chia sẻ chương trình đào tạo, kỹ năng học tập và cơ hội nghiên cứu khoa học.",
      },
      {
        time: "10:00 – 11:00",
        title: "Giao lưu nghề nghiệp & Hỏi đáp",
        description:
          "Trao đổi trực tiếp cùng giảng viên và chụp ảnh lưu niệm.",
      },
    ],
  },
  {
    slug: "le-ky-niem-ngay-nha-giao-viet-nam-20-11-2026",
    title: "Lễ Kỷ niệm Chào mừng Ngày Nhà giáo Việt Nam 20/11 (Khoa QTKD)",
    category: "Lễ kỷ niệm",
    status: "ended",
    date: "Thứ Ba, 17/11/2026",
    time: "13:00 – 17:00",
    location:
      "Hội trường Lầu 9, Cơ sở An Phú Đông (331 QL1A, Q.12), ĐH Nguyễn Tất Thành",
    poster: "/images/su-kien/ngay-nha-giao-20-11-2026.jpg",
    posterAlt:
      "Poster Lễ Kỷ niệm Chào mừng Ngày Nhà giáo Việt Nam 20/11 Khoa Quản trị Kinh doanh NTTU",
    postLinks: [
      {
        label: "Xem bài viết trên Facebook CLB NDEC",
        url: "https://www.facebook.com/CLBKinhTeSoNTTU/posts/pfbid02mE2gFDMAKW2msaZ76Jso1PY9FJFdBNSjqmk6fuDzaVV8E69pPXXpweTjC1VE6dV9l",
      },
    ],
    summary:
      "Chương trình tri ân quý thầy cô Khoa Quản trị Kinh doanh nhân dịp Ngày Nhà giáo Việt Nam 20/11, được chia sẻ từ Ngành Kinh tế số – NTTU.",
    description: [
      "Lễ Kỷ niệm Chào mừng Ngày Nhà giáo Việt Nam 20/11 là hoạt động truyền thống đầy ý nghĩa nhằm gửi lời tri ân sâu sắc tới quý thầy cô Khoa Quản trị Kinh doanh – Trường ĐH Nguyễn Tất Thành.",
      "Chương trình diễn ra vào chiều Thứ Ba 17/11/2026 tại Hội trường Lầu 9, Cơ sở An Phú Đông (331 QL1A, Q.12) với nhiều tiết mục văn nghệ và khoảnh khắc gắn kết thầy trò.",
    ],
    highlights: [
      "Tri ân những đóng góp của đội ngũ giảng viên Khoa Quản trị Kinh doanh.",
      "Giao lưu văn nghệ và tôn vinh các tập thể, cá nhân tiêu biểu.",
    ],
    speaker: "Khoa Quản trị Kinh doanh – NTTU",
    capacity: "Giảng viên & Sinh viên Khoa QTKD",
    schedule: [
      {
        time: "13:00 – 13:30",
        title: "Đón tiếp đại biểu, thầy cô & sinh viên",
        description:
          "Check-in tại Hội trường Lầu 9, Cơ sở An Phú Đông (331 QL1A, Q.12).",
      },
      {
        time: "13:30 – 17:00",
        title: "Lễ Kỷ niệm & Tri ân Ngày Nhà giáo Việt Nam 20/11",
        description:
          "Văn nghệ chào mừng, phát biểu tri ân và trao hoa chúc mừng quý thầy cô.",
      },
    ],
  },
  {
    slug: "gala-chao-don-tan-sinh-vien-k26-nttu",
    title: "Gala Chào đón Tân sinh viên K26 NTTU",
    category: "Gala / Video Reel",
    status: "ended",
    date: "Năm học 2026 – 2027",
    time: "Đêm hội Gala",
    location: "Trường Đại học Nguyễn Tất Thành (NTTU)",
    posterAlt:
      "Video Reel Gala Chào đón Tân sinh viên K26 Trường Đại học Nguyễn Tất Thành",
    postLinks: [
      {
        label: "Xem Video Reel trên Facebook CLB NDEC",
        url: "https://www.facebook.com/reel/4194230484208872/",
      },
    ],
    summary:
      "Đêm hội Gala chào đón Tân sinh viên K26 Trường ĐH Nguyễn Tất Thành (#WelcomeFreshmen2026 #ChạmTriThứcMởTươngLai), đăng tải dạng video Reel.",
    description: [
      "Gala Chào đón Tân sinh viên K26 NTTU mang đến không khí bùng nổ, nhiệt huyết để chào mừng thế hệ sinh viên mới gia nhập đại gia đình Trường Đại học Nguyễn Tất Thành.",
      "Bài đăng trên fanpage CLB Kinh tế Số NDEC được thực hiện dưới dạng video Reel ghi lại những khoảnh khắc sôi động cùng thông điệp #WelcomeFreshmen2026 và #ChạmTriThứcMởTươngLai.",
    ],
    highlights: [
      "Chào đón Tân sinh viên K26 với chuỗi tiết mục nghệ thuật sôi động.",
      "Lan tỏa tinh thần năng động qua video Reel chính thức trên fanpage NDEC.",
    ],
    speaker: "Trường ĐH Nguyễn Tất Thành & CLB NDEC",
    capacity: "Tân sinh viên K26 NTTU",
    schedule: [
      {
        time: "Đêm hội Gala",
        title: "Chào đón Tân sinh viên K26 NTTU",
        description:
          "Theo dõi lại toàn bộ không khí đêm hội qua liên kết Facebook Reel chính thức.",
      },
    ],
  },
  {
    slug: "workshop-google-ai-aim-high-with-gemini-2026",
    title: "Workshop Google AI: Aim High With Gemini",
    category: "Workshop",
    status: "ended",
    date: "28/09/2026 – 29/09/2026",
    time: "Buổi 1: 13:00 (28/09) • Buổi 2: 18:30 (29/09)",
    location:
      "Buổi 1 Offline: Phòng L.404A, Cơ sở 331 Đỗ Mười • Buổi 2: Online",
    poster: "/images/su-kien/google-ai-aim-high-with-gemini-2026.jpg",
    posterAlt:
      "Poster phát động Workshop Google AI Aim High With Gemini của CLB NDEC và GSA Trainer Võ Ngọc Tường Vy",
    galleryImages: [
      {
        src: "/images/su-kien/google-ai-gemini-lich-trinh-2026.jpg",
        alt: "Lịch trình chi tiết 4 chủ đề Workshop Google AI Aim High With Gemini",
      },
      {
        src: "/images/su-kien/google-ai-gemini-recap-2026.jpg",
        alt: "Hình ảnh Recap Buổi 1 Workshop Google AI Aim High With Gemini",
      },
    ],
    postLinks: [
      {
        label: "Bài viết Phát động",
        url: "https://www.facebook.com/CLBKinhTeSoNTTU/posts/pfbid02p5Ndp41wsUhLk2dMdc2jvvXcKjWdBhy3rxdAcxpqbtxPDmPfuPUYG5QMXmwXZLMMl",
      },
      {
        label: "Bài viết Lịch trình",
        url: "https://www.facebook.com/CLBKinhTeSoNTTU/posts/pfbid02WLcdEA44UDPsVgeShdu5Eycy1hGbGo74QMRzFn6CSagjPYXdFZzCR1owZT6iD9Q6l",
      },
      {
        label: "Bài viết Recap Buổi 1",
        url: "https://www.facebook.com/CLBKinhTeSoNTTU/posts/pfbid02N5ctFFnYeDps3jScTGm1bcyqTJLja38KB25QJNVywP9TFHBBoYoMfS1kAdD6XjXxl",
      },
    ],
    summary:
      "CLB NDEC phối hợp cùng GSA Trainer Võ Ngọc Tường Vy tổ chức 2 buổi thực hành 4 chủ đề làm chủ Gemini trong học tập, Google Workspace, sáng tạo nội dung & tự động hóa, cấp chứng nhận theo topic.",
    description: [
      "Workshop Google AI: Aim High With Gemini được CLB NDEC phối hợp cùng GSA Trainer Võ Ngọc Tường Vy tổ chức trong 2 ngày 28/09 và 29/09/2026.",
      "Chương trình kết hợp hình thức học trực tiếp (Offline tại Phòng L.404A, Cơ sở 331 Đỗ Mười) và trực tuyến (Online), giúp sinh viên tiếp cận toàn diện hệ sinh thái Google AI.",
      "Người tham dự được hướng dẫn 4 chủ đề thực tiễn gồm ứng dụng Gemini trong học tập, tích hợp Google Workspace, sáng tạo nội dung và tự động hóa công việc, đồng thời nhận chứng nhận theo từng topic hoàn thành.",
    ],
    highlights: [
      "Thực hành trực tiếp cùng GSA Trainer Võ Ngọc Tường Vy.",
      "Bao gồm 4 chủ đề: Gemini học tập, Google Workspace, sáng tạo nội dung & tự động hóa.",
      "Cấp giấy chứng nhận tham gia theo từng topic cho sinh viên.",
    ],
    speaker: "GSA Trainer Võ Ngọc Tường Vy",
    capacity: "Sinh viên NTTU (Offline & Online)",
    schedule: [
      {
        time: "13:00 – 28/09/2026",
        title: "Buổi 1 (Offline tại Phòng L.404A, Cơ sở 331 Đỗ Mười)",
        description:
          "Thực hành trực tiếp làm chủ Gemini trong học tập và tích hợp Google Workspace.",
      },
      {
        time: "18:30 – 29/09/2026",
        title: "Buổi 2 (Online)",
        description:
          "Chuyên sâu sáng tạo nội dung, tự động hóa quy trình bằng Gemini và hoàn tất cấp chứng nhận theo topic.",
      },
    ],
  },
  {
    slug: "unihackfest-unitour-10-nttu-2026",
    title: "UniHackfest Unitour #10 x NTTU (thuộc UniHackfest 2026)",
    category: "Unitour / Giao lưu công nghệ",
    status: "ended",
    date: "Thứ Sáu, 18/09/2026",
    time: "11:00 – 12:30",
    location: "Phòng L601, Cơ sở 331 Đỗ Mười, ĐH Nguyễn Tất Thành",
    poster: "/images/su-kien/unihackfest-unitour-10-2026.jpg",
    posterAlt:
      "Banner thông báo UniHackfest Unitour #10 x NTTU của CLB NDEC, UniHackfest và Corelia Academy",
    galleryImages: [
      {
        src: "/images/su-kien/unihackfest-unitour-10-recap-1.jpg",
        alt: "Hình ảnh Recap UniHackfest Unitour #10 tại NTTU",
      },
      {
        src: "/images/su-kien/unihackfest-unitour-10-recap-2.jpg",
        alt: "Hình ảnh Recap Corelia Academy tại UniHackfest Unitour #10 x NTTU",
      },
    ],
    postLinks: [
      {
        label: "Bài viết Thông báo",
        url: "https://www.facebook.com/CLBKinhTeSoNTTU/posts/pfbid0cgDXnKkWxLAaBcEn9g5VniLnx16vdYhx5qnnVpLVwo9ck7jukZAUWQcCjBsZVbKUl",
      },
      {
        label: "Bài viết Recap UniHackfest",
        url: "https://www.facebook.com/CLBKinhTeSoNTTU/posts/pfbid0gPFYXNpkuur8rcF8dZTMcmfesrMYnK8DiAg4JV2nZPZ2vr8iALSwPcAWkTX77Cb2l",
      },
      {
        label: "Bài viết Recap Corelia",
        url: "https://www.facebook.com/CLBKinhTeSoNTTU/posts/pfbid045u6pM3Vomgx6BfEhbRpLW2rBoCCL9k9h6uyoHuBgBnQqYonYkuwLs7kxFr5Utp8l",
      },
    ],
    summary:
      "CLB NDEC phối hợp cùng UniHackfest và Corelia Academy chia sẻ chuyên sâu về AI, Web3, Blockchain, Digital Assets & Startup Product Building.",
    description: [
      "UniHackfest Unitour #10 x NTTU là điểm dừng chân thuộc chuỗi UniHackfest 2026, được CLB NDEC phối hợp cùng UniHackfest và Corelia Academy mang đến cho sinh viên NTTU.",
      "Trong khung giờ 11:00 – 12:30 ngày 18/09/2026 tại Phòng L601, Cơ sở 331 Đỗ Mười, các diễn giả đã chia sẻ kiến thức thực tế về AI, Web3, Blockchain, tài sản số (Digital Assets) và quy trình xây dựng sản phẩm khởi nghiệp (Startup Product Building).",
    ],
    highlights: [
      "Cập nhật xu hướng công nghệ mới: AI, Web3, Blockchain & Digital Assets.",
      "Tìm hiểu tư duy Startup Product Building từ đội ngũ UniHackfest & Corelia Academy.",
      "Giao lưu, kết nối cộng đồng sinh viên yêu thích công nghệ và hackathon.",
    ],
    speaker: "UniHackfest & Corelia Academy",
    capacity: "Sinh viên NTTU",
    schedule: [
      {
        time: "11:00 – 12:30",
        title: "Chia sẻ công nghệ AI, Web3, Blockchain & Startup Product",
        description:
          "Giao lưu trực tiếp cùng đại diện UniHackfest & Corelia Academy tại Phòng L601, Cơ sở 331 Đỗ Mười.",
      },
    ],
  },
  {
    slug: "hoi-nghi-dai-bieu-chi-doan-25dkts1a-2025-2026",
    title: "Hội nghị Đại biểu Chi đoàn 25DKTS1A Nhiệm kỳ I (2025 – 2026)",
    category: "Hoạt động Chi đoàn",
    status: "ended",
    date: "31/07/2026",
    time: "Trong ngày",
    location: "Trường Đại học Nguyễn Tất Thành (NTTU)",
    poster: "/images/su-kien/hoi-nghi-chi-doan-25dkts1a-2026.jpg",
    posterAlt:
      "Hình ảnh Hội nghị Đại biểu Chi đoàn 25DKTS1A Nhiệm kỳ I (2025 – 2026)",
    postLinks: [
      {
        label: "Xem bài viết trên Facebook CLB NDEC",
        url: "https://www.facebook.com/CLBKinhTeSoNTTU/posts/pfbid0w3TD6P5L7TyNj46u7h89j8pEbqwxyFMTAxJs3k9FnzipAjwo6b82Nq1fVxqrhpBel",
      },
    ],
    summary:
      "Tin hoạt động Chi đoàn Ngành Kinh tế số: Tổng kết công tác Đoàn và bầu Ban Chấp hành Chi đoàn 25DKTS1A nhiệm kỳ I.",
    description: [
      "Hội nghị Đại biểu Chi đoàn 25DKTS1A Nhiệm kỳ I (2025 – 2026) diễn ra vào ngày 31/07/2026 nhằm tổng kết kết quả công tác Đoàn và phong trào thanh niên trong giai đoạn vừa qua.",
      "Tại Hội nghị, tập thể Chi đoàn Ngành Kinh tế số đã tiến hành thảo luận phương hướng hoạt động và bầu ra Ban Chấp hành Chi đoàn 25DKTS1A nhiệm kỳ I.",
    ],
    highlights: [
      "Tổng kết hoạt động Đoàn của Chi đoàn 25DKTS1A.",
      "Bầu Ban Chấp hành Chi đoàn 25DKTS1A nhiệm kỳ I (2025 – 2026).",
    ],
    speaker: "Chi đoàn 25DKTS1A – Ngành Kinh tế số",
    capacity: "Đại biểu Chi đoàn 25DKTS1A",
    schedule: [
      {
        time: "31/07/2026",
        title: "Tổng kết công tác Đoàn & Bầu BCH Chi đoàn 25DKTS1A",
        description:
          "Báo cáo tổng kết và bầu Ban Chấp hành Chi đoàn 25DKTS1A nhiệm kỳ I.",
      },
    ],
  },
  {
    slug: "onchain-campus-2-ra-mat-clb-va-ky-ket-mou-hba-2026",
    title:
      "Onchain Campus #2: Cơ hội trong ngành Kinh tế số (Lễ ra mắt CLB & Ký kết MOU với HBA)",
    category: "Tọa đàm & Lễ ra mắt",
    status: "ended",
    date: "Thứ Sáu, 03/07/2026",
    time: "13:00 – 17:00",
    location:
      "Thư viện Lầu 3, Cơ sở An Phú Đông, Trường ĐH Nguyễn Tất Thành",
    poster: "/images/su-kien/onchain-campus-2-2026.jpg",
    posterAlt:
      "Poster sự kiện Onchain Campus #2 Cơ hội trong ngành Kinh tế số và Lễ ra mắt CLB NDEC",
    galleryImages: [
      {
        src: "/images/su-kien/onchain-campus-2-doi-lich-2026.jpg",
        alt: "Thông báo dời lịch sự kiện Onchain Campus #2 sang ngày 03/07/2026",
      },
    ],
    postLinks: [
      {
        label: "Thông báo chính thức",
        url: "https://www.facebook.com/CLBKinhTeSoNTTU/posts/pfbid02UEWypLcviRKC6n2jW3rbYsnSdiLhridqQLnfw2oFdpyd7zSXttQgcSnTn6fKg8Bql",
      },
      {
        label: "Thông báo dời lịch",
        url: "https://www.facebook.com/CLBKinhTeSoNTTU/posts/pfbid02m6Gx4pmAQbeYHRmfdD4VZgoqw2kZv8M9vBT1VjxPs7tLnuXEUyiBsCr2KLfaERZal",
      },
      {
        label: "Reel cảm ơn doanh nghiệp",
        url: "https://www.facebook.com/reel/1010516381570963/",
      },
    ],
    summary:
      "Khoa QTKD & CLB NDEC phối hợp cùng HBA và MEXC Ventures tổ chức Lễ ra mắt CLB NDEC, ký kết MOU với Chi hội Blockchain TP.HCM (HBA) và tọa đàm Blockchain, AI, nghề nghiệp Kinh tế số.",
    description: [
      "Onchain Campus #2: Cơ hội trong ngành Kinh tế số là dấu mốc đặc biệt của Câu lạc bộ NDEC khi kết hợp giữa Lễ ra mắt chính thức CLB và lễ ký kết biên bản ghi nhớ (MOU) cùng Chi hội Blockchain TP.HCM (HBA).",
      "Chương trình do Khoa Quản trị Kinh doanh và CLB NDEC phối hợp cùng HBA và MEXC Ventures tổ chức vào chiều Thứ Sáu 03/07/2026 tại Thư viện Lầu 3, Cơ sở An Phú Đông.",
      "Sinh viên tham dự được lắng nghe các phiên tọa đàm chuyên sâu về Blockchain, Trí tuệ nhân tạo (AI) và cơ hội phát triển nghề nghiệp trong ngành Kinh tế số.",
    ],
    highlights: [
      "Lễ ra mắt chính thức Câu lạc bộ Kinh tế Số NDEC.",
      "Ký kết MOU hợp tác giữa Khoa QTKD / CLB NDEC và Chi hội Blockchain TP.HCM (HBA).",
      "Tọa đàm chuyên đề Blockchain, AI & Nghề nghiệp Kinh tế số cùng MEXC Ventures.",
    ],
    speaker: "Khoa QTKD NTTU • CLB NDEC • HBA • MEXC Ventures",
    capacity: "Sinh viên & Đối tác doanh nghiệp",
    schedule: [
      {
        time: "13:00 – 14:30",
        title: "Lễ ra mắt CLB NDEC & Ký kết MOU với HBA",
        description:
          "Công bố ra mắt CLB Kinh tế Số NDEC và nghi thức ký kết hợp tác cùng Chi hội Blockchain TP.HCM.",
      },
      {
        time: "14:30 – 17:00",
        title: "Tọa đàm Blockchain, AI & Cơ hội nghề nghiệp Kinh tế số",
        description:
          "Chia sẻ từ các diễn giả doanh nghiệp, đại diện HBA và MEXC Ventures.",
      },
    ],
  },
  {
    slug: "ky-niem-15-nam-qtkd-talkshow-hoc-tap-suot-doi-ky-nguyen-ai-2026",
    title:
      "Lễ Kỷ niệm 15 năm thành lập Khoa QTKD & Talkshow “Học tập suốt đời để tồn tại trong kỷ nguyên AI”",
    category: "Lễ kỷ niệm & Talkshow",
    status: "ended",
    date: "06/06/2026",
    time: "13:00 – 17:00",
    location:
      "Hội trường Lầu 9, Cơ sở 331 An Phú Đông, ĐH Nguyễn Tất Thành",
    poster: "/images/su-kien/ky-niem-15-nam-qtkd-2026.jpg",
    posterAlt:
      "Poster Lễ Kỷ niệm 15 năm thành lập Khoa QTKD và Talkshow Học tập suốt đời để tồn tại trong kỷ nguyên AI",
    postLinks: [
      {
        label: "Xem bài viết từ Khoa QTKD NTTU",
        url: "https://www.facebook.com/KhoaQuantriKinhdoanh.NTTU/posts/pfbid0PRhrz9gU25KU2jnaznAsNzKjNWvctq67x9yFarV6woXegEeyFnkk3hUcPJUQNjWdl",
      },
    ],
    summary:
      "Chương trình Kỷ niệm 15 năm thành lập Khoa QTKD kết hợp Talkshow với diễn giả khách mời Nam Phương Oxford (chia sẻ lại từ Khoa Quản trị kinh doanh – NTTU).",
    description: [
      "Nhân dịp kỷ niệm 15 năm thành lập Khoa Quản trị Kinh doanh – Trường ĐH Nguyễn Tất Thành, chương trình mang đến không gian trang trọng nhìn lại hành trình phát triển cùng phần Talkshow truyền cảm hứng “Học tập suốt đời để tồn tại trong kỷ nguyên AI”.",
      "Với sự đồng hành của diễn giả khách mời Nam Phương Oxford, sinh viên được trang bị tư duy tự học, thích nghi liên tục trước làn sóng công nghệ AI.",
    ],
    highlights: [
      "Kỷ niệm dấu mốc 15 năm xây dựng và phát triển Khoa Quản trị Kinh doanh NTTU.",
      "Talkshow chuyên đề cùng diễn giả khách mời Nam Phương Oxford.",
    ],
    speaker: "Diễn giả khách mời Nam Phương Oxford",
    capacity: "Giảng viên, Cựu sinh viên & Sinh viên Khoa QTKD",
    schedule: [
      {
        time: "13:00 – 15:00",
        title: "Lễ Kỷ niệm 15 năm thành lập Khoa QTKD",
        description:
          "Nhìn lại chặng đường 15 năm và tri ân các thế hệ thầy cô, sinh viên.",
      },
      {
        time: "15:00 – 17:00",
        title: "Talkshow “Học tập suốt đời để tồn tại trong kỷ nguyên AI”",
        description:
          "Giao lưu và chia sẻ cùng diễn giả khách mời Nam Phương Oxford.",
      },
    ],
  },
  {
    slug: "sinh-hoat-chuyen-de-cardano-project-catalyst-2026",
    title:
      "Sinh hoạt Chuyên đề: Catalyst và hình thức cấp vốn – Khởi nghiệp trên mọi nền tảng Blockchain",
    category: "Sinh hoạt chuyên đề",
    status: "ended",
    date: "18/05/2026",
    time: "17:20 – 19:00",
    location: "Phòng L.612, ĐH Nguyễn Tất Thành (Cơ sở Q.12)",
    poster: "/images/su-kien/chuyen-de-cardano-catalyst-2026.jpg",
    posterAlt:
      "Poster Sinh hoạt Chuyên đề Catalyst và hình thức cấp vốn Khởi nghiệp trên nền tảng Blockchain",
    galleryImages: [
      {
        src: "/images/su-kien/chuyen-de-cardano-catalyst-recap-2026.jpg",
        alt: "Hình ảnh Recap ngày 20/05 buổi Sinh hoạt chuyên đề Cardano Project Catalyst",
      },
    ],
    postLinks: [
      {
        label: "Bài viết Thông báo",
        url: "https://www.facebook.com/CLBKinhTeSoNTTU/posts/pfbid05SriasiZ1sKHot4ca5MVqTioD7NgwChkF4a2D2GJSRkojjXLjGuNQjSDZ4TdaXbPl",
      },
      {
        label: "Bài viết Recap 20/05",
        url: "https://www.facebook.com/CLBKinhTeSoNTTU/posts/pfbid02KJKGQgQKbguM1Ku4v89ckMG2C9Jxw6x9ir8VcPrx2fa4H4wna7vK76AtrpxStdC1l",
      },
    ],
    summary:
      "CLB NDEC & Ngành Kinh tế số NTTU phối hợp cùng BBO TECH & Cardano Vietnam giúp sinh viên tìm hiểu Blockchain, Cardano và cơ chế gọi vốn cộng đồng Project Catalyst.",
    description: [
      "Buổi Sinh hoạt Chuyên đề diễn ra chiều 18/05/2026 tại Phòng L.612, Cơ sở Q.12, do CLB NDEC và Ngành Kinh tế số NTTU phối hợp cùng BBO TECH và Cardano Vietnam tổ chức.",
      "Sinh viên được giới thiệu nền tảng công nghệ Blockchain Cardano, cơ chế gọi vốn cộng đồng Project Catalyst và cách xây dựng đề xuất dự án khởi nghiệp trên nền tảng Web3.",
    ],
    highlights: [
      "Tìm hiểu kiến thức nền tảng về hệ sinh thái Blockchain & Cardano.",
      "Khám phá cơ chế gọi vốn cộng đồng Project Catalyst dành cho dự án khởi nghiệp.",
      "Giao lưu trực tiếp cùng chuyên gia từ BBO TECH và Cardano Vietnam.",
    ],
    speaker: "BBO TECH & Cardano Vietnam",
    capacity: "Sinh viên NTTU",
    schedule: [
      {
        time: "17:20 – 19:00",
        title: "Chuyên đề Blockchain Cardano & Gọi vốn Project Catalyst",
        description:
          "Chia sẻ kiến thức chuyên môn, giải đáp thắc mắc và định hướng viết đề xuất gọi vốn tại Phòng L.612.",
      },
    ],
  },
  {
    slug: "ndec-chinh-thuc-ra-mat-va-mo-dang-ky-thanh-vien-2026",
    title:
      "[THÔNG BÁO] NTTU Digital Economics Club (NDEC) Chính thức ra mắt & Mở đăng ký thành viên",
    category: "Công bố thành lập & Tuyển thành viên",
    status: "ended",
    date: "07/05/2026",
    time: "Bài đăng chính thức",
    location: "Trường Đại học Nguyễn Tất Thành (NTTU)",
    poster: "/images/su-kien/ndec-ra-mat-mo-dang-ky-2026.jpg",
    posterAlt:
      "Poster Thông báo NTTU Digital Economics Club NDEC chính thức ra mắt và mở đăng ký thành viên",
    postLinks: [
      {
        label: "Xem bài viết trên Facebook CLB NDEC",
        url: "https://www.facebook.com/CLBKinhTeSoNTTU/posts/pfbid02aoDxGqdH1U4pxnNYxrdxuW76Se6ZzgE5ANLRLeLeFetQqpU5C666UUsu4Mx4Pzxhl",
      },
    ],
    summary:
      "Công bố Quyết định thành lập số 813/QĐ-NTT, giới thiệu Ban Chủ nhiệm đầu tiên và chính thức mở form đăng ký thành viên Câu lạc bộ Kinh tế Số NDEC.",
    description: [
      "Ngày 07/05/2026, Câu lạc bộ Kinh tế Số Trường ĐH Nguyễn Tất Thành (NTTU Digital Economics Club – NDEC) chính thức công bố Quyết định thành lập số 813/QĐ-NTT.",
      "Bài thông báo giới thiệu Ban Chủ nhiệm đầu tiên của CLB, sứ mệnh kết nối sinh viên yêu thích kinh tế số và chính thức mở biểu mẫu đăng ký thành viên thế hệ đầu tiên.",
    ],
    highlights: [
      "Công bố Quyết định thành lập CLB số 813/QĐ-NTT.",
      "Ra mắt Ban Chủ nhiệm đầu tiên của CLB Kinh tế Số NDEC.",
      "Mở cổng đăng ký thành viên đồng hành cùng các hoạt động học thuật của CLB.",
    ],
    speaker: "Ban Chủ nhiệm CLB NDEC",
    capacity: "Sinh viên Trường ĐH Nguyễn Tất Thành",
    schedule: [
      {
        time: "07/05/2026",
        title: "Công bố Quyết định 813/QĐ-NTT & Mở đơn thành viên",
        description:
          "Chính thức ra mắt cộng đồng NDEC và tiếp nhận đăng ký thành viên mới.",
      },
    ],
  },
  {
    slug: "recap-ai-trong-marketing-va-nhu-cau-nha-tuyen-dung-2026",
    title:
      "[RECAP] Buổi chia sẻ chuyên đề: AI trong Marketing & Nhu cầu Nhà tuyển dụng",
    category: "Chia sẻ chuyên đề",
    status: "ended",
    date: "20/04/2026",
    time: "Bài đăng tổng kết 22/04",
    location: "Trường Đại học Nguyễn Tất Thành (NTTU)",
    poster: "/images/su-kien/recap-ai-trong-marketing-2026.jpg",
    posterAlt:
      "Hình ảnh Recap Buổi chia sẻ chuyên đề AI trong Marketing và Nhu cầu Nhà tuyển dụng",
    postLinks: [
      {
        label: "Xem bài viết Recap trên Facebook CLB NDEC",
        url: "https://www.facebook.com/CLBKinhTeSoNTTU/posts/pfbid02oESvKFtuxoMwS74RsMUSM1BnHgaQJkfnCM3YPWE1YDkWBVbQrXR5msPLCs8tVQ7Cl",
      },
    ],
    summary:
      "Khoa QTKD NTTU phối hợp cùng BBO Tech Solutions tổ chức buổi chia sẻ cho sinh viên năm nhất về xu hướng AI trong Marketing và yêu cầu tuyển dụng (CLB NDEC đăng recap).",
    description: [
      "Ngày 20/04/2026, Khoa Quản trị Kinh doanh NTTU cùng doanh nghiệp BBO Tech Solutions đã mang đến buổi chia sẻ chuyên đề thiết thực dành riêng cho các bạn sinh viên năm nhất.",
      "Diễn giả từ BBO Tech đã cập nhật những ứng dụng mới nhất của AI trong lĩnh vực Marketing hiện đại, đồng thời chia sẻ thẳng thắn về các kỹ năng mà nhà tuyển dụng đang tìm kiếm ở nhân sự trẻ.",
    ],
    highlights: [
      "Cập nhật bức tranh ứng dụng AI trong hoạt động Marketing thực tế.",
      "Hiểu rõ tiêu chí và kỹ năng nhà tuyển dụng mong đợi ở sinh viên năm nhất.",
    ],
    speaker: "Diễn giả từ BBO Tech Solutions",
    capacity: "Sinh viên năm nhất Khoa QTKD – NTTU",
    schedule: [
      {
        time: "20/04/2026",
        title: "Chia sẻ AI trong Marketing & Yêu cầu tuyển dụng",
        description:
          "Giao lưu trực tiếp giữa sinh viên năm nhất và đại diện BBO Tech Solutions.",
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
