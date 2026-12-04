# Hướng dẫn làm Website CLB NDEC (Nhóm 7 người – Phong cách Vibecode)

- **Kho code chung (GitHub):** https://github.com/nguyenngockhanhlinh2610/trang-web-ndec
- **Website chính thức (Vercel):** https://trang-web-ndec.vercel.app/

Tài liệu này tóm tắt đúng những việc từng người cần làm theo cách **Vibecode** (mô tả giao diện và tính năng bằng tiếng Việt tự nhiên để Antigravity tự tạo, không cần biết lập trình).

---

## 1. Phân vai 7 người (Không đè code của nhau)

| Vai trò | Phụ trách | Thư mục được phép sửa |
| :--- | :--- | :--- |
| **Tech Lead** (`nguyenngockhanhlinh2610`) | Khung web, màu sắc, menu chung, duyệt code & merge | `components/shared/`, `styles/`, `package.json`, `.github/` |
| **Quản lý (PM)** | Chuẩn bị nội dung chữ/ảnh, chia việc (Issue), nghiệm thu web | Không sửa code |
| **Thành viên 1** | **Trang chủ** (`/`) | `app/(home)/`, `public/images/trang-chu/` |
| **Thành viên 2** | **Tin tức** (`/tin-tuc`) | `app/tin-tuc/`, `content/posts/`, `public/images/tin-tuc/` |
| **Thành viên 3** | **Sự kiện** (`/su-kien`) | `app/su-kien/`, `content/events/`, `public/images/su-kien/` |
| **Thành viên 4** | **Cuộc thi** (`/cuoc-thi`) | `app/cuoc-thi/`, `content/contests/`, `public/images/cuoc-thi/` |
| **Thành viên 5** | **Ứng tuyển CLB + API** (`/ung-tuyen`, `/api/apply`) | `app/ung-tuyen/`, `app/api/`, `public/images/ung-tuyen/` |

> **Nguyên tắc vàng:** Mỗi bạn chỉ làm trong đúng thư mục của mình. Nếu cần thêm màu mới, nút mới dùng chung hoặc cài thêm thư viện, nhắn cho **Tech Lead** xử lý.

---

## 2. Việc Tech Lead cần hoàn tất (Làm 1 lần)

1. **Mời đủ 6 thành viên:** Vào repo GitHub → **Settings → Collaborators → Add people** → nhập username/email GitHub của cả 6 bạn (trên repo cá nhân mặc định là quyền **Write**).
2. **Bật bảo vệ nhánh `main`:** Vào **Settings → Branches** (hoặc **Rules → Rulesets**) → tạo rule cho `main` và tích chọn:
   - **Require a pull request before merging**
   - **Require approvals** (chọn `1`)
   - **Require review from Code Owners**
   - Không cho phép bỏ qua quy tắc (kể cả Admin).
3. **Thêm 1 người duyệt phụ:** Chọn 1 bạn trong nhóm điền vào file `.github/CODEOWNERS` thay cho `@backup-reviewer-username` (để duyệt khi Tech Lead mở PR hoặc khi Tech Lead bận).
4. **Nghiệm thu & Merge:** Khi thành viên mở Pull Request (PR), vào kiểm tra mục *Files changed* xem có sửa nhầm file ngoài vùng không → bấm **Approve** → đợi PM bình luận `"Nghiệm thu đạt"` → bấm **Squash and merge**.

---

## 3. Việc Quản lý (PM) cần làm

1. **Chuẩn bị nội dung thật:** Tổng hợp bài viết, thông tin sự kiện, thể lệ cuộc thi, ảnh CLB (đặt tên rõ ràng) và danh sách các Ban tuyển thành viên để gửi cho 5 bạn code.
2. **Giao việc bằng Issue:** Trên tab **Issues** của GitHub, tạo việc cho từng người (ghi rõ tiêu chí cần đạt).
3. **Nghiệm thu sản phẩm:** Khi có Pull Request mới, Vercel sẽ tự gửi **Preview Link** ngay trong phần bình luận của PR đó. PM mở link trên cả máy tính và điện thoại để kiểm tra:
   - Đủ nội dung, không sai chính tả, ảnh hiển thị đẹp.
   - Bấm được các nút, chữ không bị tràn trên điện thoại.
   - Đạt thì bình luận **`Nghiệm thu đạt`**; chưa đạt thì ghi rõ điểm cần sửa để bạn đó chỉnh lại.

---

## 4. Việc 5 Thành viên code cần làm

### A. Chuẩn bị máy lần đầu (Làm 1 lần duy nhất)
1. Mở email bấm **Accept invitation** lời mời vào repo GitHub.
2. Cài **Antigravity**, **Node.js** (bản LTS) và **GitHub Desktop** (để bấm nút tải/đẩy code thay vì gõ lệnh).
3. Mở **GitHub Desktop** → đăng nhập GitHub → **Clone a repository** → chọn **`trang-web-ndec`**.
4. Mở thư mục dự án bằng **Antigravity**, nhắn cho AI:
   > `Sao chép .env.example thành .env, chạy npm install và chạy website trên localhost`
5. Mở trình duyệt vào `http://localhost:3000` thấy khung web màu xanh dương của CLB là sẵn sàng.

