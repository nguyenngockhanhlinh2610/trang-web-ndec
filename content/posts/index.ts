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
      "https://www.facebook.com/share/p/19mhrt48Et/?mibextid=wwXIfr",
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
