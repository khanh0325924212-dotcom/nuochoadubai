(() => {
  const CONFIG = window.DUBAI_CONFIG || {};
  const BANNERS = window.DUBAI_BANNERS || [];
  const CATEGORIES = window.DUBAI_CATEGORIES || [];
  const REVIEWS = window.DUBAI_REVIEWS || [];
  const VOUCHERS = [...(window.DUBAI_VOUCHERS || []), ...(CONFIG.vouchers || [])];
  let PRODUCTS = Array.isArray(window.DUBAI_PRODUCTS) ? [...window.DUBAI_PRODUCTS] : [];
  const STORAGE_KEY = "kicashop_dubai_cart_v1";
  const SHEET_CACHE_KEY = "kicashop_dubai_sheet_products_v1";

  const state = {
    slideIndex: 0,
    brandFilter: "all",
    priceFilter: "all",
    sortBy: "default",
    quiz: { gender: "", scent: "", occasion: "" },
    appliedVoucherCode: "",
    cart: loadCart(), // { "productId::variantIndex": qty }
    lastOrderText: ""
  };

  // DOM
  const sliderTrackEl = document.getElementById("sliderTrack");
  const sliderDotsEl = document.getElementById("sliderDots");
  const catContainerEl = document.getElementById("categorySectionsContainer");
  const reviewsGridEl = document.getElementById("reviewsGrid");
  const searchInputEl = document.getElementById("searchInput");
  const searchResultsSectionEl = document.getElementById("searchResultsSection");
  const searchResultsTitleEl = document.getElementById("searchResultsTitle");
  const searchResultsSubEl = document.getElementById("searchResultsSub");
  const searchResultsGridEl = document.getElementById("searchResultsGrid");
  const brandFilterPillsEl = document.getElementById("brandFilterPills");
  const priceFilterPillsEl = document.getElementById("priceFilterPills");
  const sortSelectEl = document.getElementById("sortSelect");
  const quizResultEl = document.getElementById("quizResult");
  const quizResultHeadingEl = document.getElementById("quizResultHeading");
  const quizResultGridEl = document.getElementById("quizResultGrid");
  const resetQuizBtnEl = document.getElementById("resetQuizBtn");

  const headerCartCountEl = document.getElementById("headerCartCount");
  const mobileCartBarEl = document.getElementById("mobileCartBar");
  const mobileCartCountEl = document.getElementById("mobileCartCount");
  const mobileCartTotalEl = document.getElementById("mobileCartTotal");

  const cartDrawerEl = document.getElementById("cartDrawer");
  const cartItemsEl = document.getElementById("cartItemsContainer");
  const freeshipBannerEl = document.getElementById("freeshipBanner");
  const checkoutFormEl = document.getElementById("checkoutForm");
  const summaryItemCountEl = document.getElementById("summaryItemCount");
  const summarySubtotalEl = document.getElementById("summarySubtotal");
  const summaryDiscountRowEl = document.getElementById("summaryDiscountRow");
  const summaryDiscountLabelEl = document.getElementById("summaryDiscountLabel");
  const summaryDiscountValueEl = document.getElementById("summaryDiscountValue");
  const summaryShippingEl = document.getElementById("summaryShipping");
  const summaryTotalPriceEl = document.getElementById("summaryTotalPrice");
  const submitOrderBtnEl = document.getElementById("submitOrderBtn");
  const voucherInputEl = document.getElementById("voucherInput");
  const applyVoucherBtnEl = document.getElementById("applyVoucherBtn");
  const removeVoucherBtnEl = document.getElementById("removeVoucherBtn");
  const voucherMsgEl = document.getElementById("voucherMsg");

  const productModalEl = document.getElementById("productModal");
  const productModalBodyEl = document.getElementById("productModalBody");

  const successModalEl = document.getElementById("successModal");
  const successOrderCodeEl = document.getElementById("successOrderCode");
  const successStatusMsgEl = document.getElementById("successStatusMsg");
  const successOrderTextEl = document.getElementById("successOrderText");
  const successZaloBtnEl = document.getElementById("successZaloBtn");
  const vietqrBoxEl = document.getElementById("vietqrBox");
  const vietqrImgEl = document.getElementById("vietqrImg");
  const vietqrMetaEl = document.getElementById("vietqrMeta");
  const copyBankAccBtnEl = document.getElementById("copyBankAccBtn");

  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  let slideTimer = null;

  function formatVND(amount) {
    return new Intl.NumberFormat("vi-VN").format(amount) + "đ";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
    } catch {
      // ignore
    }
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  }

  function cartKey(productId, variantIdx) {
    return `${productId}::${variantIdx}`;
  }

  function addToCart(productId, variantIdx = 0, delta = 1) {
    const key = cartKey(productId, variantIdx);
    const next = (state.cart[key] || 0) + delta;
    if (next <= 0) {
      delete state.cart[key];
    } else {
      state.cart[key] = next;
    }
    saveCart();
    renderCart();
  }

  function getCartEntries() {
    const list = [];
    for (const [key, qty] of Object.entries(state.cart)) {
      if (qty <= 0) continue;
      const [productId, varStr] = key.split("::");
      const variantIdx = Number(varStr) || 0;
      const product = PRODUCTS.find((p) => p.id === productId);
      if (!product) continue;
      const variant = product.variants[variantIdx] || product.variants[0];
      list.push({ key, product, variantIdx, variant, qty });
    }
    return list;
  }

  function evaluateVoucher(code, subtotal) {
    const clean = String(code || "").trim().toUpperCase();
    if (!clean) return { valid: false, reason: "" };
    const found = VOUCHERS.find((v) => String(v.code || "").toUpperCase() === clean);
    if (!found) {
      return { valid: false, reason: `Mã "${clean}" không tồn tại hoặc đã hết hạn.` };
    }
    const minOrder = Number(found.minOrder) || 0;
    if (subtotal < minOrder) {
      return {
        valid: false,
        reason: `Mã ${found.code} áp dụng cho đơn từ ${formatVND(minOrder)} (còn thiếu ${formatVND(minOrder - subtotal)}).`
      };
    }
    let discount = 0;
    if (found.type === "fixed") {
      discount = Math.min(subtotal, Number(found.value) || 0);
    } else if (found.type === "percent") {
      const pct = Math.round((subtotal * (Number(found.value) || 0)) / 100);
      discount = found.maxDiscount ? Math.min(pct, Number(found.maxDiscount)) : pct;
      discount = Math.min(subtotal, discount);
    }
    return {
      valid: true,
      voucher: found,
      discount,
      freeShip: found.type === "freeship",
      message: `Đã áp dụng mã ${found.code}: ${found.desc || (discount > 0 ? `giảm ${formatVND(discount)}` : "ưu đãi đặc biệt")}.`
    };
  }

  function getCartMetrics() {
    const entries = getCartEntries();
    let totalQty = 0;
    let subtotal = 0;
    for (const item of entries) {
      totalQty += item.qty;
      subtotal += item.variant.price * item.qty;
    }
    const voucherEval = state.appliedVoucherCode
      ? evaluateVoucher(state.appliedVoucherCode, subtotal)
      : { valid: false, discount: 0, freeShip: false };
    const discount = voucherEval.valid ? voucherEval.discount : 0;
    const totalPrice = Math.max(0, subtotal - discount);
    return { entries, totalQty, subtotal, discount, totalPrice, voucherEval };
  }

  // ===== Banner Slider =====
  function renderSlider() {
    if (!BANNERS.length) return;
    sliderTrackEl.innerHTML = BANNERS.map((b, idx) => {
      const HeadingTag = idx === 0 ? "h1" : "h2";
      return `
        <div class="slide">
          <img class="slide-bg" src="${b.image}" alt="${escapeHtml(b.title)}" width="1440" height="810">
          <div class="slide-overlay"></div>
          <div class="container">
            <div class="slide-content">
              <p class="slide-eyebrow">${escapeHtml(b.eyebrow)}</p>
              <${HeadingTag}>${escapeHtml(b.title)}</${HeadingTag}>
              <p>${escapeHtml(b.desc)}</p>
              <a href="${b.ctaHref}" class="btn btn-gold">${escapeHtml(b.ctaText)}</a>
            </div>
          </div>
        </div>
      `;
    }).join("");

    sliderDotsEl.innerHTML = BANNERS.map(
      (_, idx) =>
        `<button type="button" class="slider-dot ${idx === 0 ? "is-active" : ""}" data-slide="${idx}" aria-label="Xem banner ${idx + 1}"></button>`
    ).join("");

    startAutoSlide();
  }

  function goToSlide(idx) {
    if (!BANNERS.length) return;
    state.slideIndex = (idx + BANNERS.length) % BANNERS.length;
    sliderTrackEl.style.transform = `translateX(-${state.slideIndex * 100}%)`;
    sliderDotsEl.querySelectorAll(".slider-dot").forEach((dot, i) => {
      dot.classList.toggle("is-active", i === state.slideIndex);
    });
  }

  function startAutoSlide() {
    clearInterval(slideTimer);
    slideTimer = setInterval(() => goToSlide(state.slideIndex + 1), 5500);
  }

  // ===== Product Cards =====
  function productCardHtml(product) {
    const defaultVar = product.variants[0];
    const hasMulti = product.variants.length > 1;
    const minPrice = Math.min(...product.variants.map((v) => v.price));

    return `
      <article class="product-card">
        <button type="button" class="product-thumb" data-action="detail" data-id="${product.id}" aria-label="Xem chi tiết ${escapeHtml(product.name)}">
          <img src="${product.image}" alt="${escapeHtml(product.name)}" width="750" height="1000" loading="lazy">
          ${product.badge ? `<span class="product-badge">${escapeHtml(product.badge)}</span>` : ""}
        </button>
        <div class="product-body">
          <span class="product-brand">${escapeHtml(product.brand)} · Lưu hương ${escapeHtml(product.longevity)}</span>
          <button type="button" class="product-title-btn" data-action="detail" data-id="${product.id}">
            ${escapeHtml(product.name)}
          </button>
          <p class="product-desc">${escapeHtml(product.shortDesc)}</p>
          <div class="product-price-row">
            <span class="product-price">${hasMulti ? `Từ ${formatVND(minPrice)}` : formatVND(defaultVar.price)}</span>
            <span class="product-size-hint">${escapeHtml(defaultVar.label)}</span>
          </div>
          <div class="product-card-actions">
            <button type="button" class="card-add-btn" data-action="quick-add" data-id="${product.id}">
              + Chọn mua
            </button>
            <button type="button" class="card-detail-btn" data-action="detail" data-id="${product.id}">
              Tầng hương
            </button>
          </div>
        </div>
      </article>
    `;
  }

  // ===== Scent Finder Quiz =====
  function scoreProductForQuiz(product, quiz) {
    let score = 0;
    const reasons = [];
    const fullText = [
      product.name,
      product.shortDesc,
      product.occasion,
      product.badge,
      product.notes ? product.notes.top : "",
      product.notes ? product.notes.middle : "",
      product.notes ? product.notes.base : ""
    ]
      .join(" ")
      .toLowerCase();

    if (quiz.gender === "nu") {
      if (product.category === "nu") { score += 5; reasons.push("Chuẩn dòng Nữ"); }
      else if (product.category === "tinh-dau-unisex") { score += 2; }
    } else if (quiz.gender === "nam") {
      if (product.category === "nam") { score += 5; reasons.push("Chuẩn dòng Nam"); }
      else if (product.category === "tinh-dau-unisex") { score += 2; }
    } else if (quiz.gender === "unisex") {
      if (product.category === "tinh-dau-unisex") { score += 5; reasons.push("Dòng Unisex / Tinh dầu"); }
      else if (/unisex/i.test(fullText)) { score += 4; }
    } else if (quiz.gender === "any") {
      score += 2;
    }

    const scentMap = {
      sweet: { regex: /vani|caramel|ngọt|mật ong|chà là|kẹo|sữa|quế|tonka|sô-cô-la/i, label: "Đúng tông ngọt ấm" },
      fresh: { regex: /tươi|mát|cam|chanh|quýt|bưởi|dứa|táo|sạch|mùa hè|nho/i, label: "Đúng tông tươi mát" },
      floral: { regex: /hoa hồng|hoa nhài|hoa lan|hoa trắng|hoa cam|thanh lịch|tiểu thư|dịu/i, label: "Đúng tông hoa thanh lịch" },
      woody: { regex: /trầm|oud|gỗ|tiêu|cà phê|khói|hổ phách|hoắc hương|mạnh mẽ|quyền lực/i, label: "Đúng tông trầm sang" }
    };
    if (quiz.scent && scentMap[quiz.scent]) {
      if (scentMap[quiz.scent].regex.test(fullText)) {
        score += 4;
        reasons.push(scentMap[quiz.scent].label);
      }
    }

    const occMap = {
      daily: { regex: /đi làm|công sở|văn phòng|hằng ngày|dễ dùng/i, label: "Hợp dùng đi làm" },
      date: { regex: /hẹn hò|đi chơi|cuốn hút|nịnh mũi/i, label: "Hợp đi hẹn hò" },
      party: { regex: /tiệc|sự kiện|quà tặng|sang trọng|nổi bật/i, label: "Hợp tiệc tối / quà tặng" }
    };
    if (quiz.occasion && occMap[quiz.occasion]) {
      if (occMap[quiz.occasion].regex.test(fullText)) {
        score += 3;
        reasons.push(occMap[quiz.occasion].label);
      }
    }

    return { product, score, reason: reasons.slice(0, 2).join(" · ") || "Mùi hương được yêu thích" };
  }

  function renderQuizResults() {
    if (!quizResultEl || !quizResultGridEl) return;
    const { gender, scent, occasion } = state.quiz;
    const anyChosen = Boolean(gender || scent || occasion);
    if (resetQuizBtnEl) resetQuizBtnEl.hidden = !anyChosen;

    if (!anyChosen) {
      quizResultEl.hidden = true;
      return;
    }

    const ranked = PRODUCTS.map((p) => scoreProductForQuiz(p, state.quiz))
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);

    quizResultEl.hidden = false;
    quizResultHeadingEl.textContent = "Top 3 chai hợp gu nhất dành cho bạn:";
    quizResultGridEl.innerHTML = ranked
      .map(({ product, reason }) => {
        const minPrice = Math.min(...product.variants.map((v) => v.price));
        return `
          <article class="product-card">
            <button type="button" class="product-thumb" data-action="detail" data-id="${product.id}">
              <img src="${product.image}" alt="${escapeHtml(product.name)}" width="750" height="1000" loading="lazy">
              ${product.badge ? `<span class="product-badge">${escapeHtml(product.badge)}</span>` : ""}
            </button>
            <div class="product-body">
              <span class="quiz-match-tag">${escapeHtml(reason)}</span>
              <button type="button" class="product-title-btn" data-action="detail" data-id="${product.id}">
                ${escapeHtml(product.name)}
              </button>
              <p class="product-desc">${escapeHtml(product.shortDesc)}</p>
              <div class="product-price-row">
                <span class="product-price">Từ ${formatVND(minPrice)}</span>
                <span class="product-size-hint">Lưu hương ${escapeHtml(product.longevity)}</span>
              </div>
              <button type="button" class="card-add-btn" data-action="detail" data-id="${product.id}">
                Xem tầng hương & Chọn mua
              </button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderReviews() {
    if (!reviewsGridEl) return;
    if (!REVIEWS.length) {
      const sec = document.getElementById("danh-gia");
      if (sec) sec.hidden = true;
      return;
    }
    reviewsGridEl.innerHTML = REVIEWS.map((r) => {
      const stars = "★".repeat(Math.max(1, Math.min(5, r.rating || 5)));
      return `
        <article class="review-card">
          <div class="review-stars" aria-label="${r.rating || 5} sao">${stars}</div>
          <p class="review-comment">“${escapeHtml(r.comment)}”</p>
          <span class="review-product">Đã mua: ${escapeHtml(r.product)}</span>
          <div class="review-author">
            <strong>${escapeHtml(r.name)}</strong>
            <span>${escapeHtml(r.area)}</span>
          </div>
        </article>
      `;
    }).join("");
  }

  function renderCategorySections() {
    catContainerEl.innerHTML = CATEGORIES.map((cat) => {
      const items = PRODUCTS.filter((p) => p.category === cat.id);
      if (!items.length) return "";
      return `
        <section class="category-section" id="danh-muc-${cat.id}">
          <div class="container">
            <div class="cat-heading">
              <h2>${escapeHtml(cat.title)}</h2>
              <p class="cat-subtitle">${escapeHtml(cat.subtitle)}</p>
            </div>
            <div class="product-grid">
              ${items.map(productCardHtml).join("")}
            </div>
          </div>
        </section>
      `;
    }).join("");
  }

  function renderBrandFilters() {
    if (!brandFilterPillsEl) return;
    const brands = Array.from(new Set(PRODUCTS.map((p) => (p.brand || "").trim()).filter(Boolean)));
    const allBrands = [{ value: "all", label: "Tất cả" }, ...brands.map((b) => ({ value: b, label: b }))];
    brandFilterPillsEl.innerHTML = allBrands
      .map(
        (b) => `
      <button type="button" class="pill-btn ${state.brandFilter === b.value ? "is-active" : ""}" data-brand="${escapeHtml(b.value)}">
        ${escapeHtml(b.label)}
      </button>
    `
      )
      .join("");
  }

  function getProductBasePrice(product) {
    // Giá bản chính (Fullbox / bản đầu tiên) để lọc theo khoảng giá chính xác
    return product.variants && product.variants[0] ? product.variants[0].price : 0;
  }

  function matchesPriceFilter(product, filter) {
    if (filter === "all") return true;
    const variants = product.variants || [];
    const mainPrice = getProductBasePrice(product);
    if (filter === "chiet") {
      return variants.some((v) => /chiết|10ml|12ml|15ml|bỏ túi/i.test(v.label));
    }
    if (filter === "under-500") return mainPrice < 500000;
    if (filter === "500-800") return mainPrice >= 500000 && mainPrice <= 800000;
    if (filter === "over-800") return mainPrice > 800000;
    return true;
  }

  function applyFilters() {
    const kw = (searchInputEl.value || "").trim().toLowerCase();
    const isFiltering =
      Boolean(kw) ||
      state.brandFilter !== "all" ||
      state.priceFilter !== "all" ||
      state.sortBy !== "default";

    if (!isFiltering) {
      searchResultsSectionEl.hidden = true;
      catContainerEl.hidden = false;
      return;
    }

    let matches = PRODUCTS.filter((p) => {
      if (state.brandFilter !== "all" && p.brand !== state.brandFilter) return false;
      if (!matchesPriceFilter(p, state.priceFilter)) return false;
      if (!kw) return true;
      const text = [
        p.name,
        p.brand,
        p.shortDesc,
        p.occasion,
        p.notes.top,
        p.notes.middle,
        p.notes.base
      ]
        .join(" ")
        .toLowerCase();
      return text.includes(kw);
    });

    if (state.sortBy === "price-asc") {
      matches = [...matches].sort((a, b) => getProductBasePrice(a) - getProductBasePrice(b));
    } else if (state.sortBy === "price-desc") {
      matches = [...matches].sort((a, b) => getProductBasePrice(b) - getProductBasePrice(a));
    }

    catContainerEl.hidden = true;
    searchResultsSectionEl.hidden = false;

    const titleParts = [];
    if (state.brandFilter !== "all") titleParts.push(`Hãng ${state.brandFilter}`);
    if (state.priceFilter === "chiet") titleParts.push("Có chiết / Bỏ túi");
    if (state.priceFilter === "under-500") titleParts.push("Dưới 500k");
    if (state.priceFilter === "500-800") titleParts.push("500k – 800k");
    if (state.priceFilter === "over-800") titleParts.push("Trên 800k");
    if (kw) titleParts.push(`"${searchInputEl.value.trim()}"`);

    searchResultsTitleEl.textContent = titleParts.length
      ? `Lọc: ${titleParts.join(" · ")}`
      : "Tất cả sản phẩm (đã sắp xếp)";
    searchResultsSubEl.textContent = `Tìm thấy ${matches.length} sản phẩm phù hợp.`;

    if (matches.length === 0) {
      searchResultsGridEl.innerHTML = `<p style="grid-column:1/-1;color:var(--ink-sub)">Chưa có chai nào khớp bộ lọc này. Bạn thử đổi hãng hoặc mức giá khác nhé.</p>`;
    } else {
      searchResultsGridEl.innerHTML = matches.map(productCardHtml).join("");
    }
  }

  // ===== Product Detail Modal =====
  function openProductModal(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    let selectedVariantIdx = 0;

    function paintModal() {
      const variant = product.variants[selectedVariantIdx];
      productModalBodyEl.innerHTML = `
        <div class="modal-product-grid">
          <div class="modal-product-img">
            <img src="${product.image}" alt="${escapeHtml(product.name)}" width="750" height="1000">
          </div>
          <div class="modal-product-info">
            <span class="product-brand">${escapeHtml(product.brand)} · Lưu hương ${escapeHtml(product.longevity)}</span>
            <h2 id="modalProductTitle">${escapeHtml(product.name)}</h2>
            <div class="modal-price">${formatVND(variant.price)}</div>
            <p style="margin:0;color:var(--ink-sub);font-size:14px">${escapeHtml(product.shortDesc)}</p>

            <div>
              <div style="font-size:12.5px;font-weight:600;margin-bottom:6px">Chọn dung tích:</div>
              <div class="variant-group">
                ${product.variants
                  .map(
                    (v, i) => `
                  <button type="button" class="variant-btn ${i === selectedVariantIdx ? "is-active" : ""}" data-variant-idx="${i}">
                    ${escapeHtml(v.label)} — ${formatVND(v.price)}
                  </button>
                `
                  )
                  .join("")}
              </div>
            </div>

            <div class="notes-box">
              <div><strong>Hương đầu:</strong> ${escapeHtml(product.notes.top)}</div>
              <div><strong>Hương giữa:</strong> ${escapeHtml(product.notes.middle)}</div>
              <div><strong>Hương cuối:</strong> ${escapeHtml(product.notes.base)}</div>
              <div><strong>Phù hợp:</strong> ${escapeHtml(product.occasion)}</div>
            </div>

            <button type="button" class="btn btn-primary btn-full" id="modalAddBtn" style="margin-top:auto">
              Thêm vào giỏ — ${formatVND(variant.price)}
            </button>
          </div>
        </div>
      `;

      productModalBodyEl.querySelectorAll("[data-variant-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedVariantIdx = Number(btn.dataset.variantIdx);
          paintModal();
        });
      });

      document.getElementById("modalAddBtn").addEventListener("click", () => {
        addToCart(product.id, selectedVariantIdx, 1);
        closeModal(productModalEl);
        showToast(`Đã thêm ${product.name} (${variant.label})`);
      });
    }

    paintModal();
    openModal(productModalEl);
  }

  // ===== Cart Drawer =====
  function renderCart() {
    const { entries, totalQty, subtotal, discount, totalPrice, voucherEval } = getCartMetrics();
    const threshold = CONFIG.freeShipThresholdQty || 2;
    const isFreeShip = totalQty >= threshold || Boolean(voucherEval.valid && voucherEval.freeShip);

    headerCartCountEl.textContent = String(totalQty);
    mobileCartCountEl.textContent = String(totalQty);
    mobileCartTotalEl.textContent = formatVND(totalPrice);
    mobileCartBarEl.hidden = totalQty === 0;
    document.body.classList.toggle("has-cart", totalQty > 0);

    if (totalQty === 0) {
      freeshipBannerEl.textContent = `Chọn từ ${threshold} sản phẩm để được miễn phí giao hàng toàn quốc.`;
      freeshipBannerEl.classList.remove("is-unlocked");
    } else if (totalQty < threshold) {
      freeshipBannerEl.textContent = `Thêm ${threshold - totalQty} sản phẩm nữa để được Freeship toàn quốc.`;
      freeshipBannerEl.classList.remove("is-unlocked");
    } else {
      freeshipBannerEl.textContent = `Đơn của bạn (${totalQty} sản phẩm) đã được Freeship toàn quốc.`;
      freeshipBannerEl.classList.add("is-unlocked");
    }

    if (!entries.length) {
      cartItemsEl.innerHTML = `
        <div class="cart-empty">
          <p>Giỏ hàng của bạn đang trống.</p>
          <p>Hãy chọn mùi hương yêu thích (có cả Fullbox & chiết 10ml) nhé.</p>
        </div>
      `;
      checkoutFormEl.hidden = true;
      return;
    }

    cartItemsEl.innerHTML = entries
      .map(
        ({ key, product, variant, qty }) => `
        <div class="cart-item">
          <img src="${product.image}" alt="${escapeHtml(product.name)}" width="64" height="82">
          <div>
            <div class="cart-item-head">
              <span class="cart-item-name">${escapeHtml(product.name)}</span>
              <button type="button" class="cart-remove-btn" data-cart-action="remove" data-key="${escapeHtml(key)}">Xóa</button>
            </div>
            <div class="cart-item-variant">${escapeHtml(variant.label)} · ${formatVND(variant.price)}</div>
            <div class="cart-item-foot">
              <div class="qty-control">
                <button type="button" class="qty-btn" data-cart-action="dec" data-key="${escapeHtml(key)}" aria-label="Giảm 1">−</button>
                <span class="qty-value">${qty}</span>
                <button type="button" class="qty-btn" data-cart-action="inc" data-key="${escapeHtml(key)}" aria-label="Tăng 1">+</button>
              </div>
              <span class="cart-item-subtotal">${formatVND(variant.price * qty)}</span>
            </div>
          </div>
        </div>
      `
      )
      .join("");

    summaryItemCountEl.textContent = `${totalQty} sản phẩm`;
    if (summarySubtotalEl) summarySubtotalEl.textContent = formatVND(subtotal);

    if (summaryDiscountRowEl) {
      if (voucherEval.valid && discount > 0) {
        summaryDiscountRowEl.hidden = false;
        summaryDiscountLabelEl.textContent = `Giảm giá (${voucherEval.voucher.code})`;
        summaryDiscountValueEl.textContent = `-${formatVND(discount)}`;
      } else {
        summaryDiscountRowEl.hidden = true;
      }
    }

    if (voucherMsgEl) {
      if (state.appliedVoucherCode) {
        voucherMsgEl.hidden = false;
        if (voucherEval.valid) {
          voucherMsgEl.textContent = voucherEval.message;
          voucherMsgEl.className = "voucher-msg is-ok";
          if (applyVoucherBtnEl) applyVoucherBtnEl.hidden = true;
          if (voucherInputEl) voucherInputEl.readOnly = true;
        } else {
          voucherMsgEl.textContent = voucherEval.reason;
          voucherMsgEl.className = "voucher-msg is-err";
          if (applyVoucherBtnEl) applyVoucherBtnEl.hidden = false;
          if (voucherInputEl) voucherInputEl.readOnly = false;
        }
        if (removeVoucherBtnEl) removeVoucherBtnEl.hidden = false;
      } else {
        voucherMsgEl.hidden = true;
        if (applyVoucherBtnEl) applyVoucherBtnEl.hidden = false;
        if (removeVoucherBtnEl) removeVoucherBtnEl.hidden = true;
        if (voucherInputEl) voucherInputEl.readOnly = false;
      }
    }

    summaryShippingEl.textContent = isFreeShip
      ? voucherEval.valid && voucherEval.freeShip && totalQty < threshold
        ? `Miễn phí (Mã ${voucherEval.voucher.code})`
        : "Miễn phí toàn quốc"
      : "Báo phí khi xác nhận";
    summaryTotalPriceEl.textContent = formatVND(totalPrice);
    checkoutFormEl.hidden = false;
  }

  function openModal(el) {
    el.hidden = false;
    el.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal(el) {
    el.hidden = true;
    el.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function generateOrderCode() {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    const stamp = `${pad(now.getDate())}${pad(now.getMonth() + 1)}-${pad(now.getHours())}${pad(now.getMinutes())}`;
    const rand = Math.floor(10 + Math.random() * 90);
    return `DB-${stamp}${rand}`;
  }

  function buildOrderMessage(order) {
    const itemLines = order.items
      .map((i) => `• ${i.name} (${i.variant}) × ${i.qty} = ${formatVND(i.subtotal)}`)
      .join("\n");

    const lines = [
      `ĐƠN HÀNG MỚI — ${CONFIG.brandName || "kicashop Dubai"}`,
      `Mã đơn: ${order.orderCode}`,
      `--------------------`,
      itemLines,
      `--------------------`,
      `Tổng số lượng: ${order.totalQty} sản phẩm`,
      ...(order.voucherCode
        ? [
            `Tạm tính: ${formatVND(order.subtotal)}`,
            `Mã giảm giá: ${order.voucherCode}${order.discount > 0 ? ` (-${formatVND(order.discount)})` : " (Freeship)"}`
          ]
        : []),
      `Tổng thanh toán: ${formatVND(order.totalPrice)}`,
      `Giao hàng: ${order.shippingNote}`,
      `Khách hàng: ${order.customerName}`,
      `SĐT: ${order.customerPhone}`,
      `Địa chỉ: ${order.customerAddress}`
    ];
    if (order.customerNote) lines.push(`Ghi chú: ${order.customerNote}`);
    return lines.join("\n");
  }

  async function sendToGoogleSheets(order) {
    const url = (CONFIG.googleSheetsWebAppUrl || "").trim();
    if (!url) return { sent: false };
    try {
      await fetch(url, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(order)
      });
      return { sent: true };
    } catch {
      return { sent: false };
    }
  }

  async function copyToClipboard(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // fallback
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  // ===== Event listeners =====
  document.getElementById("sliderPrev").addEventListener("click", () => {
    goToSlide(state.slideIndex - 1);
    startAutoSlide();
  });

  document.getElementById("sliderNext").addEventListener("click", () => {
    goToSlide(state.slideIndex + 1);
    startAutoSlide();
  });

  sliderDotsEl.addEventListener("click", (e) => {
    const dot = e.target.closest("[data-slide]");
    if (!dot) return;
    goToSlide(Number(dot.dataset.slide));
    startAutoSlide();
  });

  function handleProductAreaClick(e) {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const { action, id } = btn.dataset;
    if (action === "detail" || action === "quick-add") {
      // Mở modal chọn dung tích nếu sản phẩm có nhiều dung tích, hoặc thêm nhanh nếu 1 dung tích
      const product = PRODUCTS.find((p) => p.id === id);
      if (!product) return;
      if (action === "quick-add" && product.variants.length === 1) {
        addToCart(product.id, 0, 1);
        showToast(`Đã thêm ${product.name}`);
      } else {
        openProductModal(id);
      }
    }
  }

  catContainerEl.addEventListener("click", handleProductAreaClick);
  searchResultsGridEl.addEventListener("click", handleProductAreaClick);
  if (quizResultGridEl) quizResultGridEl.addEventListener("click", handleProductAreaClick);

  document.querySelectorAll("[data-quiz-group]").forEach((groupEl) => {
    groupEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".quiz-opt");
      if (!btn) return;
      const group = groupEl.dataset.quizGroup;
      const val = btn.dataset.value;
      state.quiz[group] = state.quiz[group] === val ? "" : val;
      groupEl.querySelectorAll(".quiz-opt").forEach((b) => {
        b.classList.toggle("is-active", b.dataset.value === state.quiz[group]);
      });
      renderQuizResults();
    });
  });

  if (resetQuizBtnEl) {
    resetQuizBtnEl.addEventListener("click", () => {
      state.quiz = { gender: "", scent: "", occasion: "" };
      document.querySelectorAll(".quiz-opt").forEach((b) => b.classList.remove("is-active"));
      renderQuizResults();
    });
  }

  searchInputEl.addEventListener("input", () => applyFilters());

  if (brandFilterPillsEl) {
    brandFilterPillsEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-brand]");
      if (!btn) return;
      state.brandFilter = btn.dataset.brand;
      renderBrandFilters();
      applyFilters();
    });
  }

  if (priceFilterPillsEl) {
    priceFilterPillsEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-price]");
      if (!btn) return;
      state.priceFilter = btn.dataset.price;
      priceFilterPillsEl.querySelectorAll(".pill-btn").forEach((b) => {
        b.classList.toggle("is-active", b.dataset.price === state.priceFilter);
      });
      applyFilters();
    });
  }

  if (sortSelectEl) {
    sortSelectEl.addEventListener("change", (e) => {
      state.sortBy = e.target.value;
      applyFilters();
    });
  }

  document.getElementById("clearSearchBtn").addEventListener("click", () => {
    searchInputEl.value = "";
    state.brandFilter = "all";
    state.priceFilter = "all";
    state.sortBy = "default";
    if (sortSelectEl) sortSelectEl.value = "default";
    renderBrandFilters();
    if (priceFilterPillsEl) {
      priceFilterPillsEl.querySelectorAll(".pill-btn").forEach((b) => {
        b.classList.toggle("is-active", b.dataset.price === "all");
      });
    }
    applyFilters();
  });

  cartItemsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cart-action]");
    if (!btn) return;
    const { cartAction, key } = btn.dataset;
    const [productId, varIdx] = key.split("::");
    if (cartAction === "inc") addToCart(productId, Number(varIdx), 1);
    if (cartAction === "dec") addToCart(productId, Number(varIdx), -1);
    if (cartAction === "remove") {
      delete state.cart[key];
      saveCart();
      renderCart();
    }
  });

  document.getElementById("openCartBtn").addEventListener("click", () => openModal(cartDrawerEl));
  document.getElementById("mobileCartBtn").addEventListener("click", () => openModal(cartDrawerEl));
  document.getElementById("closeCartBtn").addEventListener("click", () => closeModal(cartDrawerEl));
  document.getElementById("closeProductModal").addEventListener("click", () => closeModal(productModalEl));
  document.getElementById("closeSuccessModal").addEventListener("click", () => closeModal(successModalEl));

  [cartDrawerEl, productModalEl, successModalEl].forEach((el) => {
    el.addEventListener("click", (e) => {
      if (e.target === el) closeModal(el);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      [cartDrawerEl, productModalEl, successModalEl].forEach((el) => {
        if (!el.hidden) closeModal(el);
      });
    }
  });

  checkoutFormEl.addEventListener("submit", async (e) => {
    e.preventDefault();
    const { entries, totalQty, subtotal, discount, totalPrice, voucherEval } = getCartMetrics();
    if (!entries.length) return;

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const address = document.getElementById("customerAddress").value.trim();
    const rawNote = document.getElementById("customerNote").value.trim();
    if (!name || !phone || !address) {
      showToast("Vui lòng nhập đủ tên, SĐT và địa chỉ nhận hàng.");
      return;
    }

    submitOrderBtnEl.disabled = true;
    submitOrderBtnEl.textContent = "Đang tạo đơn hàng...";

    const threshold = CONFIG.freeShipThresholdQty || 2;
    const voucherCode = voucherEval.valid ? voucherEval.voucher.code : "";
    const isFreeShip = totalQty >= threshold || Boolean(voucherEval.valid && voucherEval.freeShip);
    const noteWithVoucher = voucherCode
      ? `${rawNote ? rawNote + " | " : ""}Voucher: ${voucherCode}${discount > 0 ? ` (-${formatVND(discount)})` : " (Freeship)"}`
      : rawNote;

    const order = {
      orderCode: generateOrderCode(),
      createdAt: new Date().toLocaleString("vi-VN"),
      customerName: name,
      customerPhone: phone,
      customerAddress: address,
      customerNote: noteWithVoucher,
      voucherCode,
      subtotal,
      discount,
      totalQty,
      totalPrice,
      shippingNote: isFreeShip ? "Freeship toàn quốc" : "Báo phí theo khu vực",
      items: entries.map(({ product, variant, qty }) => ({
        id: product.id,
        name: product.name,
        variant: variant.label,
        qty,
        price: variant.price,
        subtotal: variant.price * qty
      }))
    };

    const orderText = buildOrderMessage(order);
    state.lastOrderText = orderText;

    const [sheetRes, copied] = await Promise.all([
      sendToGoogleSheets(order),
      copyToClipboard(orderText)
    ]);

    state.cart = {};
    state.appliedVoucherCode = "";
    if (voucherInputEl) voucherInputEl.value = "";
    saveCart();
    renderCart();
    checkoutFormEl.reset();

    submitOrderBtnEl.disabled = false;
    submitOrderBtnEl.textContent = "Đặt hàng & Mở Zalo gửi shop";
    closeModal(cartDrawerEl);

    successOrderCodeEl.textContent = `Mã đơn: ${order.orderCode}`;
    successOrderTextEl.textContent = orderText;
    successZaloBtnEl.href = CONFIG.zaloUrl || "https://zalo.me/0818616361";

    // Hiển thị VietQR nếu shop đã cấu hình số tài khoản trong config.js
    const qr = CONFIG.vietQR || {};
    if (qr.bankId && qr.accountNo) {
      const bankId = encodeURIComponent(qr.bankId.trim());
      const accNo = encodeURIComponent(qr.accountNo.trim());
      const addInfo = encodeURIComponent(order.orderCode);
      const accName = encodeURIComponent((qr.accountName || "").trim());
      vietqrImgEl.src = `https://img.vietqr.io/image/${bankId}-${accNo}-compact2.png?amount=${order.totalPrice}&addInfo=${addInfo}&accountName=${accName}`;
      vietqrMetaEl.innerHTML = `
        <div>Ngân hàng: <strong>${escapeHtml(qr.bankId)}</strong> · STK: <strong>${escapeHtml(qr.accountNo)}</strong></div>
        ${qr.accountName ? `<div>Chủ TK: <strong>${escapeHtml(qr.accountName)}</strong></div>` : ""}
        <div>Số tiền: <strong>${formatVND(order.totalPrice)}</strong> · Nội dung: <strong>${escapeHtml(order.orderCode)}</strong></div>
      `;
      vietqrBoxEl.hidden = false;
    } else {
      vietqrBoxEl.hidden = true;
    }

    const msgParts = [];
    if (sheetRes.sent) msgParts.push("Đơn đã được lưu vào hệ thống của shop.");
    msgParts.push(
      copied
        ? "Nội dung đơn đã được sao chép sẵn — bạn bấm mở Zalo rồi Dán (Paste) gửi shop nhé."
        : "Hãy bấm sao chép bên dưới rồi gửi qua Zalo để shop xác nhận nhanh."
    );
    successStatusMsgEl.textContent = msgParts.join(" ");
    openModal(successModalEl);
  });

  document.getElementById("copyOrderAgainBtn").addEventListener("click", async () => {
    if (!state.lastOrderText) return;
    const ok = await copyToClipboard(state.lastOrderText);
    showToast(ok ? "Đã sao chép nội dung đơn hàng" : "Không thể sao chép tự động");
  });

  if (applyVoucherBtnEl && voucherInputEl) {
    applyVoucherBtnEl.addEventListener("click", () => {
      const code = voucherInputEl.value.trim().toUpperCase();
      if (!code) {
        showToast("Vui lòng nhập mã giảm giá");
        return;
      }
      state.appliedVoucherCode = code;
      renderCart();
    });
    voucherInputEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        applyVoucherBtnEl.click();
      }
    });
  }

  if (removeVoucherBtnEl) {
    removeVoucherBtnEl.addEventListener("click", () => {
      state.appliedVoucherCode = "";
      if (voucherInputEl) voucherInputEl.value = "";
      renderCart();
    });
  }

  if (copyBankAccBtnEl) {
    copyBankAccBtnEl.addEventListener("click", async () => {
      const accNo = CONFIG.vietQR && CONFIG.vietQR.accountNo ? CONFIG.vietQR.accountNo.trim() : "";
      if (!accNo) return;
      const ok = await copyToClipboard(accNo);
      showToast(ok ? `Đã sao chép STK: ${accNo}` : "Không thể sao chép tự động");
    });
  }

  // Đồng bộ sản phẩm & giá mới nhất từ tab "SanPham" trên Google Sheets (không làm chậm lúc mở trang)
  async function syncProductsFromSheet() {
    const baseUrl = (CONFIG.googleSheetsWebAppUrl || "").trim();
    if (!baseUrl || CONFIG.loadProductsFromSheet === false) return;

    // Ưu tiên nạp cache phiên gần nhất nếu có
    try {
      const cached = sessionStorage.getItem(SHEET_CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0) {
          PRODUCTS = parsed;
          renderCategorySections();
          renderCart();
        }
      }
    } catch {
      // ignore
    }

    try {
      const sep = baseUrl.includes("?") ? "&" : "?";
      const res = await fetch(`${baseUrl}${sep}action=products`, { method: "GET" });
      if (!res.ok) return;
      const data = await res.json();
      if (data && data.ok && Array.isArray(data.products) && data.products.length > 0) {
        PRODUCTS = data.products;
        try {
          sessionStorage.setItem(SHEET_CACHE_KEY, JSON.stringify(PRODUCTS));
        } catch {
          // ignore
        }
        renderBrandFilters();
        renderCategorySections();
        applyFilters();
        renderQuizResults();
        renderCart();
      }
    } catch {
      // Giữ nguyên danh sách từ products.js nếu mạng chậm hoặc chưa bật tab SanPham
    }
  }

  // Apply config
  function applyConfig() {
    if (CONFIG.brandName) document.getElementById("brandNameText").textContent = CONFIG.brandName;
    if (CONFIG.brandSub) document.getElementById("brandSubText").textContent = CONFIG.brandSub;
    if (CONFIG.phoneDisplay && CONFIG.phoneRaw) {
      const topPhone = document.getElementById("topbarPhone");
      topPhone.textContent = `Hotline / Zalo: ${CONFIG.phoneDisplay}`;
      topPhone.href = `tel:${CONFIG.phoneRaw}`;
      const contactPhone = document.getElementById("contactPhoneLink");
      contactPhone.textContent = CONFIG.phoneDisplay;
      contactPhone.href = `tel:${CONFIG.phoneRaw}`;
      const floatCall = document.getElementById("floatCallBtn");
      if (floatCall) floatCall.href = `tel:${CONFIG.phoneRaw}`;
    }
    if (CONFIG.zaloUrl) {
      document.getElementById("contactZaloBtn").href = CONFIG.zaloUrl;
      successZaloBtnEl.href = CONFIG.zaloUrl;
      const floatZalo = document.getElementById("floatZaloBtn");
      if (floatZalo) floatZalo.href = CONFIG.zaloUrl;
    }
    if (CONFIG.deliveryScope) {
      document.getElementById("deliveryScopeText").textContent = CONFIG.deliveryScope;
    }
    document.getElementById("currentYear").textContent = String(new Date().getFullYear());
  }

  applyConfig();
  renderSlider();
  renderBrandFilters();
  renderCategorySections();
  renderReviews();
  renderCart();
  syncProductsFromSheet();
})();
