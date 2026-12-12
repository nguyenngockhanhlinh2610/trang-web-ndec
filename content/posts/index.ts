export type NewsCategory =
  | "Hoạt động CLB"
  | "Tuyển thành viên"
  | "Chia sẻ kiến thức"
  | "Cuộc thi & Học thuật";

export interface NewsPost {
  slug: string;
  title: string;
  category: NewsCategory;
  publishedAt: string;
  readTime: string;
  author: string;
  authorRole: string;
  coverImage: string;
  coverAlt: string;
  featured?: boolean;
  summary: string;
  highlights: string[];
  content: string[];
  tags: string[];
  facebookPermalink?: string;
}

export const NEWS_CATEGORIES: NewsCategory[] = [
  "Hoạt động CLB",
  "Tuyển thành viên",
  "Chia sẻ kiến thức",
  "Cuộc thi & Học thuật",
];

export const NEWS_POSTS: NewsPost[] = [
  {
    slug: "onchain-campus-2-co-hoi-trong-nganh-kinh-te-so-le-ra-mat-clb-va-ky-ket-mou-hba",
    title:
      "Onchain Campus #2: Cơ hội trong ngành Kinh tế số (Lễ ra mắt CLB & Ký kết MOU với HBA)",
    category: "Hoạt động CLB",
    publishedAt: "03/07/2026",
    readTime: "4 phút đọc",
    author: "Khoa QTKD & CLB NDEC",
    authorRole: "CLB NDEC x HBA x MEXC Ventures",
    coverImage: "/images/tin-tuc/onchain-campus-2-chinh-thuc.jpg",
    coverAlt:
      "Poster sự kiện Onchain Campus #2: Cơ hội trong ngành Kinh tế số - Lễ ra mắt CLB NDEC và Ký kết MOU với HBA",
    summary:
      "13:00 – 17:00, Thứ Sáu 03/07/2026 tại Thư viện Lầu 3, Cơ sở An Phú Đông. Gồm Lễ ra mắt CLB NDEC, ký kết MOU với Chi hội Blockchain TP.HCM (HBA) và tọa đàm Blockchain, AI, nghề nghiệp Kinh tế số.",
    highlights: [
      "Thời gian tổ chức (theo lịch cập nhật): 13:00 – 17:00, Thứ Sáu 03/07/2026.",
      "Địa điểm: Thư viện Lầu 3, Cơ sở An Phú Đông, Trường Đại học Nguyễn Tất Thành.",
      "Lễ ra mắt CLB NDEC và ký kết hợp tác (MOU) với Chi hội Blockchain TP.HCM (HBA).",
      "Tọa đàm chuyên đề về Blockchain, AI và cơ hội nghề nghiệp trong ngành Kinh tế số cùng HBA & MEXC Ventures.",
    ],
    content: [
      "Chương trình Onchain Campus #2 với chủ đề 'Cơ hội trong ngành Kinh tế số' được phối hợp tổ chức bởi Khoa Quản trị Kinh doanh (QTKD), Câu lạc bộ Kinh tế Số NDEC cùng Chi hội Blockchain TP.HCM (HBA) và MEXC Ventures.",
      "Theo thông báo điều chỉnh lịch mới nhất, sự kiện diễn ra vào khung giờ 13:00 – 17:00, Thứ Sáu ngày 03/07/2026 tại Thư viện Lầu 3, Cơ sở An Phú Đông.",
      "Điểm nhấn của chương trình là Lễ ra mắt chính thức CLB NDEC và nghi thức ký kết Biên bản ghi nhớ hợp tác (MOU) với Chi hội Blockchain TP.HCM (HBA), mở ra nhiều cơ hội kết nối học thuật, thực tập và dự án thực tế cho sinh viên.",
      "Bên cạnh đó, phiên tọa đàm chuyên sâu mang đến góc nhìn cập nhật về ứng dụng Blockchain, trí tuệ nhân tạo (AI) và lộ trình phát triển nghề nghiệp trong hệ sinh thái Kinh tế số.",
      "Sau chương trình, CLB NDEC cũng đã gửi lời tri ân tới các đơn vị doanh nghiệp và diễn giả đồng hành thông qua video tổng kết trên Fanpage chính thức.",
    ],
    tags: [
      "Onchain Campus #2",
      "Lễ ra mắt CLB",
      "MOU HBA",
      "Blockchain & AI",
      "MEXC Ventures",
    ],
    facebookPermalink:
      "https://www.facebook.com/CLBKinhTeSoNTTU/posts/pfbid02m6Gx4pmAQbeYHRmfdD4VZgoqw2kZv8M9vBT1VjxPs7tLnuXEUyiBsCr2KLfaERZal",
  },
  {
    slug: "nttu-digital-economics-club-ndec-chinh-thuc-ra-mat-va-mo-dang-ky-thanh-vien",
    title:
      "[THÔNG BÁO] NTTU Digital Economics Club (NDEC) Chính thức ra mắt & Mở đăng ký thành viên",
    category: "Tuyển thành viên",
    publishedAt: "07/05/2026",
    readTime: "3 phút đọc",
    author: "Ban Chủ nhiệm CLB NDEC",
    authorRole: "NTTU Digital Economics Club",
    coverImage: "/images/tin-tuc/ra-mat-clb-ndec.jpg",
    coverAlt:
      "Thông báo chính thức ra mắt NTTU Digital Economics Club (NDEC) và mở đăng ký thành viên",
    featured: true,
    summary:
      "Công bố Quyết định thành lập số 813/QĐ-NTT, giới thiệu Ban Chủ nhiệm đầu tiên và mở form đăng ký thành viên.",
    highlights: [
      "Công bố chính thức Quyết định thành lập CLB Kinh tế Số NTTU số 813/QĐ-NTT.",
      "Ra mắt Ban Chủ nhiệm đầu tiên đồng hành cùng sinh viên trong nhiệm kỳ mới.",
      "Mở form đăng ký thành viên dành cho sinh viên yêu thích kinh tế số và công nghệ.",
    ],
    content: [
      "Câu lạc bộ Kinh tế Số Trường Đại học Nguyễn Tất Thành – NTTU Digital Economics Club (NDEC) chính thức ra mắt theo Quyết định thành lập số 813/QĐ-NTT, đánh dấu bước khởi đầu cho một sân chơi học thuật và thực hành chuyên sâu về kinh tế số dành cho sinh viên.",
      "Tại bài công bố ra mắt (được ghim trong mục Đáng chú ý trên Fanpage chính thức của CLB), NDEC trân trọng giới thiệu Ban Chủ nhiệm đầu tiên – những gương mặt tiên phong kết nối tri thức chuyên môn, hoạt động nghiên cứu và trải nghiệm doanh nghiệp.",
      "Song song với sự kiện ra mắt, CLB chính thức mở form đăng ký thành viên để chào đón những bạn sinh viên năng động, đam mê chuyển đổi số, phân tích dữ liệu, thương mại điện tử và đổi mới sáng tạo cùng gia nhập đại gia đình NDEC.",
    ],
    tags: [
      "Ra mắt CLB",
      "813/QĐ-NTT",
      "Tuyển thành viên",
      "NTTU",
      "NDEC",
    ],
    facebookPermalink:
      "https://www.facebook.com/CLBKinhTeSoNTTU/posts/pfbid02aoDxGqdH1U4pxnNYxrdxuW76Se6ZzgE5ANLRLeLeFetQqpU5C666UUsu4Mx4Pzxhl",
  },
  {
    slug: "ndec-khoi-dong-chuoi-chuyen-de-ai-va-du-lieu-2026",
    title:
      "NDEC khởi động chuỗi chuyên đề AI & Dữ liệu cho sinh viên năm 2026",
    category: "Hoạt động CLB",
    publishedAt: "08/12/2026",
    readTime: "4 phút đọc",
    author: "Ban Chuyên môn NDEC",
    authorRole: "Câu lạc bộ Kinh tế Số NDEC",
    coverImage: "/images/tin-tuc/ai-du-lieu-2026.svg",
    coverAlt:
      "Minh họa chuỗi chuyên đề AI và Dữ liệu cho sinh viên của CLB NDEC năm 2026",
    summary:
      "Chuỗi workshop thực hành giúp thành viên tiếp cận phân tích dữ liệu thương mại điện tử và ứng dụng AI trong quản trị.",
    highlights: [
      "3 buổi thực hành trực tiếp trên bộ dữ liệu thương mại điện tử thực tế.",
      "Hướng dẫn sử dụng công cụ AI hỗ trợ làm sạch dữ liệu và trực quan hóa báo cáo.",
      "Cơ hội trao đổi 1-1 cùng diễn giả và mentor đang làm việc trong ngành Data.",
    ],
    content: [
      "Trong bối cảnh chuyển đổi số diễn ra mạnh mẽ ở mọi lĩnh vực, năng lực đọc hiểu dữ liệu và ứng dụng trí tuệ nhân tạo (AI) đang trở thành lợi thế cạnh tranh quan trọng đối với sinh viên khối ngành kinh tế, quản trị và công nghệ.",
      "Nhằm giúp thành viên CLB NDEC cũng như các bạn sinh viên yêu thích kinh tế số tiếp cận kiến thức một cách bài bản, Ban Chuyên môn chính thức khởi động chuỗi chuyên đề 'AI & Dữ liệu trong Kinh tế Số 2026' kéo dài trong tháng 12.",
      "Khác với các buổi chia sẻ lý thuyết thuần túy, mỗi chuyên đề được thiết kế theo mô hình 30% nền tảng tư duy và 70% thực hành trực tiếp. Người tham gia sẽ cùng xử lý bộ dữ liệu hành vi khách hàng, xây dựng dashboard theo dõi chỉ số tăng trưởng và ứng dụng AI để rút ngắn thời gian tổng hợp báo cáo.",
      "Bên cạnh kiến thức chuyên môn, chuỗi hoạt động còn là dịp để các thành viên Gen 8 làm quen với phương pháp làm việc nhóm theo dự án, chuẩn bị hành trang vững chắc cho các cuộc thi học thuật và kỳ thực tập sắp tới.",
    ],
    tags: ["AI & Dữ liệu", "Workshop", "Kinh tế số", "Ban Chuyên môn"],
  },
  {
    slug: "mo-don-tuyen-thanh-vien-gen-8-ndec",
    title: "Mở đơn tuyển thành viên Gen 8 cho 3 ban chuyên môn tại NDEC",
    category: "Tuyển thành viên",
    publishedAt: "02/12/2026",
    readTime: "3 phút đọc",
    author: "Ban Nhân sự & Truyền thông",
    authorRole: "Câu lạc bộ Kinh tế Số NDEC",
    coverImage: "/images/tin-tuc/tuyen-thanh-vien-gen-8.svg",
    coverAlt:
      "Thông báo tuyển thành viên Gen 8 cho 3 ban chuyên môn tại CLB NDEC",
    summary:
      "Cơ hội gia nhập Ban Chuyên môn, Ban Truyền thông và Ban Sự kiện dành cho sinh viên yêu thích kinh tế số.",
    highlights: [
      "Mở đơn dành cho sinh viên toàn trường yêu thích kinh tế số, công nghệ và sáng tạo.",
      "Quy trình 3 vòng tinh gọn: Nộp đơn trực tuyến, Làm bài đánh giá nhỏ và Phỏng vấn kết nối.",
      "Trải nghiệm tổ chức sự kiện quy mô lớn, xây dựng nội dung số và nghiên cứu chuyên đề.",
    ],
    content: [
      "Sau thành công của các thế hệ thành viên đi trước, Câu lạc bộ Kinh tế Số NDEC chính thức mở cổng đăng ký tuyển thành viên Gen 8 – tìm kiếm những mảnh ghép nhiệt huyết, chủ động và sẵn sàng học hỏi.",
      "Trong đợt tuyển quân lần này, NDEC mở rộng cơ hội ở cả 3 ban nòng cốt: Ban Chuyên môn (nghiên cứu xu hướng kinh tế số, thiết kế nội dung học thuật), Ban Truyền thông (xây dựng hình ảnh, viết bài, thiết kế ấn phẩm) và Ban Sự kiện (lập kế hoạch và vận hành workshop, talkshow, cuộc thi).",
      "Khi trở thành thành viên chính thức, các bạn sẽ được tham gia lộ trình đào tạo nội bộ bài bản, đồng hành cùng mạng lưới mentor doanh nghiệp và trực tiếp đứng sau những chương trình mang dấu ấn của CLB trong nhiệm kỳ 2026 – 2027.",
      "Đừng ngần ngại gửi đơn ứng tuyển ngay tại trang Tuyển thành viên để bắt đầu hành trình bứt phá cùng đại gia đình NDEC.",
    ],
    tags: ["Gen 8", "Tuyển thành viên", "Ban Chuyên môn", "Ban Truyền thông"],
  },
  {
    slug: "tong-ket-mini-bootcamp-thiet-ke-san-pham-so",
    title:
      "Tổng kết những điểm nhấn từ Mini Bootcamp Thiết kế Sản phẩm Số",
    category: "Chia sẻ kiến thức",
    publishedAt: "25/11/2026",
    readTime: "5 phút đọc",
    author: "Minh Anh",
    authorRole: "Thành viên Ban Chuyên môn",
    coverImage: "/images/tin-tuc/bootcamp-san-pham-so.svg",
    coverAlt:
      "Hình ảnh minh họa tổng kết Mini Bootcamp Thiết kế Sản phẩm Số của CLB NDEC",
    summary:
      "Hơn 60 sinh viên đã hoàn thành nguyên mẫu giao diện đầu tiên và nhận góp ý trực tiếp từ mentor doanh nghiệp.",
    highlights: [
      "Hơn 60 sinh viên chia thành 12 nhóm thực chiến giải bài toán trải nghiệm người dùng.",
      "12 nguyên mẫu giao diện (prototype) hoàn chỉnh được trình bày trong phiên Demo Day.",
      "3 nhóm xuất sắc nhất nhận được gói cố vấn chuyên sâu từ mentor sản phẩm.",
    ],
    content: [
      "Cuối tuần qua, Mini Bootcamp 'Thiết kế Sản phẩm Số' do CLB NDEC tổ chức đã khép lại với nhiều sản phẩm ấn tượng từ hơn 60 bạn sinh viên tham gia.",
      "Trong suốt một ngày làm việc tập trung, các đội thi đã đi qua đầy đủ quy trình xây dựng sản phẩm số: từ xác định chân dung người dùng, phác thảo luồng thao tác (user flow), thiết kế wireframe cho đến hoàn thiện nguyên mẫu tương tác.",
      "Điểm nhấn của chương trình là phiên góp ý trực tiếp từ đội ngũ mentor đang giữ vị trí Product Designer và Product Owner tại các doanh nghiệp công nghệ. Những nhận xét thực tế về khả năng sử dụng, tính nhất quán giao diện và giá trị kinh doanh đã giúp các bạn trẻ nhận ra nhiều góc nhìn mới.",
      "Thành công của Mini Bootcamp tiếp tục khẳng định định hướng 'học đi đôi với làm' mà NDEC kiên trì theo đuổi trong mọi hoạt động học thuật.",
    ],
    tags: ["Product Design", "Bootcamp", "UX/UI", "Trải nghiệm thực tế"],
  },
  {
    slug: "ky-nang-giai-case-study-kinh-te-so-cho-nguoi-moi",
    title:
      "4 bước tiếp cận bài toán Case Study Kinh tế Số hiệu quả cho sinh viên",
    category: "Chia sẻ kiến thức",
    publishedAt: "18/11/2026",
    readTime: "6 phút đọc",
    author: "Hoàng Nam",
    authorRole: "Phó Chủ nhiệm CLB NDEC",
    coverImage: "/images/tin-tuc/giai-case-study.svg",
    coverAlt:
      "Minh họa phương pháp 4 bước giải Case Study Kinh tế Số cho sinh viên",
    summary:
      "Gợi ý khung tư duy cấu trúc vấn đề, phân tích dữ liệu thị trường và trình bày giải pháp thuyết phục trước ban giám khảo.",
    highlights: [
      "Cách đọc hiểu đề bài và tách bạch vấn đề cốt lõi thay vì sa đà vào triệu chứng.",
      "Kết hợp dữ liệu định lượng và góc nhìn hành vi người dùng số.",
      "Cấu trúc slide trình bày súc tích theo nguyên lý kim tự tháp (Pyramid Principle).",
    ],
    content: [
      "Tham gia các cuộc thi giải case kinh doanh là cách nhanh nhất để sinh viên rèn luyện tư duy chiến lược và khả năng làm việc dưới áp lực thời gian. Tuy nhiên, nhiều đội thi mới thường gặp khó khăn ngay từ bước xác định hướng đi.",
      "Bước 1 – Khoanh vùng vấn đề cốt lõi: Thay vì liệt kê quá nhiều ý tưởng rời rạc, hãy đặt câu hỏi doanh nghiệp đang gặp nút thắt ở khâu nào: thu hút khách hàng mới, tối ưu tỷ lệ chuyển đổi hay giữ chân người dùng.",
      "Bước 2 – Kiểm chứng bằng dữ liệu: Trong kinh tế số, mọi đề xuất đều cần cơ sở số liệu. Hãy tận dụng báo cáo thị trường uy tín, dữ liệu nội bộ từ đề bài và các chỉ số tài chính cơ bản để ước lượng mức độ tác động.",
      "Bước 3 & 4 – Xây dựng giải pháp khả thi và kể chuyện bằng dữ liệu: Một giải pháp tốt cần đi kèm lộ trình triển khai rõ ràng theo từng giai đoạn, dự trù rủi ro và được trình bày mạch lạc trên slide để ban giám khảo dễ theo dõi.",
    ],
    tags: ["Case Study", "Tư duy chiến lược", "Kỹ năng mềm", "Học thuật"],
  },
  {
    slug: "ndec-digital-economy-challenge-2026-mo-cong-dang-ky",
    title:
      "NDEC Digital Economy Challenge 2026 chính thức mở cổng đăng ký toàn trường",
    category: "Cuộc thi & Học thuật",
    publishedAt: "10/11/2026",
    readTime: "4 phút đọc",
    author: "Ban Tổ chức Cuộc thi",
    authorRole: "Câu lạc bộ Kinh tế Số NDEC",
    coverImage: "/images/tin-tuc/digital-economy-challenge.svg",
    coverAlt:
      "Poster minh họa cuộc thi NDEC Digital Economy Challenge 2026 mở cổng đăng ký",
    summary:
      "Sân chơi học thuật thường niên lớn nhất của CLB NDEC trở lại với chủ đề Chuyển đổi mô hình tăng trưởng bền vững trên nền tảng số.",
    highlights: [
      "Tổng giá trị giải thưởng và học bổng chuyên môn lên đến hàng chục triệu đồng.",
      "Đề bài thực tế được bảo trợ chuyên môn bởi các đối tác doanh nghiệp.",
      "Đội thi lọt vào vòng Chung kết được ghép cặp với mentor đồng hành xuyên suốt 3 tuần.",
    ],
    content: [
      "NDEC Digital Economy Challenge 2026 – cuộc thi học thuật thường niên được mong chờ nhất trong năm của CLB NDEC – đã chính thức mở cổng đăng ký cho các đội thi gồm 3 đến 4 sinh viên.",
      "Với chủ đề xoay quanh bài toán tăng trưởng bền vững cho doanh nghiệp bán lẻ và thương mại điện tử trong kỷ nguyên AI, cuộc thi gồm 3 vòng: Vòng Sơ loại kiến thức & tư duy số, Vòng Bán kết giải Business Case chuyên sâu và Đêm Chung kết tranh tài trực tiếp.",
      "Ban Tổ chức kỳ vọng sân chơi sẽ giúp các bạn trẻ không chỉ thử sức với áp lực thực chiến mà còn có cơ hội gây ấn tượng trực tiếp với đại diện tuyển dụng từ các doanh nghiệp đồng hành.",
      "Thông tin chi tiết về thể lệ, mốc thời gian và biểu mẫu đăng ký đã được cập nhật đầy đủ tại chuyên mục Cuộc thi trên website CLB.",
    ],
    tags: ["Cuộc thi", "Digital Economy Challenge", "Học thuật", "2026"],
  },
  {
    slug: "nhin-lai-ngay-hoi-ket-noi-thanh-vien-ndec-onboarding-day",
    title:
      "Nhìn lại Ngày hội Kết nối Thành viên NDEC: Năng lượng mới cho nhiệm kỳ mới",
    category: "Hoạt động CLB",
    publishedAt: "01/11/2026",
    readTime: "3 phút đọc",
    author: "Ban Truyền thông NDEC",
    authorRole: "Câu lạc bộ Kinh tế Số NDEC",
    coverImage: "/images/tin-tuc/ndec-onboarding-day.svg",
    coverAlt:
      "Minh họa Ngày hội Kết nối Thành viên CLB NDEC với không khí sôi nổi",
    summary:
      "Không khí sôi nổi với hàng loạt hoạt động teambuilding, chia sẻ định hướng nhiệm kỳ 2026 – 2027 và kết nối giữa các thế hệ thành viên.",
    highlights: [
      "Quy tụ hơn 120 thành viên và cộng tác viên từ các khóa cùng tham gia.",
      "Ra mắt Ban Điều hành nhiệm kỳ 2026 – 2027 và công bố kế hoạch hoạt động quý.",
      "Chuỗi trò chơi đồng đội giúp phá băng và tăng cường gắn kết liên ban.",
    ],
    content: [
      "Ngày hội Kết nối Thành viên NDEC đã diễn ra trong bầu không khí trẻ trung và tràn đầy năng lượng với sự góp mặt của hơn 120 thành viên qua nhiều thế hệ.",
      "Mở đầu chương trình, Ban Điều hành nhiệm kỳ 2026 – 2027 đã chia sẻ tầm nhìn, các giá trị cốt lõi và lộ trình hoạt động trọng tâm trong năm học mới, nhấn mạnh tinh thần chủ động học hỏi và sẵn sàng chia sẻ.",
      "Phần giao lưu liên ban và teambuilding buổi chiều mang lại nhiều tiếng cười cũng như những bài học thú vị về phối hợp nhóm, giao tiếp hiệu quả và tinh thần đồng đội.",
      "Khép lại ngày hội, mỗi thành viên đều mang về cho mình những người bạn mới và nguồn cảm hứng sẵn sàng cho một nhiệm kỳ bùng nổ sắp tới.",
    ],
    tags: ["Onboarding", "Gắn kết", "Thành viên NDEC", "Nhiệm kỳ 2026-2027"],
  },
];

export function getAllNewsPosts(): NewsPost[] {
  return NEWS_POSTS;
}

export function getNewsPostBySlug(slug: string): NewsPost | undefined {
  return NEWS_POSTS.find((post) => post.slug === slug);
}

export function getRelatedNewsPosts(
  currentSlug: string,
  category: NewsCategory,
  limit = 2
): NewsPost[] {
  const sameCategory = NEWS_POSTS.filter(
    (post) => post.slug !== currentSlug && post.category === category
  );
  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }
  const others = NEWS_POSTS.filter(
    (post) => post.slug !== currentSlug && post.category !== category
  );
  return [...sameCategory, ...others].slice(0, limit);
}
