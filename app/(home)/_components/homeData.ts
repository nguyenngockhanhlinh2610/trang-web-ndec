export interface ClubStat {
  value: string;
  label: string;
  detail: string;
}

export interface LatestNewsItem {
  id: string;
  tag: string;
  date: string;
  title: string;
  summary: string;
}

export const CLUB_STATS: ClubStat[] = [
  {
    value: "200+",
    label: "Thành viên năng động",
    detail: "Sinh viên đa ngành cùng học tập và thực hành kinh tế số.",
  },
  {
    value: "24+",
    label: "Sự kiện & Workshop",
    detail: "Talkshow, bootcamp và sinh hoạt chuyên đề tổ chức mỗi năm.",
  },
  {
    value: "10+",
    label: "Cuộc thi học thuật",
    detail: "Sân chơi giải case kinh doanh, Fintech và phân tích dữ liệu.",
  },
  {
    value: "15+",
    label: "Đối tác doanh nghiệp",
    detail: "Kết nối cố vấn chuyên môn và cơ hội thực tập thực tế.",
  },
];

export const LATEST_NEWS: LatestNewsItem[] = [
  {
    id: "news-1",
    tag: "Hoạt động CLB",
    date: "08/12/2026",
    title: "NDEC khởi động chuỗi chuyên đề AI & Dữ liệu cho sinh viên năm 2026",
    summary:
      "Chuỗi workshop thực hành giúp thành viên tiếp cận phân tích dữ liệu thương mại điện tử và ứng dụng AI trong quản trị.",
  },
  {
    id: "news-2",
    tag: "Tuyển thành viên",
    date: "02/12/2026",
    title: "Mở đơn tuyển thành viên Gen 8 cho 4 ban chuyên môn tại NDEC",
    summary:
      "Cơ hội gia nhập Ban Chuyên môn, Ban Truyền thông, Ban Sự kiện và Ban Đối ngoại dành cho sinh viên yêu thích kinh tế số.",
  },
  {
    id: "news-3",
    tag: "Chia sẻ kiến thức",
    date: "25/11/2026",
    title: "Tổng kết những điểm nhấn từ Mini Bootcamp Thiết kế Sản phẩm Số",
    summary:
      "Hơn 60 sinh viên đã hoàn thành nguyên mẫu giao diện đầu tiên và nhận góp ý trực tiếp từ mentor doanh nghiệp.",
  },
];
