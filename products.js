/**
 * Danh mục và sản phẩm Nước Hoa Dubai.
 * Để sửa giá, đổi ảnh hoặc thêm chai mới, chỉ cần chỉnh sửa trong danh sách này.
 */
window.DUBAI_BANNERS = [
  {
    eyebrow: "Bộ sưu tập mới 2026",
    title: "Nước Hoa Dubai Chính Hãng — Lưu Hương Trọn Ngày Dài",
    desc: "Tinh hoa hương thơm Trung Đông từ Lattafa, Armaf, Afnan & Ajmal. Đủ bản Fullbox 100ml và ống chiết 10ml dùng thử.",
    ctaText: "Khám phá bộ sưu tập",
    ctaHref: "#danh-muc-nu",
    image: "images/banner-1.jpg"
  },
  {
    eyebrow: "Dòng hương bán chạy nhất",
    title: "Ngọt Ngào Quyến Rũ Với Dòng Nước Hoa Nữ Dubai",
    desc: "Vani kem béo, hoa trắng thanh tao và xạ hương dịu nhẹ — dễ dùng hằng ngày từ công sở đến tiệc tối.",
    ctaText: "Xem Nước Hoa Nữ",
    ctaHref: "#danh-muc-nu",
    image: "images/perfume-women.jpg"
  },
  {
    eyebrow: "Ưu đãi vận chuyển",
    title: "Freeship Toàn Quốc Từ 2 Sản Phẩm — Kiểm Hàng Trước Khi Trả",
    desc: "Đóng gói chống sốc kỹ lưỡng, hỗ trợ tư vấn chọn mùi theo phong cách riêng qua Zalo 0818.616.361.",
    ctaText: "Xem Tinh Dầu & Unisex",
    ctaHref: "#danh-muc-tinh-dau-unisex",
    image: "images/perfume-oil.jpg"
  }
];

window.DUBAI_CATEGORIES = [
  {
    id: "nu",
    title: "Nước Hoa Nữ Dubai",
    subtitle: "Ngọt thanh, nữ tính và sang trọng — bám tỏa mượt mà 8–12 giờ."
  },
  {
    id: "nam",
    title: "Nước Hoa Nam Dubai",
    subtitle: "Lịch lãm, nam tính và cuốn hút — hợp đi làm, gặp đối tác và dạo phố tối."
  },
  {
    id: "tinh-dau-unisex",
    title: "Tinh Dầu & Unisex Dubai",
    subtitle: "Không cồn, đậm đặc tinh dầu thảo mộc & hổ phách — lưu hương cực bền."
  }
];

