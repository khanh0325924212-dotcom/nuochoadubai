/**
 * Cấu hình chung của shop Nước Hoa Dubai — chỉnh sửa nhanh tại đây.
 */
window.DUBAI_CONFIG = {
  brandName: "kicashop Dubai",
  brandSub: "Nước hoa & Tinh dầu chính hãng",
  phoneDisplay: "0818.616.361",
  phoneRaw: "0818616361",
  zaloUrl: "https://zalo.me/0818616361",
  deliveryScope: "Giao nhanh nội thành TP.HCM & Ship COD toàn quốc",
  openHours: "08:00 – 21:30 mỗi ngày",

  // Ưu đãi miễn phí giao hàng
  freeShipThresholdQty: 2,
  freeShipNote: "Miễn phí giao hàng toàn quốc khi đặt từ 2 sản phẩm",

  /**
   * Dán link Web App từ Google Apps Script vào đây.
   * Link này vừa dùng để lưu đơn + báo Gmail, vừa tự tải bảng giá mới nhất từ tab "SanPham".
   */
  googleSheetsWebAppUrl: "https://script.google.com/macros/s/AKfycbyUZeiG2AIkRSmqT0vYBiQmAOMi-mxWb1mMBdtmr6rfq89TJjWe3fC_ltHuEbFhK6rrxw/exec",

  // Tự động đồng bộ danh sách sản phẩm & giá từ tab "SanPham" trên Google Sheets
  loadProductsFromSheet: true,

  /**
   * Thông tin VietQR (tự tạo mã QR điền sẵn số tiền + mã đơn sau khi khách đặt hàng).
   * Để trống bankId hoặc accountNo nếu bạn chưa muốn hiện mã QR chuyển khoản.
   * Mã bankId phổ biến: "MB", "VCB", "TCB", "ACB", "BIDV", "ICB" (VietinBank), "VPB", "TPB", "STB" (Sacombank), "VIB"
   */
  vietQR: {
    bankId: "VCB",
    accountNo: "0071001030650",
    accountName: "TRAN QUOC KHANH" // Viết hoa không dấu, ví dụ: "TRAN QUOC KHANH"
  }
};
