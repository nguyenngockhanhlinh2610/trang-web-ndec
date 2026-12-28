# Quy tắc cho agent – Dự án TRANG WEB NDEC

## Công nghệ
- Next.js, TypeScript, Tailwind CSS.
- Giao diện tiếng Việt, hiển thị tốt trên cả điện thoại và máy tính (Responsive).

## Tuyệt đối không
- Không tạo hay sửa file `.env` (chứa khóa bí mật/môi trường).
- Không push, không merge trực tiếp vào nhánh `main` (mọi thay đổi phải đẩy lên nhánh riêng và tạo Pull Request để quản trị viên duyệt trước khi cập nhật lên hệ thống chính).

## Luôn luôn
- Có thể chỉnh sửa bất kỳ trang, thư mục dùng chung (`components/shared/`, `styles/`), file cấu hình ở thư mục gốc hoặc cài thêm thư viện khi người dùng yêu cầu để hoàn thành công việc.
- Khi có sửa file dùng chung (`components/shared/`, `styles/`, `package.json`, `package-lock.json` hoặc file cấu hình gốc), liệt kê rõ và ghi chú trong mô tả PR để quản trị viên dễ duyệt.
- Ưu tiên dùng component có sẵn trong `components/shared/` (Button, Card, Section...), màu sắc và font chữ đã khai báo sẵn; chỉ tạo mới hoặc chỉnh sửa khi thật sự cần thiết cho yêu cầu.
- Nếu cần component mới cho riêng trang đang làm, tạo trong thư mục `_components` bên trong thư mục trang đó.
- Ảnh đặt trong `public/images/<tên-trang>/`, có chữ thay thế (`alt`) bằng tiếng Việt.
- Trước khi kết thúc phiên, liệt kê rõ các file đã tạo hoặc đã sửa.
- Sau khi hoàn tất thay đổi code và kiểm tra ổn định, tự động commit và push lên GitHub ngay mà không cần hỏi lại người dùng:
  - Nếu đang ở nhánh `main`, tạo nhánh mới theo quy tắc `feature/<ten-viec>` hoặc `fix/<ten-loi>` trước khi commit.
  - Chỉ `git add` đúng các file đã tạo hoặc sửa cho nhiệm vụ hiện tại (không thêm file `.env`, file ngoài phạm vi hoặc file chưa liên quan).
  - Đặt commit message theo quy tắc đặt tên (động từ tiếng Việt ở đầu, dưới 70 ký tự).
  - Push lên `origin <tên-nhánh>` (tuyệt đối không push vào `main`) và báo lại tên nhánh, mã commit, danh sách file đã đẩy cùng đường dẫn tạo PR (nếu có).

## Đặt tên
- Nhánh: `feature/<ten-viec>` hoặc `fix/<ten-loi>` (chữ thường, không dấu, nối bằng gạch ngang).
- Commit: động từ tiếng Việt ở đầu, ngắn gọn dưới 70 ký tự (ví dụ: `Thêm trang danh sách tin tức`).
