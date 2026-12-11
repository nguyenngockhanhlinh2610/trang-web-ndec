export interface HomeStatItem {
  value: string;
  label: string;
  description: string;
}

export interface HomeNewsItem {
  id: string;
  category: string;
  date: string;
  title: string;
  summary: string;
  href: string;
}

export const HOME_STATS: HomeStatItem[] = [
  {
    value: "150+",
    label: "Thành viên năng động",
    description: "Sinh viên cùng học hỏi và phát triển kỹ năng kinh tế số.",
  },
  {
    value: "25+",
    label: "Sự kiện & Workshop",
    description: "Chia sẻ thực chiến cùng chuyên gia và doanh nghiệp.",
  },
  {
    value: "10+",
    label: "Cuộc thi học thuật",
    description: "Sân chơi phân tích dữ liệu, Fintech và khởi nghiệp số.",
  },
  {
    value: "4",
    label: "Ban chuyên môn",
    description: "Chuyên môn, Truyền thông, Sự kiện và Đối ngoại.",
  },
];

export const HOME_LATEST_NEWS: HomeNewsItem[] = [
  {
    id: "tuyen-thanh-vien-gen-moi",
    category: "Thông báo",
    date: "05/12/2026",
    title: "CLB NDEC chính thức mở đơn tuyển thành viên Gen mới",
    summary:
      "Cơ hội gia nhập môi trường học thuật năng động, rèn luyện kỹ năng dữ liệu, truyền thông và tổ chức sự kiện.",
    href: "/ung-tuyen",
  },
  {
    id: "chuoi-workshop-ai-kinh-te-so",
    category: "Hoạt động CLB",
    date: "01/12/2026",
    title: "Tổng kết chuỗi sinh hoạt chuyên đề AI trong Kinh tế số",
    summary:
      "Hơn 120 sinh viên đã tham gia thực hành công cụ phân tích dữ liệu và ứng dụng AI vào nghiên cứu thị trường.",
    href: "/tin-tuc",
  },
  {
    id: "huong-dan-tham-gia-cuoc-thi",
    category: "Kiến thức",
    date: "26/11/2026",
    title: "Bí quyết chuẩn bị bài thi phân tích dữ liệu cho người mới",
    summary:
      "Chia sẻ lộ trình từ đọc hiểu đề bài, làm sạch dữ liệu đến trình bày insight thuyết phục ban giám khảo.",
    href: "/tin-tuc",
  },
];
