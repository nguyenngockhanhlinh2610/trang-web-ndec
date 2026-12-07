export interface DepartmentItem {
  id: string;
  name: string;
  shortTag: string;
  summary: string;
  highlights: string[];
}

export interface RecruitmentStep {
  step: string;
  title: string;
  time: string;
  description: string;
}

export const RECRUITMENT_PERIOD = {
  batch: "Đợt tuyển thành viên Gen mới",
  deadlineText: "Mở đơn từ 01/09 đến 23:59 ngày 20/09",
  interviewNote: "Phỏng vấn dự kiến diễn ra trong tuần cuối tháng 9",
};

export const RECRUITMENT_STEPS: RecruitmentStep[] = [
  {
    step: "01",
    title: "Nộp đơn trực tuyến",
    time: "01/09 – 20/09",
    description:
      "Điền đầy đủ thông tin cá nhân, chọn Ban phù hợp và chia sẻ câu chuyện của bạn ngay trên trang này.",
  },
  {
    step: "02",
    title: "Phỏng vấn làm quen",
    time: "22/09 – 26/09",
    description:
      "Trò chuyện cởi mở cùng Ban Chủ nhiệm và Trưởng ban để hiểu rõ hơn về định hướng và thế mạnh của bạn.",
  },
  {
    step: "03",
    title: "Thử thách thực tế",
    time: "28/09 – 12/10",
    description:
      "Đồng hành trực tiếp trong hoạt động thực tế của Ban trong 2 tuần để chính thức trở thành thành viên NDEC.",
  },
];

export const DEPARTMENTS: DepartmentItem[] = [
  {
    id: "chuyen-mon",
    name: "Ban Chuyên môn",
    shortTag: "Học thuật & Nghiên cứu",
    summary:
      "Trực tiếp nghiên cứu các chủ đề kinh tế số, xây dựng nội dung chuyên sâu cho bài viết, talkshow và bộ đề cuộc thi của CLB.",
    highlights: [
      "Nghiên cứu kiến thức kinh tế số, chuyển đổi số và công nghệ",
      "Biên soạn tài liệu sinh hoạt chuyên môn & đề thi học thuật",
      "Hỗ trợ cố vấn nội dung cho các sự kiện lớn của NDEC",
    ],
  },
  {
    id: "truyen-thong",
    name: "Ban Truyền thông",
    shortTag: "Sáng tạo & Hình ảnh",
    summary:
      "Kể câu chuyện của CLB NDEC qua ấn phẩm thiết kế, bài viết fanpage, chụp ảnh và video sáng tạo trên các nền tảng số.",
    highlights: [
      "Lên kế hoạch nội dung và quản trị các kênh truyền thông CLB",
      "Thiết kế poster, ấn phẩm sự kiện và bộ nhận diện chương trình",
      "Quay phim, chụp ảnh, dựng video ghi lại khoảnh khắc hoạt động",
    ],
  },
  {
    id: "su-kien",
    name: "Ban Sự kiện",
    shortTag: "Tổ chức & Điều phối",
    summary:
      "Biến ý tưởng thành những chương trình đáng nhớ từ workshop, talkshow đến các cuộc thi quy mô dành cho sinh viên.",
    highlights: [
      "Xây dựng kịch bản chi tiết, timeline và kế hoạch tổ chức",
      "Điều phối nhân sự, hậu cần và vận hành trực tiếp tại sự kiện",
      "Tạo không gian gắn kết cho thành viên và người tham dự",
    ],
  },
  {
    id: "doi-ngoai",
    name: "Ban Đối ngoại",
    shortTag: "Kết nối & Hợp tác",
    summary:
      "Là cầu nối giữa CLB NDEC với diễn giả, doanh nghiệp, nhà tài trợ và các câu lạc bộ đối tác trong và ngoài trường.",
    highlights: [
      "Tìm kiếm, làm việc với nhà tài trợ và đối tác truyền thông",
      "Liên hệ, mời diễn giả và khách mời chuyên gia cho chương trình",
      "Chăm sóc và duy trì mối quan hệ hợp tác bền vững cho CLB",
    ],
  },
];
