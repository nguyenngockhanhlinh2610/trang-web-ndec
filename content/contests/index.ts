export type ContestStatus = "open" | "upcoming" | "ended";

export interface ContestTimelineItem {
  phase: string;
  date: string;
  title: string;
  description: string;
  isCurrent?: boolean;
}

export interface ContestPrize {
  rank: string;
  title: string;
  value: string;
  quantity: string;
  benefits: string[];
  featured?: boolean;
}

export interface ContestRuleGroup {
  title: string;
  items: string[];
}

export interface ClubContest {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  status: ContestStatus;
  season: string;
  totalPrize: string;
  registrationDeadline: string;
  teamSize: string;
  eligibility: string;
  location: string;
  organizer: string;
  banner: string;
  bannerAlt: string;
  summary: string;
  introduction: string[];
  objectives: string[];
  timeline: ContestTimelineItem[];
  prizes: ContestPrize[];
  rules: ContestRuleGroup[];
}

export const CLUB_CONTESTS: ClubContest[] = [
  {
    slug: "ndec-digital-economy-challenge-2026",
    title: "NDEC Digital Economy Challenge 2026",
    tagline: "Kiến tạo giải pháp chuyển đổi số cho doanh nghiệp Việt",
    category: "Kinh tế số & Giải quyết tình huống",
    status: "open",
    season: "Mùa giải 2026",
    totalPrize: "50.000.000 VNĐ",
    registrationDeadline: "30/12/2026",
    teamSize: "Đội 3 – 4 sinh viên",
    eligibility: "Sinh viên các trường Đại học, Cao đẳng trên toàn quốc",
    location: "Vòng loại Online & Chung kết tại Hội trường lớn B2",
    organizer: "Câu lạc bộ Kinh tế Số NDEC",
    banner: "/images/cuoc-thi/ndec-digital-economy-challenge-2026.jpg",
    bannerAlt:
      "Banner cuộc thi NDEC Digital Economy Challenge 2026 với chủ đề chuyển đổi số doanh nghiệp",
    summary:
      "Cuộc thi học thuật thường niên lớn nhất của CLB NDEC, nơi các đội thi phân tích bài toán thực tiễn từ doanh nghiệp và đề xuất chiến lược kinh tế số khả thi.",
    introduction: [
      "NDEC Digital Economy Challenge 2026 là sân chơi học thuật chuyên sâu dành cho sinh viên yêu thích lĩnh vực kinh tế số, thương mại điện tử, chiến lược kinh doanh và chuyển đổi số.",
      "Trong mùa giải năm nay, các đội thi sẽ tiếp cận đề bài thực tế do doanh nghiệp đối tác đặt hàng, từ đó nghiên cứu thị trường, phân tích dữ liệu vận hành và xây dựng lộ trình chuyển đổi số toàn diện.",
      "Xuyên suốt 3 vòng thi, thí sinh có cơ hội làm việc cùng đội ngũ cố vấn (Mentor) là các quản lý cấp cao, chuyên gia công nghệ và đại diện doanh nghiệp để hoàn thiện tư duy chiến lược lẫn kỹ năng thuyết trình.",
    ],
    objectives: [
      "Ứng dụng kiến thức kinh tế số và phân tích dữ liệu vào tình huống kinh doanh thực tế.",
      "Rèn luyện tư duy phản biện, làm việc nhóm và kỹ năng bảo vệ đề án trước Hội đồng Giám khảo.",
      "Kết nối trực tiếp với mạng lưới doanh nghiệp đối tác và mở rộng cơ hội thực tập, việc làm.",
      "Nhận giấy chứng nhận tham gia và thành tích chính thức từ Câu lạc bộ NDEC.",
    ],
    timeline: [
      {
        phase: "Vòng 0",
        date: "01/12/2026 – 30/12/2026",
        title: "Mở đơn đăng ký & Phổ biến đề bài",
        description:
          "Các đội thi đăng ký trực tuyến, xác nhận danh sách thành viên và tham dự buổi Information Day giải đáp đề thi.",
        isCurrent: true,
      },
      {
        phase: "Vòng 1",
        date: "02/01/2027 – 12/01/2027",
        title: "Vòng Sơ loại: Giải đề án trực tuyến",
        description:
          "Các đội nộp bản đề xuất chiến lược chuyển đổi số (tối đa 15 trang slide). Ban Giám khảo chọn ra Top 12 đội xuất sắc nhất.",
      },
      {
        phase: "Vòng 2",
        date: "16/01/2027 – 28/01/2027",
        title: "Vòng Bán kết: Mentoring & Thuyết trình chuyên sâu",
        description:
          "Top 12 được ghép cặp cùng Mentor doanh nghiệp để hoàn thiện mô hình tài chính, kế hoạch triển khai và thi vấn đáp chọn Top 5.",
      },
      {
        phase: "Vòng 3",
        date: "07/02/2027",
        title: "Đêm Chung kết & Trao giải",
        description:
          "Top 5 tranh tài trực tiếp trên sân khấu lớn qua 2 phần thi: Thuyết trình giải pháp và Phản biện trực tiếp cùng Ban Giám khảo.",
      },
    ],
    prizes: [
      {
        rank: "Giải Nhất",
        title: "Quán quân Digital Economy Challenge",
        value: "20.000.000 VNĐ",
        quantity: "01 giải",
        featured: true,
        benefits: [
          "Hiện kim 20.000.000 VNĐ kèm Cúp vô địch và Giấy chứng nhận",
          "Suất ưu tiên phỏng vấn thực tập tại doanh nghiệp đối tác",
          "Học bổng khóa đào tạo Phân tích Dữ liệu Kinh doanh",
        ],
      },
      {
        rank: "Giải Nhì",
        title: "Á quân cuộc thi",
        value: "12.000.000 VNĐ",
        quantity: "01 giải",
        benefits: [
          "Hiện kim 12.000.000 VNĐ kèm Kỷ niệm chương và Giấy chứng nhận",
          "Buổi cố vấn nghề nghiệp 1-1 cùng Ban Giám khảo",
          "Gói tài liệu chuyên sâu về Kinh tế Số",
        ],
      },
      {
        rank: "Giải Ba",
        title: "Giải Ba chung cuộc",
        value: "8.000.000 VNĐ",
        quantity: "01 giải",
        benefits: [
          "Hiện kim 8.000.000 VNĐ kèm Kỷ niệm chương và Giấy chứng nhận",
          "Quà tặng từ nhà tài trợ và CLB NDEC",
        ],
      },
      {
        rank: "Giải Phụ",
        title: "Giải Khuyến khích & Đội thi Ấn tượng",
        value: "10.000.000 VNĐ",
        quantity: "02 giải (5.000.000 VNĐ/giải)",
        benefits: [
          "Dành cho 02 đội Top 5 còn lại và đội có phần thuyết trình được yêu thích nhất",
          "Giấy chứng nhận thành tích và quà tặng từ Ban Tổ chức",
        ],
      },
    ],
    rules: [
      {
        title: "Đối tượng & Hình thức đội thi",
        items: [
          "Sinh viên đang theo học tại các trường Đại học, Cao đẳng trên toàn quốc (không giới hạn chuyên ngành).",
          "Mỗi đội gồm 3 đến 4 thành viên; mỗi thí sinh chỉ được đăng ký tham gia tối đa 01 đội thi.",
          "Thành viên Ban Tổ chức trực tiếp ra đề không được phép tham gia dự thi nhằm đảm bảo tính công bằng.",
        ],
      },
      {
        title: "Quy định nộp bài & Bản quyền",
        items: [
          "Bài dự thi phải là sản phẩm trí tuệ của đội, chưa từng đạt giải tại các cuộc thi khác.",
          "Bài nộp Vòng 1 định dạng PDF, dung lượng tối đa 20MB, nộp đúng hạn trước 23:59 ngày 12/01/2027.",
          "Mọi hành vi sao chép, đạo văn hoặc gian lận số liệu sẽ bị hủy kết quả ngay lập tức.",
        ],
      },
      {
        title: "Tiêu chí chấm điểm",
        items: [
          "Tính sáng tạo và mức độ phù hợp với bối cảnh chuyển đổi số (25%).",
          "Chiều sâu phân tích dữ liệu, thị trường và mô hình tài chính (30%).",
          "Tính khả thi và lộ trình triển khai thực tế tại doanh nghiệp (25%).",
          "Kỹ năng trình bày, trực quan hóa và phản biện trước Hội đồng (20%).",
        ],
      },
    ],
  },
  {
    slug: "fintech-innovation-hackathon-2026",
    title: "FinTech Innovation Hackathon 2026",
    tagline: "36 giờ kiến tạo nguyên mẫu sản phẩm tài chính số đột phá",
    category: "Hackathon & Sản phẩm số",
    status: "upcoming",
    season: "Mùa giải 2026 – 2027",
    totalPrize: "35.000.000 VNĐ",
    registrationDeadline: "15/01/2027",
    teamSize: "Đội 3 – 5 sinh viên",
    eligibility: "Sinh viên khối ngành Kinh tế, Tài chính, CNTT và Thiết kế",
    location: "Không gian Sáng tạo Innovation Hub",
    organizer: "CLB NDEC & Đối tác Công nghệ Tài chính",
    banner: "/images/cuoc-thi/fintech-innovation-hackathon-2026.jpg",
    bannerAlt:
      "Banner cuộc thi FinTech Innovation Hackathon 2026 của Câu lạc bộ NDEC",
    summary:
      "Đấu trường lập trình và thiết kế sản phẩm trong 36 giờ liên tục nhằm giải quyết các bài toán thanh toán thông minh, quản lý tài chính cá nhân và ngân hàng mở.",
    introduction: [
      "FinTech Innovation Hackathon 2026 khuyến khích sự kết hợp đa ngành giữa sinh viên công nghệ, thiết kế giao diện (UI/UX) và kinh tế – tài chính để tạo ra những nguyên mẫu sản phẩm số có giá trị ứng dụng cao.",
      "Trong 36 giờ tăng tốc, các đội thi sẽ biến ý tưởng thành sản phẩm mẫu (Prototype/MVP) hoàn chỉnh dưới sự đồng hành xuyên suốt của các kỹ sư phần mềm và chuyên gia sản phẩm Fintech.",
      "Đây là cơ hội lý tưởng để sinh viên trải nghiệm quy trình phát triển sản phẩm tốc độ cao và gọi vốn thử nghiệm trước hội đồng chuyên môn.",
    ],
    objectives: [
      "Thúc đẩy tư duy sáng tạo sản phẩm số kết hợp giữa công nghệ và mô hình kinh doanh tài chính.",
      "Xây dựng được nguyên mẫu (Prototype hoặc MVP) chạy thử trực tiếp ngay tại cuộc thi.",
      "Cọ xát với các tiêu chuẩn bảo mật, trải nghiệm người dùng và tăng trưởng sản phẩm Fintech.",
    ],
    timeline: [
      {
        phase: "Giai đoạn 1",
        date: "20/12/2026 – 15/01/2027",
        title: "Mở đăng ký & Ghép đội liên ngành",
        description:
          "Tiếp nhận đăng ký theo đội hoặc cá nhân cần ghép nhóm; công bố chủ đề nhánh và tài liệu API mẫu.",
        isCurrent: true,
      },
      {
        phase: "Giai đoạn 2",
        date: "18/01/2027 – 22/01/2027",
        title: "Sàng lọc ý tưởng (Idea Screening)",
        description:
          "Các đội gửi bản mô tả ý tưởng 2 trang; Ban Chuyên môn tuyển chọn 15 đội chính thức bước vào Hackathon.",
      },
      {
        phase: "Giai đoạn 3",
        date: "30/01/2027 – 31/01/2027",
        title: "36 Giờ Hackathon Thực chiến",
        description:
          "Xây dựng sản phẩm liên tục tại Innovation Hub cùng 3 phiên kiểm tra tiến độ (Checkpoint) với Mentor kỹ thuật.",
      },
      {
        phase: "Giai đoạn 4",
        date: "Chiều 31/01/2027",
        title: "Demo Day & Trao giải",
        description:
          "Trình diễn trực tiếp sản phẩm mẫu (5 phút demo + 5 phút hỏi đáp) và vinh danh các đội chiến thắng.",
      },
    ],
    prizes: [
      {
        rank: "Giải Nhất",
        title: "Best FinTech Product",
        value: "15.000.000 VNĐ",
        quantity: "01 giải",
        featured: true,
        benefits: [
          "Hiện kim 15.000.000 VNĐ kèm Cúp và Giấy chứng nhận",
          "Gói hạ tầng Cloud trị giá 10.000.000 VNĐ hỗ trợ phát triển sản phẩm",
          "Cơ hội ươm tạo dự án cùng đối tác Fintech",
        ],
      },
      {
        rank: "Giải Nhì",
        title: "Giải Nhì Hackathon",
        value: "10.000.000 VNĐ",
        quantity: "01 giải",
        benefits: [
          "Hiện kim 10.000.000 VNĐ kèm Giấy chứng nhận",
          "Quà tặng công nghệ từ nhà tài trợ",
        ],
      },
      {
        rank: "Giải Ba",
        title: "Giải Ba Hackathon",
        value: "6.000.000 VNĐ",
        quantity: "01 giải",
        benefits: [
          "Hiện kim 6.000.000 VNĐ kèm Giấy chứng nhận",
          "Bộ quà tặng lưu niệm CLB NDEC",
        ],
      },
      {
        rank: "Giải Chuyên đề",
        title: "Thiết kế UI/UX Xuất sắc nhất",
        value: "4.000.000 VNĐ",
        quantity: "01 giải",
        benefits: [
          "Hiện kim 4.000.000 VNĐ dành cho sản phẩm có trải nghiệm người dùng tốt nhất",
          "Giấy chứng nhận từ Ban Tổ chức",
        ],
      },
    ],
    rules: [
      {
        title: "Cơ cấu đội thi khuyến nghị",
        items: [
          "Mỗi đội gồm 3 – 5 thành viên, khuyến khích có đủ vai trò: Kinh doanh, Thiết kế và Lập trình.",
          "Tất cả thành viên cần có mặt đầy đủ trong lễ khai mạc và phiên Demo Day.",
        ],
      },
      {
        title: "Quy định kỹ thuật trong 36 giờ",
        items: [
          "Mã nguồn và thiết kế sản phẩm phải được xây dựng mới trong thời gian diễn ra Hackathon.",
          "Được phép sử dụng các thư viện mã nguồn mở và API công khai theo danh mục Ban Tổ chức cho phép.",
          "Đội thi phải đẩy mã nguồn hoặc link prototype lên hệ thống nộp bài trước thời điểm đóng cổng.",
        ],
      },
      {
        title: "Tiêu chí đánh giá sản phẩm",
        items: [
          "Mức độ hoàn thiện của nguyên mẫu sản phẩm (35%).",
          "Giá trị giải quyết bài toán người dùng và mô hình kinh doanh (30%).",
          "Trải nghiệm giao diện (UI/UX) và tính sáng tạo công nghệ (20%).",
          "Khả năng trình diễn và trả lời câu hỏi tại Demo Day (15%).",
        ],
      },
    ],
  },
  {
    slug: "data-analytics-case-2026",
    title: "NDEC Data Analytics Case Competition 2026",
    tagline: "Khai phá dữ liệu – Dẫn lối quyết định kinh doanh thông minh",
    category: "Phân tích dữ liệu kinh doanh",
    status: "ended",
    season: "Mùa giải 2026",
    totalPrize: "25.000.000 VNĐ",
    registrationDeadline: "10/10/2026",
    teamSize: "Đội 2 – 3 sinh viên",
    eligibility: "Sinh viên quan tâm đến Data Analytics và Business Intelligence",
    location: "Hội trường C1, Khu giảng đường Trung tâm",
    organizer: "Ban Chuyên môn CLB NDEC",
    banner: "/images/cuoc-thi/data-analytics-case-2026.jpg",
    bannerAlt:
      "Banner cuộc thi NDEC Data Analytics Case Competition 2026 về phân tích dữ liệu kinh doanh",
    summary:
      "Cuộc thi phân tích bộ dữ liệu thương mại điện tử thực tế giúp sinh viên thể hiện năng lực xử lý dữ liệu, trực quan hóa dashboard và đề xuất tăng trưởng.",
    introduction: [
      "NDEC Data Analytics Case Competition 2026 đã thu hút hơn 85 đội thi đăng ký tranh tài với bộ dữ liệu hơn 150.000 giao dịch bán lẻ trực tuyến.",
      "Thí sinh sử dụng SQL, Python, Power BI hoặc Tableau để phát hiện xu hướng hành vi khách hàng, tối ưu tỷ lệ giữ chân và xây dựng dashboard báo cáo trực quan cho ban lãnh đạo.",
      "Mùa giải 2026 đã khép lại thành công tốt đẹp với 05 đề án xuất sắc nhất được vinh danh và chia sẻ làm tài liệu học tập cho cộng đồng sinh viên NDEC.",
    ],
    objectives: [
      "Nâng cao kỹ năng làm sạch, phân tích và kể chuyện bằng dữ liệu (Data Storytelling).",
      "Thực hành xây dựng dashboard chuẩn doanh nghiệp phục vụ ra quyết định kinh doanh.",
      "Tạo tiền đề cho sinh viên theo đuổi lộ trình nghề nghiệp Data Analyst / BI Analyst.",
    ],
    timeline: [
      {
        phase: "Vòng 1",
        date: "20/09/2026 – 10/10/2026",
        title: "Đăng ký & Tiếp nhận bộ dữ liệu mẫu",
        description:
          "Các đội đăng ký tham gia và tham dự buổi hướng dẫn đọc hiểu cấu trúc dữ liệu thương mại điện tử.",
      },
      {
        phase: "Vòng 2",
        date: "12/10/2026 – 22/10/2026",
        title: "Phân tích dữ liệu & Xây dựng Dashboard",
        description:
          "Các đội hoàn thiện báo cáo phân tích và file dashboard tương tác nộp cho Hội đồng chuyên môn.",
      },
      {
        phase: "Vòng 3",
        date: "01/11/2026",
        title: "Chung kết Thuyết trình & Vinh danh",
        description:
          "Top 5 đội thi trình bày phát hiện từ dữ liệu, đề xuất giải pháp tăng trưởng và nhận giải thưởng.",
      },
    ],
    prizes: [
      {
        rank: "Giải Nhất",
        title: "Quán quân Data Analytics 2026",
        value: "12.000.000 VNĐ",
        quantity: "01 giải",
        featured: true,
        benefits: [
          "Hiện kim 12.000.000 VNĐ kèm Cúp và Giấy chứng nhận",
          "Học bổng khóa học Business Intelligence chuyên sâu",
        ],
      },
      {
        rank: "Giải Nhì",
        title: "Giải Nhì chung cuộc",
        value: "7.000.000 VNĐ",
        quantity: "01 giải",
        benefits: [
          "Hiện kim 7.000.000 VNĐ kèm Giấy chứng nhận",
          "Quà tặng từ nhà tài trợ chuyên môn",
        ],
      },
      {
        rank: "Giải Ba",
        title: "Giải Ba chung cuộc",
        value: "4.000.000 VNĐ",
        quantity: "01 giải",
        benefits: [
          "Hiện kim 4.000.000 VNĐ kèm Giấy chứng nhận",
        ],
      },
      {
        rank: "Giải Phụ",
        title: "Dashboard Trực quan Ấn tượng",
        value: "2.000.000 VNĐ",
        quantity: "01 giải",
        benefits: [
          "Hiện kim 2.000.000 VNĐ và Giấy chứng nhận từ Ban Tổ chức",
        ],
      },
    ],
    rules: [
      {
        title: "Quy định về công cụ & dữ liệu",
        items: [
          "Đội thi được tự do sử dụng Excel, SQL, Python, R, Power BI hoặc Tableau.",
          "Chỉ sử dụng bộ dữ liệu do Ban Tổ chức cung cấp và các nguồn dữ liệu công khai có trích dẫn rõ ràng.",
        ],
      },
      {
        title: "Tiêu chí đánh giá",
        items: [
          "Độ chính xác trong xử lý và mô hình hóa dữ liệu (35%).",
          "Chất lượng góc nhìn (Insight) và khuyến nghị kinh doanh (35%).",
          "Tính thẩm mỹ, trực quan của Dashboard và kỹ năng thuyết trình (30%).",
        ],
      },
    ],
  },
];

export function getAllContests(): ClubContest[] {
  return CLUB_CONTESTS;
}

export function getContestBySlug(slug: string): ClubContest | undefined {
  return CLUB_CONTESTS.find((contest) => contest.slug === slug);
}
