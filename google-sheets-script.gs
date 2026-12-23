/**
 * Google Apps Script — Hệ thống đơn hàng & quản lý sản phẩm cho kicashop Dubai.
 *
 * TÍNH NĂNG:
 * 1. Nhận đơn hàng từ web -> lưu tự động vào tab "DonHangNuocHoa".
 * 2. Gửi Email thông báo đơn hàng mới ngay lập tức về Gmail của bạn.
 * 3. Quản lý danh sách sản phẩm, giá bán & trạng thái Còn hàng/Hết hàng ở tab "SanPham".
 *
 * CÁCH CÀI ĐẶT NHANH:
 * 1. Mở sheets.new -> đặt tên: "Don hang Nuoc Hoa Dubai".
 * 2. Vào Tiện ích mở rộng (Extensions) -> Apps Script.
 * 3. Xóa code cũ, dán toàn bộ code này vào và bấm Lưu (Ctrl + S).
 * 4. (Tùy chọn) Chọn hàm `seedDefaultProducts` ở thanh trên cùng -> bấm Chạy (▷)
 *    để tự tạo sẵn tab "SanPham" với 12 sản phẩm mẫu (sửa giá trên điện thoại cực tiện).
 * 5. Bấm Triển khai (Deploy) -> Tùy chọn triển khai mới -> Ứng dụng web:
 *    - Thực thi bằng tên: Tôi (Me)
 *    - Người có quyền truy cập: Bất kỳ ai (Anyone)  <-- BẮT BUỘC!
 * 6. Cấp quyền -> Copy URL Web App dán vào `config.js`.
 */

const ORDER_SHEET_NAME = "DonHangNuocHoa";
const PRODUCT_SHEET_NAME = "SanPham";
const NOTIFY_EMAIL = "khanh0325924212@gmail.com"; // Đổi email nhận thông báo tại đây (để "" nếu muốn tắt)

function getOrCreateOrderSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(ORDER_SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(ORDER_SHEET_NAME);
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

function getOrCreateProductSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(PRODUCT_SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(PRODUCT_SHEET_NAME);
    sheet.appendRow([
      "id",
      "category",
      "name",
      "brand",
      "badge",
      "longevity",
      "occasion",
      "shortDesc",
      "topNotes",
      "middleNotes",
      "baseNotes",
      "image",
      "variants",
      "trangThai"
    ]);
    sheet.getRange(1, 1, 1, 14).setFontWeight("bold").setBackground("#EFE5D8");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

/**
 * Bấm Chạy (▷) hàm này 1 lần để tự đổ sẵn 12 sản phẩm mẫu vào tab "SanPham".
 * Sau đó bạn có thể sửa giá, đổi mô tả, hoặc đổi cột trangThai thành "Hết hàng" ngay trên điện thoại!
 */
function seedDefaultProducts() {
  const sheet = getOrCreateProductSheet();
  if (sheet.getLastRow() > 1) {
    Logger.log("Tab SanPham đã có dữ liệu, bỏ qua bước đổ mẫu.");
    return;
  }

  const rows = [
    ["lattafa-yara-pink", "nu", "Lattafa Yara Hồng (EDP)", "Lattafa", "Bán chạy", "8 – 10 giờ", "Đi làm, đi chơi, hẹn hò", "Ngọt dịu kem vani, hoa lan và trái cây nhiệt đới mềm mại, cực dễ gây thiện cảm.", "Hoa lan, Hoa vòi voi, Quýt ngọt", "Trái cây nhiệt đới, Hương bánh ngọt", "Vani, Xạ hương, Gỗ đàn hương", "images/perfume-women.jpg", "Fullbox 100ml: 590000 | Chiết 10ml: 110000", "Còn hàng"],
    ["club-de-nuit-woman", "nu", "Armaf Club de Nuit Woman", "Armaf", "Sang trọng", "8 – 12 giờ", "Công sở, tiệc tối, sự kiện", "Hương hoa hồng, cam bergamot và hoắc hương thanh lịch kiểu tiểu thư hiện đại.", "Cam Bergamot, Bưởi, Đào, Cam", "Hoa hồng, Hoa nhài, Hoa phong lữ, Vải", "Hoắc hương, Vani, Xạ hương, Cỏ hương bài", "images/perfume-women.jpg", "Fullbox 105ml: 780000 | Chiết 10ml: 130000", "Còn hàng"],
    ["lattafa-eclaire", "nu", "Lattafa Eclaire Caramel Vanilla", "Lattafa", "Hot Trend", "9 – 12 giờ", "Hẹn hò, thời tiết mát, buổi tối", "Caramel mật ong quyện sữa ấm và vani mịn màng, ngọt ngào đầy cuốn hút.", "Caramel, Sữa ấm, Đường nâu", "Mật ong, Hoa trắng", "Vani, Kẹo Praline, Xạ hương", "images/banner-1.jpg", "Fullbox 100ml: 750000 | Chiết 10ml: 125000", "Còn hàng"],
    ["afnan-9am-femme", "nu", "Afnan 9am Pour Femme", "Afnan", "Thanh mát", "7 – 9 giờ", "Dùng hằng ngày, văn phòng, mùa hè", "Tươi tắn từ cam quýt, mâm xôi và hoa trắng — nhẹ nhàng, sạch sẽ cả ngày.", "Quýt, Bưởi, Cam Bergamot", "Mâm xôi, Lý chua đen", "Xạ hương, Hổ phách, Hoa cam", "images/perfume-women.jpg", "Fullbox 100ml: 650000 | Chiết 10ml: 115000", "Còn hàng"],
    ["cdnim-edt", "nam", "Armaf Club de Nuit Intense Man", "Armaf", "Quốc dân", "8 – 12 giờ", "Đi làm, gặp đối tác, tiệc tối", "Chanh dứa tươi mát chuyển dần sang gỗ khói nam tính, phong thái đĩnh đạc.", "Chanh vàng, Dứa, Cam Bergamot, Táo xanh", "Gỗ bạch dương, Hoa nhài, Hoa hồng", "Xạ hương, Long diên hương, Hoắc hương, Vani", "images/perfume-men.jpg", "Fullbox 105ml: 820000 | Chiết 10ml: 135000", "Còn hàng"],
    ["afnan-9pm", "nam", "Afnan 9PM Eau De Parfum", "Afnan", "Bán chạy", "9 – 12 giờ", "Đi chơi tối, hẹn hò, tiệc tùng", "Táo xanh, quế ấm và vani đậu Tonka ngọt ngào, nịnh mũi và cực kỳ nổi bật.", "Táo xanh, Quế, Hoa oải hương, Cam Bergamot", "Hoa cam, Hoa linh lan", "Vani, Đậu Tonka, Hổ phách, Hoắc hương", "images/perfume-men.jpg", "Fullbox 100ml: 720000 | Chiết 10ml: 120000", "Còn hàng"],
    ["lattafa-asad", "nam", "Lattafa Asad Eau De Parfum", "Lattafa", "Mạnh mẽ", "8 – 11 giờ", "Công sở, tiệc tối, mùa thu đông", "Tiêu đen, cà phê rang và gỗ hổ phách trầm ấm, tạo cảm giác chững chạc, sang trọng.", "Tiêu đen, Dứa, Lá thuốc lá", "Cà phê, Hoắc hương, Hoa diên vĩ", "Hổ phách, Vani, Gỗ khô, An tức hương", "images/perfume-men.jpg", "Fullbox 100ml: 590000 | Chiết 10ml: 110000", "Còn hàng"],
    ["lattafa-khamrah", "nam", "Lattafa Khamrah (Unisex / Nam)", "Lattafa", "Đỉnh lưu hương", "10 – 14 giờ", "Tiệc tối, hẹn hò, phòng máy lạnh", "Quế hồi, chà là ngọt mật và gỗ ấm sang trọng — mùi hương hoàng gia Dubai trứ danh.", "Quế, Nhục đậu khấu, Cam Bergamot", "Chà là, Kẹo Praline, Hoa huệ", "Vani, Đậu Tonka, Nhựa thơm Myrrh, Hổ phách", "images/banner-1.jpg", "Fullbox 100ml: 790000 | Chiết 10ml: 130000", "Còn hàng"],
    ["tinh-dau-hareem-al-sultan", "tinh-dau-unisex", "Tinh Dầu Dubai Hareem Al Sultan Gold", "Khadlaj", "Tinh dầu lăn", "10 – 16 giờ", "Dùng hằng ngày, bỏ túi mang theo", "Tinh dầu đậm đặc không cồn, thiết kế vỏ vàng hoàng gia, hương hoa trái ngọt ấm.", "Hoa hồng đỏ, Sô-cô-la đen, Cam Bergamot", "Hoa nhài, Hoa mẫu đơn, Gỗ đàn hương", "Hổ phách, Trầm hương nhẹ, Xạ hương", "images/perfume-oil.jpg", "Chai 35ml Fullbox: 480000 | Chai 15ml nhỏ gọn: 290000", "Còn hàng"],
    ["tinh-dau-cong-chua-dubai", "tinh-dau-unisex", "Tinh Dầu Dubai Công Chúa (Ameerat)", "Ard Al Zaafaran", "Dễ dùng", "10 – 14 giờ", "Đi làm, đi chơi, quà tặng", "Vỏ chai chạm khắc sang trọng, mùi nho trắng, hoa nhài và xạ hương thanh tao.", "Cam quýt, Nho trắng, Hoa cam", "Hoa nhài, Hoa hồng, Lô hội", "Xạ hương trắng, Gỗ đàn hương, Hổ phách", "images/perfume-oil.jpg", "Chai 30ml Fullbox: 390000 | Chai 12ml bỏ túi: 220000", "Còn hàng"],
    ["lattafa-badee-al-oud", "tinh-dau-unisex", "Lattafa Bade'e Al Oud (Oud For Glory)", "Lattafa", "Trầm Oud", "10 – 14 giờ", "Sự kiện, tiệc tối, cá tính mạnh", "Nghệ tây Saffron, gỗ trầm hương Oud và hoắc hương đầy quyền lực, sang trọng.", "Nghệ tây Saffron, Nhục đậu khấu, Oải hương", "Gỗ trầm hương Oud, Hoắc hương", "Trầm hương, Xạ hương, Gỗ ấm", "images/perfume-men.jpg", "Fullbox 100ml: 690000 | Chiết 10ml: 120000", "Còn hàng"],
    ["combo-chiet-3-mui-dubai", "tinh-dau-unisex", "Set 3 Ống Chiết 10ml Tự Chọn Mùi", "kicashop Dubai", "Tiết kiệm", "8 – 12 giờ", "Dùng thử nhiều mùi, mang đi du lịch", "Tự do chọn 3 mùi bất kỳ trong shop (ghi chú tên mùi khi đặt), tặng túi nhung.", "Tùy chọn theo 3 mùi bạn yêu thích", "Chiết trực tiếp từ chai chính hãng 100%", "Ống thủy tinh vòi xịt phun sương mịn", "images/banner-1.jpg", "Set 3 × 10ml: 320000 | Set 5 × 10ml: 500000", "Còn hàng"]
  ];

  sheet.getRange(2, 1, rows.length, 14).setValues(rows);
  getOrCreateOrderSheet();
}

function parseVariantsCell(raw) {
  const parts = String(raw || "").split("|");
  const list = [];
  for (var i = 0; i < parts.length; i++) {
    var seg = parts[i].trim();
    if (!seg) continue;
    var colonIdx = seg.lastIndexOf(":");
    if (colonIdx === -1) continue;
    var label = seg.slice(0, colonIdx).trim();
    var priceNum = Number(seg.slice(colonIdx + 1).replace(/[^\d]/g, ""));
    if (label && priceNum > 0) {
      list.push({ label: label, price: priceNum });
    }
  }
  return list;
}

function readProductsFromSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(PRODUCT_SHEET_NAME);
  if (!sheet || sheet.getLastRow() < 2) return [];

  const values = sheet.getRange(2, 1, sheet.getLastRow() - 1, 14).getValues();
  const products = [];
  for (var i = 0; i < values.length; i++) {
    var r = values[i];
    var id = String(r[0] || "").trim();
    var name = String(r[2] || "").trim();
    var status = String(r[13] || "Còn hàng").trim().toLowerCase();
    if (!id || !name) continue;
    if (status === "hết hàng" || status === "het hang" || status === "ẩn" || status === "false" || status === "0") {
      continue;
    }

    var variants = parseVariantsCell(r[12]);
    if (!variants.length) continue;

    products.push({
      id: id,
      category: String(r[1] || "nu").trim(),
      name: name,
      brand: String(r[3] || "kicashop Dubai").trim(),
      badge: String(r[4] || "").trim(),
      longevity: String(r[5] || "8 – 12 giờ").trim(),
      occasion: String(r[6] || "").trim(),
      shortDesc: String(r[7] || "").trim(),
      notes: {
        top: String(r[8] || "").trim(),
        middle: String(r[9] || "").trim(),
        base: String(r[10] || "").trim()
      },
      image: String(r[11] || "images/banner-1.jpg").trim(),
      variants: variants
    });
  }
  return products;
}

function sendOrderEmail(order, itemsText) {
  if (!NOTIFY_EMAIL) return;
  try {
    const totalFormatted = Number(order.totalPrice || 0).toLocaleString("vi-VN") + "đ";
    const subject = "[kicashop Dubai] Đơn mới " + (order.orderCode || "") + " — " + totalFormatted + " (" + (order.customerName || "Khách") + ")";
    const sheetUrl = SpreadsheetApp.getActiveSpreadsheet().getUrl();
    const body = [
      "Bạn vừa có một đơn hàng mới từ website Nước Hoa Dubai!",
      "",
      "Mã đơn: " + (order.orderCode || ""),
      "Thời gian: " + (order.createdAt || ""),
      "Khách hàng: " + (order.customerName || ""),
      "Số điện thoại: " + (order.customerPhone || ""),
      "Địa chỉ: " + (order.customerAddress || ""),
      "Ghi chú: " + (order.customerNote || "(Không có)"),
      "",
      "Sản phẩm đặt mua:",
      itemsText,
      "",
      "Tổng số lượng: " + (order.totalQty || 0) + " sản phẩm",
      "Tổng tiền: " + totalFormatted,
      "Giao hàng: " + (order.shippingNote || ""),
      "",
      "Xem bảng quản lý đơn hàng: " + sheetUrl
    ].join("\n");

    MailApp.sendEmail(NOTIFY_EMAIL, subject, body);
  } catch (mailErr) {
    Logger.log("Lỗi gửi email thông báo: " + mailErr);
  }
}

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    const order = JSON.parse(raw);

    const itemsText = Array.isArray(order.items)
      ? order.items
          .map(function (i) {
            return i.name + " [" + i.variant + "] x" + i.qty + " (" + Number(i.subtotal || 0).toLocaleString("vi-VN") + "đ)";
          })
          .join("\n")
      : "";

    const sheet = getOrCreateOrderSheet();
    sheet.appendRow([
      order.orderCode || "",
      order.createdAt || new Date().toLocaleString("vi-VN"),
      order.customerName || "",
      "'" + (order.customerPhone || ""),
      order.customerAddress || "",
      itemsText.replace(/\n/g, " | "),
      order.totalQty || 0,
      order.totalPrice || 0,
      order.shippingNote || "",
      order.customerNote || "",
      "Mới đặt"
    ]);

    sendOrderEmail(order, itemsText);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, orderCode: order.orderCode || "" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  const action = e && e.parameter && e.parameter.action ? e.parameter.action : "";
  if (action === "products") {
    const products = readProductsFromSheet();
    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, products: products }))
      .setMimeType(ContentService.MimeType.JSON);
  }

  return ContentService
    .createTextOutput("kicashop Dubai Perfume Webhook đang hoạt động.")
    .setMimeType(ContentService.MimeType.TEXT);
}
