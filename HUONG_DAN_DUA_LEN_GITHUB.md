# Hướng dẫn cài đặt & nâng cấp Website Nước Hoa Dubai (Báo Gmail · VietQR · Quản lý giá trên Sheets)

---

## Bước 1: Tạo Google Sheets & kích hoạt Báo Gmail + Tab Sản Phẩm (3 phút)

1. Mở `sheets.new` → đặt tên bảng tính là **`Don hang Nuoc Hoa Dubai`**.
2. Vào menu **Tiện ích mở rộng (Extensions)** → **Apps Script**.
3. Xóa hết code mặc định, copy toàn bộ file `google-sheets-script.gs` dán vào → bấm **Lưu (Ctrl + S)**.
   *(Email nhận thông báo đơn mới đang đặt sẵn là `khanh0325924212@gmail.com` ở dòng 21).*
4. **Đổ sẵn 12 sản phẩm vào tab `SanPham`:**
   * Trên thanh công cụ Apps Script, bấm ô chọn hàm (đang hiện `getOrCreateOrderSheet`) → đổi sang **`seedDefaultProducts`** → bấm nút **`▷ Chạy`**.
   * Bấm **Xem lại quyền** → chọn Gmail của bạn → **Nâng cao** → **Đi tới... (không an toàn)** → **Cho phép** *(bước này cấp luôn cả quyền lưu Sheet lẫn quyền gửi Gmail báo đơn!)*.
   * Quay lại Google Sheets sẽ thấy tự mọc ra 2 tab: **`DonHangNuocHoa`** và **`SanPham`** (có sẵn 12 chai nước hoa).
5. **Triển khai lấy link Web App:**
   * Bấm nút xanh **Triển khai (Deploy)** → **Tùy chọn triển khai mới** → chọn **Ứng dụng web**:
     * **Thực thi bằng tên:** Tôi
     * **Người có quyền truy cập:** **`Bất kỳ ai`** *(bắt buộc!)*
   * Bấm **Triển khai** → bấm **Sao chép** đường dẫn Web App (`https://script.google.com/macros/s/.../exec`).

---

## Bước 2: Gắn link Google Sheets & Ngân hàng VietQR vào `config.js`

Mở file `config.js` và điền 2 chỗ:

```js
  googleSheetsWebAppUrl: "DÁN_LINK_WEB_APP_CỦA_BẠN_VÀO_ĐÂY",
```

Và nếu muốn hiện **mã VietQR tự điền sẵn số tiền + mã đơn** sau khi khách đặt hàng, điền 3 dòng `vietQR`:
```js
  vietQR: {
    bankId: "MB",                  // Mã ngân hàng: MB, VCB, TCB, ACB, BIDV, VPB, TPB, STB, VIB...
    accountNo: "0123456789",       // Số tài khoản của bạn
    accountName: "TRAN QUOC KHANH" // Tên chủ tài khoản (viết hoa không dấu)
  }
```
*(Nếu bạn chỉ muốn nhận COD chưa cần QR thì cứ để trống `""`, web sẽ tự ẩn khung QR).*

---

## Bước 3: Đưa lên GitHub Pages

1. Vào GitHub → bấm dấu **`+`** góc trên bên phải → **New repository** → đặt tên ví dụ **`nuochoa-dubai`** → chọn **Public** → **Create repository**.
2. Bấm **uploading an existing file** → kéo thả toàn bộ file và thư mục `images/` trong `d:\học antigravity\dubai-perfume-web\` vào → bấm **Commit changes**.
3. Vào **Settings → Pages** → mục Branch chọn **`main`** và **`/ (root)`** → bấm **Save**.
4. Chờ 1–2 phút, web chạy tại: `https://khanh0325924212-dotcom.github.io/nuochoa-dubai/`

---

## Bước 4: Cách quản lý giá & kho hàng ngay trên điện thoại (không cần đụng GitHub!)

Mở ứng dụng **Google Trang tính** trên điện thoại → mở file **`Don hang Nuoc Hoa Dubai`** → vào tab **`SanPham`**:
* **Đổi giá:** Sửa trực tiếp cột **`variants`** theo mẫu `Fullbox 100ml: 590000 | Chiết 10ml: 110000`.
* **Báo hết hàng / ẩn món tạm thời:** Đổi cột cuối **`trangThai`** từ `Còn hàng` thành **`Hết hàng`** (web sẽ tự ẩn món đó ngay ở lần tải kế tiếp!).
* **Thêm chai mới:** Thêm 1 dòng mới bên dưới điền đủ thông tin là web tự hiển thị.