window.DUBAI_PRODUCTS = [
  // ===== NƯỚC HOA NỮ =====
  {
    id: "lattafa-yara-pink",
    category: "nu",
    name: "Lattafa Yara Hồng (EDP)",
    brand: "Lattafa",
    badge: "Bán chạy",
    longevity: "8 – 10 giờ",
    occasion: "Đi làm, đi chơi, hẹn hò",
    shortDesc: "Ngọt dịu kem vani, hoa lan và trái cây nhiệt đới mềm mại, cực dễ gây thiện cảm.",
    notes: {
      top: "Hoa lan, Hoa vòi voi, Quýt ngọt",
      middle: "Trái cây nhiệt đới, Hương bánh ngọt",
      base: "Vani, Xạ hương, Gỗ đàn hương"
    },
    image: "images/perfume-women.jpg",
    variants: [
      { label: "Fullbox 100ml", price: 590000 },
      { label: "Chiết 10ml", price: 110000 }
    ]
  },
  {
    id: "club-de-nuit-woman",
    category: "nu",
    name: "Armaf Club de Nuit Woman",
    brand: "Armaf",
    badge: "Sang trọng",
    longevity: "8 – 12 giờ",
    occasion: "Công sở, tiệc tối, sự kiện",
    shortDesc: "Hương hoa hồng, cam bergamot và hoắc hương thanh lịch kiểu tiểu thư hiện đại.",
    notes: {
      top: "Cam Bergamot, Bưởi, Đào, Cam",
      middle: "Hoa hồng, Hoa nhài, Hoa phong lữ, Vải",
      base: "Hoắc hương, Vani, Xạ hương, Cỏ hương bài"
    },
    image: "images/perfume-women.jpg",
    variants: [
      { label: "Fullbox 105ml", price: 780000 },
      { label: "Chiết 10ml", price: 130000 }
    ]
  },
  {
    id: "lattafa-eclaire",
    category: "nu",
    name: "Lattafa Eclaire Caramel Vanilla",
    brand: "Lattafa",
    badge: "Hot Trend",
    longevity: "9 – 12 giờ",
    occasion: "Hẹn hò, thời tiết mát, buổi tối",
    shortDesc: "Caramel mật ong quyện sữa ấm và vani mịn màng, ngọt ngào đầy cuốn hút.",
    notes: {
      top: "Caramel, Sữa ấm, Đường nâu",
      middle: "Mật ong, Hoa trắng",
      base: "Vani, Kẹo Praline, Xạ hương"
    },
    image: "images/banner-1.jpg",
    variants: [
      { label: "Fullbox 100ml", price: 750000 },
      { label: "Chiết 10ml", price: 125000 }
    ]
  },
  {
    id: "afnan-9am-femme",
    category: "nu",
    name: "Afnan 9am Pour Femme",
    brand: "Afnan",
    badge: "Thanh mát",
    longevity: "7 – 9 giờ",
    occasion: "Dùng hằng ngày, văn phòng, mùa hè",
    shortDesc: "Tươi tắn từ cam quýt, mâm xôi và hoa trắng — nhẹ nhàng, sạch sẽ cả ngày.",
    notes: {
      top: "Quýt, Bưởi, Cam Bergamot",
      middle: "Mâm xôi, Lý chua đen",
      base: "Xạ hương, Hổ phách, Hoa cam"
    },
    image: "images/perfume-women.jpg",
    variants: [
      { label: "Fullbox 100ml", price: 650000 },
      { label: "Chiết 10ml", price: 115000 }
    ]
  },

  // ===== NƯỚC HOA NAM =====
  {
    id: "cdnim-edt",
    category: "nam",
    name: "Armaf Club de Nuit Intense Man",
    brand: "Armaf",
    badge: "Quốc dân",
    longevity: "8 – 12 giờ",
    occasion: "Đi làm, gặp đối tác, tiệc tối",
    shortDesc: "Chanh dứa tươi mát chuyển dần sang gỗ khói nam tính, phong thái đĩnh đạc.",
    notes: {
      top: "Chanh vàng, Dứa, Cam Bergamot, Táo xanh",
      middle: "Gỗ bạch dương, Hoa nhài, Hoa hồng",
      base: "Xạ hương, Long diên hương, Hoắc hương, Vani"
    },
    image: "images/perfume-men.jpg",
    variants: [
      { label: "Fullbox 105ml", price: 820000 },
      { label: "Chiết 10ml", price: 135000 }
    ]
  },
  {
    id: "afnan-9pm",
    category: "nam",
    name: "Afnan 9PM Eau De Parfum",
    brand: "Afnan",
    badge: "Bán chạy",
    longevity: "9 – 12 giờ",
    occasion: "Đi chơi tối, hẹn hò, tiệc tùng",
    shortDesc: "Táo xanh, quế ấm và vani đậu Tonka ngọt ngào, nịnh mũi và cực kỳ nổi bật.",
    notes: {
      top: "Táo xanh, Quế, Hoa oải hương, Cam Bergamot",
      middle: "Hoa cam, Hoa linh lan",
      base: "Vani, Đậu Tonka, Hổ phách, Hoắc hương"
    },
    image: "images/perfume-men.jpg",
    variants: [
      { label: "Fullbox 100ml", price: 720000 },
      { label: "Chiết 10ml", price: 120000 }
    ]
  },
  {
    id: "lattafa-asad",
    category: "nam",
    name: "Lattafa Asad Eau De Parfum",
    brand: "Lattafa",
    badge: "Mạnh mẽ",
    longevity: "8 – 11 giờ",
    occasion: "Công sở, tiệc tối, mùa thu đông",
    shortDesc: "Tiêu đen, cà phê rang và gỗ hổ phách trầm ấm, tạo cảm giác chững chạc, sang trọng.",
    notes: {
      top: "Tiêu đen, Dứa, Lá thuốc lá",
      middle: "Cà phê, Hoắc hương, Hoa diên vĩ",
      base: "Hổ phách, Vani, Gỗ khô, An tức hương"
    },
    image: "images/perfume-men.jpg",
    variants: [
      { label: "Fullbox 100ml", price: 590000 },
      { label: "Chiết 10ml", price: 110000 }
    ]
  },
  {
    id: "lattafa-khamrah",
    category: "nam",
    name: "Lattafa Khamrah (Unisex / Nam)",
    brand: "Lattafa",
    badge: "Đỉnh lưu hương",
    longevity: "10 – 14 giờ",
    occasion: "Tiệc tối, hẹn hò, phòng máy lạnh",
    shortDesc: "Quế hồi, chà là ngọt mật và gỗ ấm sang trọng — mùi hương hoàng gia Dubai trứ danh.",
    notes: {
      top: "Quế, Nhục đậu khấu, Cam Bergamot",
      middle: "Chà là, Kẹo Praline, Hoa huệ",
      base: "Vani, Đậu Tonka, Nhựa thơm Myrrh, Hổ phách"
    },
    image: "images/banner-1.jpg",
    variants: [
      { label: "Fullbox 100ml", price: 790000 },
      { label: "Chiết 10ml", price: 130000 }
    ]
  },

  // ===== TINH DẦU & UNISEX =====
  {
    id: "tinh-dau-hareem-al-sultan",
    category: "tinh-dau-unisex",
    name: "Tinh Dầu Dubai Hareem Al Sultan Gold",
    brand: "Khadlaj",
    badge: "Tinh dầu lăn",
    longevity: "10 – 16 giờ",
    occasion: "Dùng hằng ngày, bỏ túi mang theo",
    shortDesc: "Tinh dầu đậm đặc không cồn, thiết kế vỏ vàng hoàng gia, hương hoa trái ngọt ấm.",
    notes: {
      top: "Hoa hồng đỏ, Sô-cô-la đen, Cam Bergamot",
      middle: "Hoa nhài, Hoa mẫu đơn, Gỗ đàn hương",
      base: "Hổ phách, Trầm hương nhẹ, Xạ hương"
    },
    image: "images/perfume-oil.jpg",
    variants: [
      { label: "Chai 35ml Fullbox", price: 480000 },
      { label: "Chai 15ml nhỏ gọn", price: 290000 }
    ]
  },
  {
    id: "tinh-dau-cong-chua-dubai",
    category: "tinh-dau-unisex",
    name: "Tinh Dầu Dubai Công Chúa (Ameerat)",
    brand: "Ard Al Zaafaran",
    badge: "Dễ dùng",
    longevity: "10 – 14 giờ",
    occasion: "Đi làm, đi chơi, quà tặng",
    shortDesc: "Vỏ chai chạm khắc sang trọng, mùi nho trắng, hoa nhài và xạ hương thanh tao.",
    notes: {
      top: "Cam quýt, Nho trắng, Hoa cam",
      middle: "Hoa nhài, Hoa hồng, Lô hội",
      base: "Xạ hương trắng, Gỗ đàn hương, Hổ phách"
    },
    image: "images/perfume-oil.jpg",
    variants: [
      { label: "Chai 30ml Fullbox", price: 390000 },
      { label: "Chai 12ml bỏ túi", price: 220000 }
    ]
  },
  {
    id: "lattafa-badee-al-oud",
    category: "tinh-dau-unisex",
    name: "Lattafa Bade'e Al Oud (Oud For Glory)",
    brand: "Lattafa",
    badge: "Trầm Oud",
    longevity: "10 – 14 giờ",
    occasion: "Sự kiện, tiệc tối, cá tính mạnh",
    shortDesc: "Nghệ tây Saffron, gỗ trầm hương Oud và hoắc hương đầy quyền lực, sang trọng.",
    notes: {
      top: "Nghệ tây Saffron, Nhục đậu khấu, Oải hương",
      middle: "Gỗ trầm hương Oud, Hoắc hương",
      base: "Trầm hương, Xạ hương, Gỗ ấm"
    },
    image: "images/perfume-men.jpg",
    variants: [
      { label: "Fullbox 100ml", price: 690000 },
      { label: "Chiết 10ml", price: 120000 }
    ]
  },
  {
    id: "combo-chiet-3-mui-dubai",
    category: "tinh-dau-unisex",
    name: "Set 3 Ống Chiết 10ml Tự Chọn Mùi",
    brand: "kicashop Dubai",
    badge: "Tiết kiệm",
    longevity: "8 – 12 giờ",
    occasion: "Dùng thử nhiều mùi, mang đi du lịch",
    shortDesc: "Tự do chọn 3 mùi bất kỳ trong shop (ghi chú tên mùi khi đặt), tặng túi nhung.",
    notes: {
      top: "Tùy chọn theo 3 mùi bạn yêu thích",
      middle: "Chiết trực tiếp từ chai chính hãng 100%",
      base: "Ống thủy tinh vòi xịt phun sương mịn"
    },
    image: "images/banner-1.jpg",
    variants: [
      { label: "Set 3 × 10ml", price: 320000 },
      { label: "Set 5 × 10ml", price: 500000 }
    ]
  }
];