### B. Quy trình làm việc hằng ngày (5 bước)
1. **Lấy bản mới & tách nhánh riêng (trên GitHub Desktop):**
   - Chọn nhánh `main` → bấm **Fetch origin** / **Pull origin** để lấy code mới nhất của cả nhóm.
   - Bấm **Current Branch → New Branch** → đặt tên nhánh không dấu (ví dụ: `feature/trang-tin-tuc`).
2. **Vibecode trong Antigravity:**
   - Dán câu mẫu của bạn ở mục 5 bên dưới, sau đó mô tả thêm/sửa thoải mái bằng tiếng Việt.
3. **Tự kiểm tra trên `http://localhost:3000`:**
   - Mở xem cả trên màn hình máy tính và thu nhỏ cửa sổ để xem bản điện thoại.
   - Mở GitHub Desktop nhìn cột trái xem **chỉ có các file thuộc thư mục của mình** bị thay đổi. Nếu lỡ dính file khác (`styles/`, `components/shared/`, `package.json`), bấm chuột phải vào file đó chọn **Discard changes**.
4. **Đẩy code lên GitHub:**
   - Trên GitHub Desktop: nhập mô tả ngắn vào ô Summary (ví dụ: `Thêm giao diện trang tin tức`) → bấm **Commit to feature/...** → bấm **Push origin**.
5. **Mở Pull Request (PR):**
   - Bấm nút **Preview Pull Request** (hoặc lên web GitHub bấm **Compare & pull request**), điền theo mẫu có sẵn và bấm **Create pull request**. Nếu PM/Tech Lead góp ý sửa, chỉ cần sửa tiếp trên nhánh đó rồi Commit & Push lại.

---

## 5. Câu mô tả Vibecode mẫu cho từng thành viên

Copy đúng đoạn của mình dán vào Antigravity để bắt đầu:

- **Thành viên 1 — Trang chủ:**
  > Chỉ sửa trong `app/(home)/` và `public/images/trang-chu/`, dùng màu xanh dương và các khung có sẵn.
  > Hãy thiết kế Trang chủ CLB NDEC gọn gàng, hiện đại: phần đầu có lời chào nổi bật, giới thiệu ngắn về CLB và 2 nút "Ứng tuyển ngay", "Khám phá sự kiện"; bên dưới có 3–4 con số ấn tượng về CLB; tiếp theo là 3 khối xem nhanh Tin tức mới nhất, Sự kiện sắp tới, Cuộc thi nổi bật và khung kêu gọi đăng ký thành viên ở cuối trang.

- **Thành viên 2 — Tin tức:**
  > Chỉ sửa trong `app/tin-tuc/`, `content/posts/` và `public/images/tin-tuc/`, dùng màu xanh dương và các khung có sẵn.
  > Làm trang Tin tức gồm: thanh lọc theo chủ đề (Tất cả, Hoạt động CLB, Kiến thức, Thông báo); danh sách bài viết xếp 3 cột trên máy tính và 1 cột trên điện thoại (mỗi thẻ có ảnh bìa, ngày đăng, tiêu đề tối đa 2 dòng, mô tả ngắn, nút "Đọc tiếp"); bấm vào bài viết mở ra trang đọc chi tiết rõ ràng, dễ nhìn.

- **Thành viên 3 — Sự kiện:**
  > Chỉ sửa trong `app/su-kien/`, `content/events/` và `public/images/su-kien/`, dùng màu xanh dương và các khung có sẵn.
  > Làm trang Sự kiện của CLB: chia rõ nhãn trạng thái "Sắp diễn ra" (màu xanh nổi bật) và "Đã kết thúc" (màu xám); mỗi thẻ sự kiện hiển thị ảnh poster, tên sự kiện, ngày giờ, địa điểm và nút xem chi tiết; trang chi tiết có nội dung giới thiệu, lịch trình sự kiện và nút đăng ký tham gia.

- **Thành viên 4 — Cuộc thi:**
  > Chỉ sửa trong `app/cuoc-thi/`, `content/contests/` và `public/images/cuoc-thi/`, dùng màu xanh dương và các khung có sẵn.
  > Làm trang Cuộc thi: hiển thị các cuộc thi do CLB tổ chức dạng thẻ lớn, bắt mắt; trong trang chi tiết mỗi cuộc thi có phần giới thiệu, các mốc thời gian (timeline), cơ cấu giải thưởng, thể lệ và nút "Đăng ký dự thi".

- **Thành viên 5 — Ứng tuyển thành viên CLB & API:**
  > Chỉ sửa trong `app/ung-tuyen/`, `app/api/` và `public/images/ung-tuyen/`, dùng màu xanh dương và các khung có sẵn.
  > Làm trang Ứng tuyển thành viên CLB NDEC: phần trên giới thiệu ngắn các Ban đang tuyển để ứng viên dễ chọn; phần dưới là biểu mẫu gồm Họ tên, Email, SĐT, Trường/Lớp, Ban muốn ứng tuyển, link CV/Facebook và lý do vào CLB. Khi bấm Gửi, kiểm tra thiếu ô bắt buộc thì báo đỏ nhắc điền, gửi thành công thì hiện thông báo cảm ơn thân thiện và lưu dữ liệu qua `/api/apply`.
