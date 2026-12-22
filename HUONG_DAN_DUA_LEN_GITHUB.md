# Hướng dẫn đưa Website Nước Hoa Dubai lên GitHub Pages

## Bước 1: Tạo Google Sheets mới cho shop Nước Hoa Dubai (2 phút)
1. Mở `sheets.new` → đặt tên bảng tính là **`Don hang Nuoc Hoa Dubai`**.
2. Vào **Tiện ích mở rộng (Extensions)** → **Apps Script**.
3. Xóa code mặc định, dán toàn bộ file `google-sheets-script.gs` vào rồi bấm **Lưu (Ctrl + S)**.
4. Bấm **Triển khai (Deploy)** → **Tùy chọn triển khai mới** → chọn **Ứng dụng web**:
   - **Thực thi bằng tên:** Tôi
   - **Người có quyền truy cập:** **`Bất kỳ ai`** *(bắt buộc chọn mục này!)*
5. Cấp quyền → Copy link **Web app URL** (`https://script.google.com/macros/s/.../exec`) dán vào dòng `googleSheetsWebAppUrl` trong file `config.js`.

## Bước 2: Tạo Repo mới trên GitHub Pages (2 phút)
1. Vào GitHub → bấm dấu **`+`** góc trên bên phải → **New repository**.
2. Đặt tên repo mới (ví dụ: **`nuochoa-dubai`**), chọn **Public** → bấm **Create repository**.
3. Bấm **uploading an existing file** → kéo thả toàn bộ file và thư mục `images/` trong `d:\học antigravity\dubai-perfume-web\` vào → bấm **Commit changes**.
4. Vào **Settings → Pages** → mục Branch chọn **`main`** và **`/ (root)`** → bấm **Save**.
5. Chờ 1–2 phút, trang web mới của bạn sẽ chạy tại:
   `https://khanh0325924212-dotcom.github.io/nuochoa-dubai/`