/**
 * Đánh giá của khách hàng — bạn có thể thay bằng nhận xét thật của khách shop mình tại đây.
 */
window.DUBAI_REVIEWS = [
  {
    name: "Chị Minh Thư",
    area: "Bình Tân, TP.HCM",
    product: "Lattafa Yara Hồng (100ml)",
    rating: 5,
    comment: "Mùi ngọt dịu kiểu vani kem rất dễ chịu, không bị nồng gắt. Mình xịt đi làm từ 8h sáng tới chiều về áo vẫn còn thoang thoảng."
  },
  {
    name: "Anh Hoàng Nam",
    area: "Tân Phú, TP.HCM",
    product: "Club de Nuit Intense Man",
    rating: 5,
    comment: "Shop gói chống sốc kỹ, được mở kiểm tra nguyên seal mới thanh toán nên rất yên tâm. Mùi nam tính, bám tốt tầm 9–10 tiếng."
  },
  {
    name: "Bạn Ngọc Hân",
    area: "Quận 7, TP.HCM",
    product: "Tinh Dầu Dubai Công Chúa",
    rating: 5,
    comment: "Chai bên ngoài nhìn sang lắm luôn, mua làm quà tặng bạn ai cũng hỏi. Chấm chút xíu cổ tay mà thơm nguyên ngày."
  },
  {
    name: "Anh Quốc Bảo",
    area: "Thủ Đức, TP.HCM",
    product: "Set 3 Ống Chiết 10ml",
    rating: 5,
    comment: "Tư vấn Zalo nhiệt tình, chọn trúng 3 mùi hợp gu. Mua chiết dùng thử trước rồi chắc chắn quay lại lấy chai Fullbox Khamrah."
  }
];

/**
 * Danh sách Mã giảm giá / Voucher — bạn có thể thêm, sửa hoặc xóa mã tại đây.
 * type:
 *   - "fixed"    : giảm số tiền cố định (value = số tiền VNĐ)
 *   - "percent"  : giảm theo % (value = phần trăm, maxDiscount = giảm tối đa)
 *   - "freeship" : miễn phí giao hàng toàn quốc
 */
window.DUBAI_VOUCHERS = [
  {
    code: "KICA30",
    type: "fixed",
    value: 30000,
    minOrder: 500000,
    desc: "Giảm 30.000đ cho đơn từ 500.000đ"
  },
  {
    code: "DUBAI10",
    type: "percent",
    value: 10,
    maxDiscount: 100000,
    minOrder: 300000,
    desc: "Giảm 10% (tối đa 100.000đ) cho đơn từ 300.000đ"
  },
  {
    code: "FREESHIP",
    type: "freeship",
    value: 0,
    minOrder: 100000,
    desc: "Miễn phí giao hàng toàn quốc"
  }
];
