/**
 * Google Apps Script — Nhận đơn hàng từ website Nước Hoa Dubai (kicashop Dubai)
 * và tự động lưu vào tab "DonHangNuocHoa" trong bảng tính Google Sheets mới.
 *
 * CÁCH CÀI ĐẶT NHANH:
 * 1. Mở sheets.new -> đặt tên bảng tính (vd: "Don hang Nuoc Hoa Dubai").
 * 2. Vào menu: Tiện ích mở rộng (Extensions) -> Apps Script.
 * 3. Xóa hết code cũ, dán toàn bộ code này vào và bấm Lưu (Ctrl + S).
 * 4. Bấm Triển khai (Deploy) -> Tùy chọn triển khai mới -> chọn Ứng dụng web:
 *    - Thực thi bằng tên: Tôi (Me)
 *    - Người có quyền truy cập: Bất kỳ ai (Anyone)  <-- RẤT QUAN TRỌNG!
 * 5. Bấm Triển khai -> Cấp quyền -> Copy URL Web App dán vào `config.js`.
 */

const SHEET_NAME = "DonHangNuocHoa";

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow([
      "Mã đơn",
      "Thời gian",
      "Tên khách hàng",
      "Số điện thoại",
      "Địa chỉ",
      "Chi tiết sản phẩm (kèm dung tích)",
      "Tổng SL",
      "Tổng tiền (VNĐ)",
      "Giao hàng",
      "Ghi chú",
      "Trạng thái"
    ]);
    sheet.getRange(1, 1, 1, 11).setFontWeight("bold").setBackground("#F2E9DC");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    const order = JSON.parse(raw);

    const itemsText = Array.isArray(order.items)
      ? order.items
          .map(function (i) {
            return i.name + " [" + i.variant + "] x" + i.qty + " (" + i.subtotal + "đ)";
          })
          .join(" | ")
      : "";

    const sheet = getOrCreateSheet();
    sheet.appendRow([
      order.orderCode || "",
      order.createdAt || new Date().toLocaleString("vi-VN"),
      order.customerName || "",
      "'" + (order.customerPhone || ""),
      order.customerAddress || "",
      itemsText,
      order.totalQty || 0,
      order.totalPrice || 0,
      order.shippingNote || "",
      order.customerNote || "",
      "Mới đặt"
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, orderCode: order.orderCode || "" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput("kicashop Dubai Perfume Webhook đang hoạt động.")
    .setMimeType(ContentService.MimeType.TEXT);
}
