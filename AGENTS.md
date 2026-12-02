# Quy tắc cho agent – Dự án TRANG WEB NDEC

## Công nghệ
- Next.js, TypeScript, Tailwind CSS.
- Giao diện tiếng Việt, hiển thị tốt trên cả điện thoại và máy tính (Responsive).

## Tuyệt đối không
- Không sửa: `package.json`, `package-lock.json`, `styles/`, `components/shared/`, các file cấu hình ở thư mục gốc.
- Không tự ý cài thêm thư viện.
- Không tạo hay sửa file `.env`.
- Không push, không merge trực tiếp vào nhánh `main`.

## Luôn luôn
- Chỉ tạo và sửa file trong thư mục người dùng cho phép trong phiên làm việc.
- Dùng component có sẵn trong `components/shared/` (Button, Card, Section...).
- Dùng màu sắc và font chữ đã khai báo sẵn, không tự đặt mã màu mới.
- Nếu cần component mới cho riêng trang đang làm, tạo trong thư mục `_components` bên trong thư mục trang đó.
- Ảnh đặt trong `public/images/<tên-trang>/`, có chữ thay thế (`alt`) bằng tiếng Việt.
- Trước khi kết thúc phiên, liệt kê rõ các file đã tạo hoặc đã sửa.

## Đặt tên
- Nhánh: `feature/<ten-viec>` hoặc `fix/<ten-loi>` (chữ thường, không dấu, nối bằng gạch ngang).
- Commit: động từ tiếng Việt ở đầu, ngắn gọn dưới 70 ký tự (ví dụ: `Thêm trang danh sách tin tức`).
