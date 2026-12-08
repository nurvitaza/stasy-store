(() => {
  const CFG = window.STORE_CONFIG;
  const PRODUCTS = window.STORE_PRODUCTS;
  const CATEGORIES = window.STORE_CATEGORIES;
  const SB = window.StasyBackend;

  // =========================================================
  // State
  // =========================================================
  const state = {
    route: "3",
    search: "",
    category: "Semua",
    sort: "popular",
    reviewPage: 1,
    tutorialSearch: "",
    openTutorialId: "t1",
    leaderboardTab: "Harian",
    scheduleTab: "films",
    cart: loadStorage("stasy_store_cart", []),
    orders: loadStorage("stasy_store_orders", []),
    cloudOrders: [],
    notifications: loadStorage("stasy_store_notifs", CFG.notifications),
    modalProduct: null,
    selectedPkgId: null,
    modalQty: 1,
    modalNote: "",
    checkoutItems: [],
    checkoutTab: "qris", // 'qris' | 'wa'
    buyerName: loadStorage("stasy_store_buyer_name", ""),
    buyerContact: loadStorage("stasy_store_buyer_contact", ""),
    musicActive: false,
    musicEmbedUrl: "",
    // Auth & Admin state
    authUser: null,
    authProfile: null,
    isAdmin: false,
    authModalTab: "login", // 'login' | 'register'
    adminTab: "orders", // 'orders' | 'vault' | 'catalog' | 'vouchers' | 'reviews'
    adminOrderFilter: "all",
    adminVaultFilter: "available",
    adminOrders: [],
    adminInventory: [],
    adminVouchers: [],
    adminLoading: false,
    // v2 Checkout Voucher & Proof state
    voucherInput: "",
    appliedVoucher: null,
    paymentProofDataUrl: "",
    // v2 Live Cloud Reviews, Leaderboard, Flash Bundles & Settings
    cloudReviews: [],
    cloudBundles: null,
    editingBundleId: null,
    marqueeList: [...CFG.marqueeItems],
    liveLeaderboard: {},
    liveLeaderboardLoaded: {}
  };

  // =========================================================
  // Utilities
  // =========================================================
  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors
    }
  }

  function formatIDR(num) {
    return "Rp" + Number(num || 0).toLocaleString("id-ID");
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getProductTotalStock(product) {
    return product.packages.reduce((sum, p) => sum + (p.stock || 0), 0);
  }

  function getProductMinPrice(product) {
    const prices = product.packages.map((p) => p.price);
    return Math.min(...prices);
  }

  function getProductGroups(product) {
    return [...new Set(product.packages.map((p) => p.group))];
  }

  function showToast(msg) {
    const container = document.getElementById("toastContainer");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.2s ease";
      setTimeout(() => el.remove(), 220);
    }, 2400);
  }

  function generateOrderId() {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    const rand = Math.floor(100 + Math.random() * 900);
    return `ST-${pad(now.getDate())}${pad(now.getMonth() + 1)}-${rand}`;
  }

  function buildWhatsAppUrl(number, message) {
    const cleanNum = String(number || CFG.whatsappNumber).replace(/[^\d]/g, "");
    return `https://wa.me/${cleanNum}?text=${encodeURIComponent(message)}`;
  }

  function compressImageToDataUrl(file, maxDim = 920, quality = 0.72) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("Gagal membaca file gambar."));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("File bukan gambar yang valid."));
        img.onload = () => {
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            if (width >= height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL("image/jpeg", quality));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function openProofLightbox(src) {
    if (!src) return;
    const existing = document.getElementById("proofLightbox");
    if (existing) existing.remove();
    const box = document.createElement("div");
    box.id = "proofLightbox";
    box.className = "proof-lightbox";
    box.innerHTML = `<img src="${escapeHtml(src)}" alt="Bukti Transfer QRIS" />`;
    box.addEventListener("click", () => box.remove());
    document.body.appendChild(box);
  }

  function computeVoucherDiscount(subtotal, voucher) {
    if (!voucher) return 0;
    if (subtotal < Number(voucher.min_order || 0)) return 0;
    if (voucher.discount_type === "percent") {
      return Math.min(subtotal, Math.round((subtotal * Number(voucher.discount_value || 0)) / 100));
    }
    return Math.min(subtotal, Number(voucher.discount_value || 0));
  }

  function buildOrderTermsText(items) {
    if (!Array.isArray(items) || !items.length) return "";
    const blocks = [];
    const seen = new Set();
    items.forEach((it) => {
      if (!it.productId || seen.has(it.productId)) return;
      seen.add(it.productId);
      const prod = PRODUCTS.find((p) => p.id === it.productId);
      if (prod && Array.isArray(prod.terms) && prod.terms.length) {
        blocks.push(`[${prod.name}]\n` + prod.terms.map((t) => `• ${t}`).join("\n"));
      }
    });
    if (!blocks.length) {
      return "• Dilarang mengubah email/password pada akun Sharing.\n• Wajib upload screenshot (SS) berhasil login untuk mengaktifkan garansi.";
    }
    return blocks.join("\n\n");
  }

  // Parse package duration into days (e.g. "7 hari" -> 7, "1 bulan" -> 30, "1 tahun" -> 365, "Lifetime" -> null)
  function parseDurationDaysFromItems(items) {
    if (!Array.isArray(items) || !items.length) return 30;
    const text = items.map((i) => `${i.pkgLabel || ""} ${i.productName || ""}`).join(" ").toLowerCase();
    if (text.includes("lifetime")) return null;
    const dayMatch = text.match(/(\d+)\s*hari/);
    if (dayMatch) return Number(dayMatch[1]);
    const monthMatch = text.match(/(\d+)\s*bulan/);
    if (monthMatch) {
      // Special rule: ChatGPT 1 bulan = 25 hari
      if (text.includes("chatgpt") && Number(monthMatch[1]) === 1) return 25;
      return Number(monthMatch[1]) * 30;
    }
    const yearMatch = text.match(/(\d+)\s*tahun/);
    if (yearMatch) return Number(yearMatch[1]) * 365;
    return 30;
  }

  function getExpiryMeta(expiresAtIso) {
    if (!expiresAtIso) return null;
    const exp = new Date(expiresAtIso);
    if (Number.isNaN(exp.getTime())) return null;
    const diffMs = exp.getTime() - Date.now();
    const daysLeft = Math.ceil(diffMs / 86400000);
    const dateStr = exp.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
    const inputDate = exp.toISOString().slice(0, 10);
    if (daysLeft < 0) {
      return { daysLeft, dateStr, inputDate, state: "expired", label: `🔴 Habis (${dateStr})`, cls: "st-cancelled" };
    }
    if (daysLeft <= 3) {
      return {
        daysLeft,
        dateStr,
        inputDate,
        state: "expiring",
        label: daysLeft === 0 ? `⏰ Habis Hari Ini!` : `⏰ Sisa ${daysLeft} hari (${dateStr})`,
        cls: "st-pending"
      };
    }
    return { daysLeft, dateStr, inputDate, state: "active", label: `🟢 Aktif · Sisa ${daysLeft} hari (${dateStr})`, cls: "st-completed" };
  }

  function renderMarqueeTrack(list) {
    const marqueeTrack = document.getElementById("marqueeTrack");
    if (!marqueeTrack) return;
    const clean = Array.isArray(list) && list.length ? list : CFG.marqueeItems;
    const items = [...clean, ...clean];
    marqueeTrack.innerHTML = items
      .map((t) => `<span>${escapeHtml(t)}</span><span class="marquee-dot"></span>`)
      .join("");
  }

  const BUNDLE_ACCENTS = [
    "linear-gradient(135deg, rgba(229, 9, 20, 0.25), rgba(245, 158, 11, 0.22))",
    "linear-gradient(135deg, rgba(217, 119, 87, 0.25), rgba(16, 163, 127, 0.25))",
    "linear-gradient(135deg, rgba(56, 189, 248, 0.24), rgba(139, 92, 246, 0.24))"
  ];

  function getActiveFlashBundles() {
    if (Array.isArray(state.cloudBundles)) {
      return state.cloudBundles
        .filter((b) => b.is_active !== false)
        .map((b, idx) => ({
          id: b.id,
          badge: b.badge,
          title: b.title,
          subtitle: b.subtitle,
          apps: [b.app_1 || "netflix", b.app_2 || "viu"],
          originalPrice: Number(b.original_price || 0),
          price: Number(b.price || 0),
          accent: BUNDLE_ACCENTS[idx % BUNDLE_ACCENTS.length]
        }));
    }
    return window.STORE_BUNDLES || [];
  }

  // =========================================================
  // Static Shell Hydration
  // =========================================================
  function initShell() {
    document.title = `${CFG.storeName} — ${CFG.storeTagline}`;
    const brandHeader = document.getElementById("brandNameHeader");
    if (CFG.storeName === "STASY STORE") {
      brandHeader.innerHTML = `<span class="brand-accent">STASY</span> <span class="brand-dark">STORE</span>`;
    } else {
      brandHeader.textContent = CFG.storeName;
    }
    document.getElementById("brandNameFooter").textContent = CFG.storeName;
    document.getElementById("drawerBrandName").textContent = CFG.storeName;
    document.getElementById("footerDesc").textContent = CFG.storeSubtitle;
    document.getElementById("footerCopyright").textContent = `© ${CFG.copyrightYear} ${CFG.storeName}`;

    // Marquee items (duplicated for smooth loop)
    renderMarqueeTrack(state.marqueeList);

    // Footer contacts
    const footerContacts = document.getElementById("footerContacts");
    footerContacts.innerHTML = CFG.admins
      .map(
        (adm) =>
          `<li><a href="${buildWhatsAppUrl(adm.wa, `Halo ${adm.name} ${CFG.storeName}, saya mau tanya produk.`)}" target="_blank" rel="noopener">${escapeHtml(adm.name)} (${escapeHtml(adm.role)})</a></li>`
      )
      .join("");

    // Sync floating WA button with config
    const waFloat = document.getElementById("waFloatBtn");
    if (waFloat) {
      waFloat.href = buildWhatsAppUrl(CFG.whatsappNumber, `Halo Admin ${CFG.storeName}, saya mau tanya produk premiumnya.`);
    }

    updateCartBadge();
    renderNotifications();
    bindGlobalEvents();
    startFlashCountdown();
  }

  // Daily midnight countdown timer (WIB / local) for Flash Sale bundles
  function getCountdownParts() {
    const now = new Date();
    const end = new Date(now);
    end.setHours(23, 59, 59, 999);
    const diffSec = Math.max(0, Math.floor((end - now) / 1000));
    const h = String(Math.floor(diffSec / 3600)).padStart(2, "0");
    const m = String(Math.floor((diffSec % 3600) / 60)).padStart(2, "0");
    const s = String(diffSec % 60).padStart(2, "0");
    return { h, m, s };
  }

  function updateCountdownEls() {
    const { h, m, s } = getCountdownParts();
    document.querySelectorAll("[data-cd-h]").forEach((el) => (el.textContent = h));
    document.querySelectorAll("[data-cd-m]").forEach((el) => (el.textContent = m));
    document.querySelectorAll("[data-cd-s]").forEach((el) => (el.textContent = s));
  }

  function startFlashCountdown() {
    updateCountdownEls();
    setInterval(updateCountdownEls, 1000);
  }

  function renderFlashSaleSection() {
    const bundles = getActiveFlashBundles();
    if (!bundles.length) return "";
    const { h, m, s } = getCountdownParts();
    return `
      <section class="flash-sale-box">
        <div class="flash-head">
          <div>
            <span class="flash-eyebrow">⚡ FLASH SALE HARI INI</span>
            <h3 class="flash-title">Paket Bundling Hemat</h3>
          </div>
          <div class="countdown-wrap" aria-label="Sisa waktu promo hari ini">
            <span class="cd-label">Berakhir dalam</span>
            <div class="cd-digits">
              <span class="cd-seg" data-cd-h>${h}</span><span class="cd-sep">:</span>
              <span class="cd-seg" data-cd-m>${m}</span><span class="cd-sep">:</span>
              <span class="cd-seg" data-cd-s>${s}</span>
            </div>
          </div>
        </div>

        <div class="bundle-grid">
          ${bundles
            .map(
              (b) => `
              <article class="bundle-card" style="background:${b.accent}">
                <div class="bundle-top">
                  <div class="bundle-logos">
                    ${b.apps
                      .map((appId) => `<img src="${escapeHtml(getAppLogoPath(appId))}" alt="${escapeHtml(appId)}" />`)
                      .join("")}
                  </div>
                  <span class="bundle-badge">${escapeHtml(b.badge)}</span>
                </div>
                <h4 class="bundle-title">${escapeHtml(b.title)}</h4>
                <p class="bundle-sub">${escapeHtml(b.subtitle)}</p>
                <div class="bundle-bottom">
                  <div>
                    <span class="bundle-strike">${formatIDR(b.originalPrice)}</span>
                    <div class="bundle-price">${formatIDR(b.price)}</div>
                  </div>
                  <button type="button" class="btn-pill btn-primary-orange" style="height:34px;padding:0 13px;font-size:0.78rem" data-bundle-id="${escapeHtml(b.id)}">
                    Ambil Paket →
                  </button>
                </div>
              </article>`
            )
            .join("")}
        </div>
      </section>
    `;
  }

  function openBundleCheckout(bundleId) {
    const b = getActiveFlashBundles().find((x) => x.id === bundleId);
    if (!b) return;
    openCheckoutModal(
      [
        {
          productId: b.id,
          productName: b.title,
          pkgId: b.id,
          pkgLabel: b.subtitle,
          price: b.price,
          qty: 1,
          note: "Paket Bundling Flash Sale"
        }
      ],
      false
    );
  }

  function renderOrderStepsSection() {
    return `
      <section class="steps-section">
        <div class="sub-section-head">
          <h3>Cara Order Super Cepat (3 Langkah)</h3>
          <span style="font-size:0.78rem;color:var(--text-muted)">Aktif dalam 1–5 menit</span>
        </div>
        <div class="steps-grid">
          <div class="step-card">
            <div class="step-num-badge">01</div>
            <h4>Pilih Aplikasi & Paket</h4>
            <p>Klik produk atau paket bundling favoritmu, lalu tentukan durasi (Sharing, 1P1U, Invite, atau Private).</p>
          </div>
          <div class="step-card">
            <div class="step-num-badge step-num-sky">02</div>
            <h4>Bayar Instan via QRIS</h4>
            <p>Scan <strong>QR STASY STORE</strong> pakai GoPay, DANA, OVO, ShopeePay, atau m-Banking, lalu klik konfirmasi WA.</p>
          </div>
          <div class="step-card">
            <div class="step-num-badge step-num-mint">03</div>
            <h4>Akun Langsung Masuk</h4>
            <p>Admin memproses order dalam 1–5 menit — detail akun muncul di menu <strong>Pesanan Saya</strong> & chat WhatsApp.</p>
          </div>
        </div>
      </section>
    `;
  }

  // =========================================================
  // Router
  // =========================================================
  function getHashRoute() {
    const h = window.location.hash || "#/3";
    if (h === "#/admin") return "admin";
    const match = h.match(/^#\/([1-6])$/);
    return match ? match[1] : "3";
  }

  function syncRoute(scrollTop = true) {
    state.route = getHashRoute();
    if (!window.location.hash) {
      history.replaceState(null, "", "#/3");
    }

    document.querySelectorAll("[data-route]").forEach((el) => {
      el.classList.toggle("active", el.getAttribute("data-route") === state.route);
    });

    renderCurrentView();
    if (state.route === "admin" && state.isAdmin && SB.isConfigured()) {
      loadAdminData();
    }
    if (state.route === "5" && SB.isConfigured()) {
      loadLiveLeaderboardForTab(state.leaderboardTab);
    }
    if (scrollTop) window.scrollTo({ top: 0, behavior: "instant" });
  }

  function renderCurrentView() {
    const root = document.getElementById("appRoot");
    switch (state.route) {
      case "1":
        root.innerHTML = renderHomeView();
        bindHomeEvents();
        break;
      case "2":
        root.innerHTML = renderInfoView();
        bindInfoEvents();
        break;
      case "3":
        root.innerHTML = renderCatalogView();
        bindCatalogEvents();
        break;
      case "4":
        root.innerHTML = renderTutorialView();
        bindTutorialEvents();
        break;
      case "5":
        root.innerHTML = renderLeaderboardView();
        bindLeaderboardEvents();
        break;
      case "6":
        root.innerHTML = renderScheduleView();
        bindScheduleEvents();
        break;
      case "admin":
        root.innerHTML = renderAdminView();
        bindAdminEvents();
        break;
      default:
        root.innerHTML = renderCatalogView();
        bindCatalogEvents();
    }
  }

  // =========================================================
  // View 1: Beranda (#/1) — Dark Luxury 2-Column Hero + 3D Showcase
  // =========================================================
  function getMergedReviews() {
    const cloudMapped = (state.cloudReviews || []).map((r) => ({
      name: r.buyer_name,
      product: r.product_label,
      rating: Number(r.rating || 5),
      date: new Date(r.created_at).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" }),
      comment: r.comment,
      reply: r.admin_reply || "",
      isCloud: true
    }));
    return [...cloudMapped, ...window.STORE_REVIEWS];
  }

  function renderHomeView() {
    const bestSellers = PRODUCTS.filter((p) => p.bestSeller || p.sold >= 160).slice(0, 5);
    const showcaseApps = PRODUCTS.filter((p) => ["netflix", "capcut", "claude", "chatgpt"].includes(p.id));
    const allReviews = getMergedReviews();
    const reviewsPerPage = 4;
    const totalPages = Math.ceil(allReviews.length / reviewsPerPage);
    const startIdx = (state.reviewPage - 1) * reviewsPerPage;
    const pageReviews = allReviews.slice(startIdx, startIdx + reviewsPerPage);

    return `
      <section class="hero-luxury">
        <div>
          <span class="hero-eyebrow">✨ Instant Process · QRIS & WhatsApp Bisnis</span>
          <h1 class="hero-title">Akses Aplikasi Premium <span>Tanpa Batas.</span></h1>
          <p class="hero-desc">${escapeHtml(CFG.storeSubtitle)}</p>
          <div class="hero-cta-row">
            <a href="#/3" class="btn-pill btn-primary-orange">Jelajahi Katalog →</a>
            <a href="#/2" class="btn-pill hero-btn-ghost">Info & Garansi</a>
          </div>
          <div class="stats-grid">
            ${CFG.stats
              .map(
                (s) => `
                <div class="stat-box">
                  <div class="stat-value">${escapeHtml(s.value)}</div>
                  <div class="stat-label">${escapeHtml(s.label)}</div>
                </div>`
              )
              .join("")}
          </div>
        </div>

        <div class="hero-visual-stage">
          <img src="assets/hero-3d-dark.jpg?v=2" alt="STASY STORE 3D Luxury Showcase" class="hero-art-bg" />
          <div class="hero-art-overlay"></div>
          <div class="hero-float-stack">
            <span class="hero-float-label">⚡ Paling Dicari Hari Ini — Klik untuk Order</span>
            <div class="hero-float-cards">
              ${showcaseApps
                .map(
                  (app) => `
                  <button type="button" class="hero-app-pill" data-product-id="${escapeHtml(app.id)}">
                    <img src="${escapeHtml(getAppLogoPath(app.id))}" alt="${escapeHtml(app.name)}" />
                    <div>
                      <strong>${escapeHtml(app.name.replace(" Premium 4K", " 4K"))}</strong>
                      <span>Mulai ${formatIDR(getProductMinPrice(app))}</span>
                    </div>
                  </button>`
                )
                .join("")}
            </div>
          </div>
        </div>
      </section>

      <div class="feature-strip">
        <div class="feature-card">
          <div class="feature-ico fi-orange">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
          </div>
          <h4>Proses 1–5 Menit</h4>
          <p>Order masuk langsung diproses admin aktif setiap hari.</p>
        </div>
        <div class="feature-card">
          <div class="feature-ico fi-sky">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 3h12l4 6-10 13L2 9z"/></svg>
          </div>
          <h4>Harga Transparan</h4>
          <p>Pilih paket sharing, invite email, atau private tanpa biaya tersembunyi.</p>
        </div>
        <div class="feature-card">
          <div class="feature-ico fi-mint">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </div>
          <h4>Garansi Penuh</h4>
          <p>Kendala akun langsung dibantu ganti sesuai masa aktif paket.</p>
        </div>
        <div class="feature-card">
          <div class="feature-ico fi-violet">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zm4 4h3v3h-3z"/></svg>
          </div>
          <h4>QRIS Semua Bank</h4>
          <p>Bayar praktis via GoPay, OVO, DANA, ShopeePay, dan m-Banking.</p>
        </div>
      </div>

      ${renderFlashSaleSection()}

      ${renderOrderStepsSection()}

      <section class="sub-section">
        <div class="sub-section-head">
          <h3>🔥 Paling Laris Minggu Ini</h3>
          <a href="#/3" class="link-accent">Lihat semua →</a>
        </div>
        <div class="product-grid">
          ${bestSellers.map((p, i) => renderProductCard(p, i)).join("")}
        </div>
      </section>

      <section class="sub-section">
        <div class="sub-section-head">
          <h3>Testimoni Pembeli (${allReviews.length})</h3>
          <span style="font-size:0.8rem;color:var(--mint-text);font-weight:700">✓ Terverifikasi</span>
        </div>
        <div class="reviews-grid">
          ${pageReviews
            .map(
              (r) => `
              <article class="review-card">
                <div class="review-top">
                  <div>
                    <div class="review-name">${escapeHtml(r.name)} ${r.isCloud ? `<span class="order-status-pill st-completed" style="margin-left:5px;font-size:0.64rem">Pembeli Asli</span>` : ""}</div>
                    <div class="review-product">${escapeHtml(r.product)}</div>
                  </div>
                  <div style="text-align:right">
                    <div class="review-stars">${"★".repeat(r.rating)}</div>
                    <div style="font-size:0.72rem;color:var(--text-soft)">${escapeHtml(r.date)}</div>
                  </div>
                </div>
                <p class="review-text">${escapeHtml(r.comment)}</p>
                ${r.reply ? `<div class="review-reply"><strong>Balasan ${escapeHtml(CFG.storeName)}:</strong> ${escapeHtml(r.reply)}</div>` : ""}
              </article>`
            )
            .join("")}
        </div>
        <div class="pagination-row">
          ${Array.from({ length: totalPages }, (_, i) => i + 1)
            .map(
              (p) =>
                `<button class="page-btn ${p === state.reviewPage ? "active" : ""}" data-review-page="${p}">${p}</button>`
            )
            .join("")}
        </div>
      </section>
    `;
  }

  function bindHomeEvents() {
    document.querySelectorAll("[data-product-id]").forEach((btn) => {
      btn.addEventListener("click", () => openProductModal(btn.getAttribute("data-product-id")));
    });
    document.querySelectorAll("[data-bundle-id]").forEach((btn) => {
      btn.addEventListener("click", () => openBundleCheckout(btn.getAttribute("data-bundle-id")));
    });
    document.querySelectorAll("[data-review-page]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.reviewPage = Number(btn.getAttribute("data-review-page"));
        renderCurrentView();
      });
    });
  }

  // =========================================================
  // View 2: Info & Garansi (#/2)
  // =========================================================
  function renderInfoView() {
    return `
      <div class="section-header">
        <div>
          <h1 class="section-title">info & garansi</h1>
          <p class="section-subtitle">Hubungi admin resmi, cek syarat garansi, atau ajukan klaim dengan cepat.</p>
        </div>
      </div>

      <div class="admin-grid">
        ${CFG.admins
          .map(
            (adm) => `
            <div class="admin-card">
              <div class="admin-avatar" style="background:${adm.accent}">${escapeHtml(adm.name.slice(0, 2).toUpperCase())}</div>
              <div class="admin-info">
                <h4>${escapeHtml(adm.name)}</h4>
                <p>${escapeHtml(adm.role)}</p>
                <p style="font-size:0.74rem;color:var(--text-soft)">${escapeHtml(adm.hours)}</p>
              </div>
              <a class="btn-pill btn-whatsapp" style="height:34px;padding:0 13px;font-size:0.78rem" href="${buildWhatsAppUrl(adm.wa, `Halo ${adm.name} ${CFG.storeName}, saya butuh bantuan.`)}" target="_blank" rel="noopener">Chat WA</a>
            </div>`
          )
          .join("")}
      </div>

      <div class="info-split">
        <div class="panel-card">
          <h3>Syarat & Ketentuan Garansi</h3>
          <ol class="rules-list">
            <li>Garansi berlaku penuh selama durasi paket yang dibeli (misal 7 hari, 1 bulan, atau 1 tahun).</li>
            <li>Wajib melampirkan bukti order / screenshot transaksi saat mengajukan klaim.</li>
            <li>Khusus akun <strong>Sharing</strong>: dilarang mengubah password, email, atau profil milik pengguna lain.</li>
            <li>Jika terjadi kendala login / akun kembali free, admin akan mengganti akun baru atau memperbaiki maksimal 1×24 jam.</li>
            <li>Refund dana dilakukan secara proporsional apabila stok pengganti kosong lebih dari 2×24 jam.</li>
          </ol>
        </div>

        <div class="panel-card">
          <h3>Form Klaim Garansi Cepat</h3>
          <form class="form-stack" id="warrantyForm">
            <div>
              <label class="field-label" for="wOrderId">ID Order / Nama Pembeli</label>
              <input class="input-control" id="wOrderId" required placeholder="Contoh: ST-0812-402 / Nadia" />
            </div>
            <div>
              <label class="field-label" for="wProduct">Produk & Paket</label>
              <input class="input-control" id="wProduct" required placeholder="Contoh: Netflix 1P1U 1 Bulan" />
            </div>
            <div>
              <label class="field-label" for="wIssue">Detail Kendala</label>
              <textarea class="input-control" id="wIssue" rows="3" required placeholder="Jelaskan kendala atau pesan error yang muncul..."></textarea>
            </div>
            <button type="submit" class="btn-pill btn-whatsapp" style="width:100%">Kirim Klaim ke Admin Garansi</button>
          </form>
        </div>
      </div>
    `;
  }

  function bindInfoEvents() {
    const form = document.getElementById("warrantyForm");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const orderId = document.getElementById("wOrderId").value.trim();
      const product = document.getElementById("wProduct").value.trim();
      const issue = document.getElementById("wIssue").value.trim();
      const guaranteeAdmin = CFG.admins[1] || CFG.admins[0];
      const msg = [
        `Halo Admin Garansi ${CFG.storeName}, saya ingin mengajukan klaim garansi:`,
        ``,
        `• ID Order / Nama: ${orderId}`,
        `• Produk & Paket: ${product}`,
        `• Kendala: ${issue}`,
        ``,
        `Mohon bantuannya ya, terima kasih.`
      ].join("\n");
      window.open(buildWhatsAppUrl(guaranteeAdmin.wa, msg), "_blank", "noopener");
      showToast("Membuka WhatsApp Admin Garansi...");
    });
  }

  // =========================================================
  // View 3: Katalog Produk (#/3)
  // =========================================================
  function getFilteredProducts() {
    const q = state.search.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      const matchCat = state.category === "Semua" || p.category === state.category;
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.packages.some((pkg) => pkg.label.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });

    if (state.sort === "popular") {
      list = [...list].sort((a, b) => b.sold - a.sold);
    } else if (state.sort === "cheapest") {
      list = [...list].sort((a, b) => getProductMinPrice(a) - getProductMinPrice(b));
    } else if (state.sort === "ready") {
      list = [...list].sort((a, b) => {
        const aReady = getProductTotalStock(a) > 0 ? 1 : 0;
        const bReady = getProductTotalStock(b) > 0 ? 1 : 0;
        return bReady - aReady || b.sold - a.sold;
      });
    }
    return list;
  }

  const CATEGORY_ICONS = {
    Semua: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/></svg>`,
    Streaming: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="6 4 20 12 6 20 6 4"/></svg>`,
    "AI & Kerja": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2z"/></svg>`,
    Editing: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>`,
    Musik: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
    Belajar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`
  };

  function getAppLogoPath(productId) {
    return `assets/logos/${productId}.png`;
  }

  function renderProductCard(product, idx = 0) {
    const totalStock = getProductTotalStock(product);
    const isReady = totalStock > 0;
    const minPrice = getProductMinPrice(product);
    const groups = getProductGroups(product);
    const visibleGroups = groups.slice(0, 2);
    const extraCount = groups.length - visibleGroups.length;
    const logoSrc = getAppLogoPath(product.id);

    return `
      <button type="button" class="product-card ${isReady ? "" : "is-out"}" data-product-id="${escapeHtml(product.id)}" style="--card-delay:${Math.min(idx * 25, 250)}ms">
        <div class="product-thumb" style="background:${product.gradient}">
          <span class="status-badge ${isReady ? "status-ready" : "status-habis"}">
            <span class="status-dot"></span>${isReady ? "Ready" : "Habis"}
          </span>
          ${product.bestSeller ? `<span class="bestseller-badge">🔥 Best Seller</span>` : ""}
          <div class="brand-icon-tile has-logo">
            <img src="${escapeHtml(logoSrc)}" alt="Logo ${escapeHtml(product.name)}" class="app-logo-img" loading="lazy" />
          </div>
        </div>
        <div class="product-body">
          <h3 class="product-name">${escapeHtml(product.name)}</h3>
          <div class="product-meta-row">
            <span class="cat-dot-label">${escapeHtml(product.category)}</span>
            <span class="sold-pill">★ 4.9 · ${product.sold}</span>
          </div>
          <div class="product-variants">
            ${visibleGroups.map((g) => `<span class="variant-chip">${escapeHtml(g)}</span>`).join("")}
            ${extraCount > 0 ? `<span class="variant-chip variant-more">+${extraCount}</span>` : ""}
          </div>
          <div class="product-price-row">
            <div>
              <span class="price-label">Mulai dari</span>
              <div class="price-value">${formatIDR(minPrice)}</div>
            </div>
            <span class="card-arrow-btn" aria-hidden="true">→</span>
          </div>
        </div>
      </button>
    `;
  }

  function renderCatalogView() {
    const filtered = getFilteredProducts();
    const readyCount = filtered.filter((p) => getProductTotalStock(p) > 0).length;
    const quickPicks = PRODUCTS.filter((p) => ["netflix", "capcut", "claude", "chatgpt", "canva"].includes(p.id));

    return `
      <section class="catalog-spotlight">
        <div class="spotlight-content">
          <div class="spotlight-pills">
            <span class="spot-badge spot-live"><span class="pulse-dot"></span> Online 24/7</span>
            <span class="spot-badge">⚡ Proses 1–5 Menit</span>
            <span class="spot-badge">🛡️ Garansi Penuh</span>
          </div>
          <h1 class="spotlight-title">Aplikasi Premium, Harga Hemat, <span>Langsung Aktif.</span></h1>
          <p class="spotlight-desc">Pilih aplikasi favoritmu, bayar instan via <strong>QRIS STASY STORE</strong>, detail akun langsung masuk ke halaman Pesanan & WhatsApp.</p>
          <div class="spotlight-quick-row">
            <span class="quick-label">Populer:</span>
            ${quickPicks
              .map(
                (qp) => `
                <button type="button" class="quick-pick-chip" data-product-id="${escapeHtml(qp.id)}">
                  <img src="${escapeHtml(getAppLogoPath(qp.id))}" alt="" />
                  <span>${escapeHtml(qp.name.split(" ")[0])}</span>
                </button>`
              )
              .join("")}
          </div>
        </div>
        <div class="spotlight-side">
          <div class="spot-stat-card">
            <div class="spot-stat-num">4.9 ★</div>
            <div class="spot-stat-txt">3.400+ Order Sukses</div>
          </div>
          <div class="spot-stat-card">
            <div class="spot-stat-num">QRIS</div>
            <div class="spot-stat-txt">GoPay · DANA · OVO · Bank</div>
          </div>
        </div>
      </section>

      ${renderFlashSaleSection()}

      <div class="section-header" style="margin-bottom:14px">
        <div>
          <h2 class="section-title">katalog produk</h2>
          <p class="section-subtitle">Klik produk untuk melihat pilihan paket, durasi, & stok real-time.</p>
        </div>
      </div>

      <div class="catalog-controls">
        <div class="search-row">
          <div class="search-wrap">
            <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input
              type="search"
              class="search-input"
              id="catalogSearchInput"
              value="${escapeHtml(state.search)}"
              placeholder="Cari produk… (Netflix, CapCut, ChatGPT)"
              autocomplete="off"
            />
            ${state.search ? `<button class="search-clear" id="clearSearchBtn" aria-label="Hapus pencarian">&times;</button>` : ""}
          </div>
          <div class="sort-pills" role="group" aria-label="Urutkan produk">
            ${[
              ["popular", "Terlaris"],
              ["ready", "Ready"],
              ["cheapest", "Termurah"]
            ]
              .map(
                ([val, label]) =>
                  `<button type="button" class="sort-chip ${state.sort === val ? "active" : ""}" data-sort-val="${val}">${label}</button>`
              )
              .join("")}
          </div>
        </div>

        <div class="category-pills" role="tablist" aria-label="Filter kategori">
          ${CATEGORIES.map(
            (cat) => `
            <button
              type="button"
              role="tab"
              aria-selected="${state.category === cat}"
              class="cat-pill ${state.category === cat ? "active" : ""}"
              data-category="${escapeHtml(cat)}"
            ><span class="cat-pill-ico" aria-hidden="true">${CATEGORY_ICONS[cat] || ""}</span>${escapeHtml(cat)}</button>`
          ).join("")}
        </div>
      </div>

      <div class="catalog-meta">
        <span>Menampilkan <strong>${filtered.length}</strong> produk · <strong style="color:var(--mint-text)">${readyCount} ready</strong></span>
        <span>Pembayaran: QRIS · WhatsApp</span>
      </div>

      <div id="catalogGridWrap">
        ${
          filtered.length
            ? `<div class="product-grid">${filtered.map((p, i) => renderProductCard(p, i)).join("")}</div>`
            : `<div class="empty-state">
                <h3>Produk tidak ditemukan</h3>
                <p>Coba kata kunci lain atau pilih kategori "Semua".</p>
                <button class="btn-pill btn-outline" id="resetFilterBtn" style="margin-top:10px">Reset Filter</button>
              </div>`
        }
      </div>
    `;
  }

  function updateCatalogGridOnly() {
    const filtered = getFilteredProducts();
    const readyCount = filtered.filter((p) => getProductTotalStock(p) > 0).length;
    const meta = document.querySelector(".catalog-meta");
    if (meta) {
      meta.innerHTML = `<span>Menampilkan <strong>${filtered.length}</strong> produk · <strong style="color:var(--mint-text)">${readyCount} ready</strong></span><span>Pembayaran: QRIS · WhatsApp</span>`;
    }
    const wrap = document.getElementById("catalogGridWrap");
    if (!wrap) return;
    wrap.innerHTML = filtered.length
      ? `<div class="product-grid">${filtered.map((p, i) => renderProductCard(p, i)).join("")}</div>`
      : `<div class="empty-state">
          <h3>Produk tidak ditemukan</h3>
          <p>Coba kata kunci lain atau pilih kategori "Semua".</p>
          <button class="btn-pill btn-outline" id="resetFilterBtn" style="margin-top:10px">Reset Filter</button>
        </div>`;
    bindProductCardClicks();
    document.querySelectorAll("[data-bundle-id]").forEach((btn) => {
      btn.addEventListener("click", () => openBundleCheckout(btn.getAttribute("data-bundle-id")));
    });
    const resetBtn = document.getElementById("resetFilterBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.search = "";
        state.category = "Semua";
        renderCurrentView();
      });
    }
  }

  function bindProductCardClicks() {
    document.querySelectorAll("[data-product-id]").forEach((btn) => {
      btn.addEventListener("click", () => openProductModal(btn.getAttribute("data-product-id")));
    });
  }

  function bindCatalogEvents() {
    const searchInput = document.getElementById("catalogSearchInput");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.search = e.target.value;
        updateCatalogGridOnly();
      });
    }

    const clearBtn = document.getElementById("clearSearchBtn");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        state.search = "";
        renderCurrentView();
      });
    }

    document.querySelectorAll("[data-sort-val]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.sort = btn.getAttribute("data-sort-val");
        document.querySelectorAll("[data-sort-val]").forEach((b) => {
          b.classList.toggle("active", b.getAttribute("data-sort-val") === state.sort);
        });
        updateCatalogGridOnly();
      });
    });

    document.querySelectorAll("[data-category]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.getAttribute("data-category");
        document.querySelectorAll("[data-category]").forEach((b) => {
          const active = b.getAttribute("data-category") === state.category;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", String(active));
        });
        updateCatalogGridOnly();
      });
    });

    bindProductCardClicks();
    document.querySelectorAll("[data-bundle-id]").forEach((btn) => {
      btn.addEventListener("click", () => openBundleCheckout(btn.getAttribute("data-bundle-id")));
    });
    const resetBtn = document.getElementById("resetFilterBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.search = "";
        state.category = "Semua";
        renderCurrentView();
      });
    }
  }

  // =========================================================
  // View 4: Tutorial & FAQ (#/4)
  // =========================================================
  function renderTutorialView() {
    const q = state.tutorialSearch.trim().toLowerCase();
    const list = window.STORE_TUTORIALS.filter(
      (t) =>
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.summary.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
    );

    return `
      <div class="section-header">
        <div>
          <h1 class="section-title">pusat tutorial & solusi</h1>
          <p class="section-subtitle">Panduan login, terima invite email, dan solusi kendala yang sering ditanyakan.</p>
        </div>
      </div>

      <div class="search-wrap" style="margin-bottom:16px;max-width:460px">
        <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <input type="search" class="search-input" id="tutorialSearchInput" value="${escapeHtml(state.tutorialSearch)}" placeholder="Cari panduan… (Netflix, Canva, Spotify, QRIS)" />
      </div>

      <div class="tutorial-list">
        ${
          list.length
            ? list
                .map((t) => {
                  const isOpen = state.openTutorialId === t.id;
                  return `
                    <article class="tutorial-item">
                      <button type="button" class="tutorial-trigger" data-tutorial-id="${escapeHtml(t.id)}" aria-expanded="${isOpen}">
                        <div>
                          <span class="variant-chip">${escapeHtml(t.category)}</span>
                          <h4>${escapeHtml(t.title)}</h4>
                          <p>${escapeHtml(t.summary)}</p>
                        </div>
                        <span style="font-size:1.2rem;color:var(--text-muted)">${isOpen ? "−" : "+"}</span>
                      </button>
                      ${
                        isOpen
                          ? `<div class="tutorial-body"><ol>${t.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ol></div>`
                          : ""
                      }
                    </article>`;
                })
                .join("")
            : `<div class="empty-state"><h3>Panduan tidak ditemukan</h3><p>Coba kata kunci lain atau hubungi Admin Garansi.</p></div>`
        }
      </div>
    `;
  }

  function bindTutorialEvents() {
    const input = document.getElementById("tutorialSearchInput");
    if (input) {
      input.addEventListener("input", (e) => {
        state.tutorialSearch = e.target.value;
        renderCurrentView();
        const freshInput = document.getElementById("tutorialSearchInput");
        if (freshInput) {
          freshInput.focus();
          freshInput.setSelectionRange(freshInput.value.length, freshInput.value.length);
        }
      });
    }
    document.querySelectorAll("[data-tutorial-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-tutorial-id");
        state.openTutorialId = state.openTutorialId === id ? null : id;
        renderCurrentView();
      });
    });
  }

  // =========================================================
  // View 5: Leaderboard (#/5) — Live Supabase RPC + Fallback
  // =========================================================
  const LB_PERIOD_DAYS = { Harian: 1, Mingguan: 7, Bulanan: 30, Tahunan: 365 };

  async function loadLiveLeaderboardForTab(tab) {
    if (!SB.isConfigured()) return;
    const days = LB_PERIOD_DAYS[tab] || 30;
    const rows = await SB.fetchLiveLeaderboard(days);
    state.liveLeaderboard[tab] = rows.map((r, i) => ({
      rank: i + 1,
      name: r.masked_name,
      orders: Number(r.total_orders || 0),
      spend: Number(r.total_spend || 0),
      badge: i === 0 ? "Top Buyer" : Number(r.total_orders) >= 5 ? "VIP" : "Member"
    }));
    state.liveLeaderboardLoaded[tab] = true;
    if (state.route === "5" && state.leaderboardTab === tab) {
      renderCurrentView();
    }
  }

  function renderLeaderboardView() {
    const tabs = Object.keys(window.STORE_LEADERBOARD);
    const liveRows = state.liveLeaderboard[state.leaderboardTab] || [];
    const usingLive = liveRows.length > 0;
    const rows = usingLive ? liveRows : window.STORE_LEADERBOARD[state.leaderboardTab] || [];
    const top3 = rows.slice(0, 3);
    const rest = rows.slice(3);

    return `
      <div class="section-header">
        <div>
          <h1 class="section-title">leaderboard pembeli</h1>
          <p class="section-subtitle">Apresiasi pelanggan & reseller teraktif di ${escapeHtml(CFG.storeName)}.</p>
        </div>
        <span class="freshness-pill">${usingLive ? "⚡ Live dari Transaksi Asli" : "🏆 Top Member"}</span>
      </div>

      <div class="tab-pills">
        ${tabs
          .map(
            (tab) =>
              `<button class="tab-pill ${tab === state.leaderboardTab ? "active" : ""}" data-lb-tab="${escapeHtml(tab)}">${escapeHtml(tab)}</button>`
          )
          .join("")}
      </div>

      <div class="podium-grid">
        ${top3
          .map(
            (u) => `
            <div class="podium-card rank-${u.rank}">
              <div class="rank-medal">#${u.rank}</div>
              <div class="podium-name">${escapeHtml(u.name)}</div>
              <div class="podium-spend">${formatIDR(u.spend)}</div>
              <div class="podium-orders">${u.orders} order · ${escapeHtml(u.badge)}</div>
            </div>`
          )
          .join("")}
      </div>

      <div class="lb-list">
        ${rest
          .map(
            (u) => `
            <div class="lb-row">
              <div class="lb-left">
                <span class="lb-rank">#${u.rank}</span>
                <div>
                  <strong style="font-size:0.88rem">${escapeHtml(u.name)}</strong>
                  <div style="font-size:0.75rem;color:var(--text-muted)">${u.orders} transaksi · ${escapeHtml(u.badge)}</div>
                </div>
              </div>
              <strong style="font-family:var(--font-display);color:var(--sky);font-size:0.9rem">${formatIDR(u.spend)}</strong>
            </div>`
          )
          .join("")}
      </div>
    `;
  }

  function bindLeaderboardEvents() {
    document.querySelectorAll("[data-lb-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.leaderboardTab = btn.getAttribute("data-lb-tab");
        renderCurrentView();
        if (SB.isConfigured() && !state.liveLeaderboardLoaded[state.leaderboardTab]) {
          loadLiveLeaderboardForTab(state.leaderboardTab);
        }
      });
    });
  }

  // =========================================================
  // View 6: Jadwal Tayang (#/6)
  // =========================================================
  function renderScheduleView() {
    const isFilms = state.scheduleTab === "films";
    const items = isFilms ? window.STORE_SCHEDULE.films : window.STORE_SCHEDULE.sports;
    const updatedAt = window.STORE_SCHEDULE.updatedAt || "Terbaru";

    return `
      <div class="section-header">
        <div>
          <h1 class="section-title">jadwal tayang</h1>
          <p class="section-subtitle">Rilisan film & serial terbaru serta jadwal bola pekan ini — langsung order akunnya.</p>
        </div>
        <span class="freshness-pill">🕒 ${escapeHtml(updatedAt)}</span>
      </div>

      <div class="tab-pills">
        <button class="tab-pill ${isFilms ? "active" : ""}" data-sched-tab="films">Film & Serial</button>
        <button class="tab-pill ${!isFilms ? "active" : ""}" data-sched-tab="sports">Jadwal Bola</button>
      </div>

      ${
        isFilms
          ? `<div class="poster-grid">
              ${items
                .map(
                  (item) => `
                  <article class="poster-card">
                    <div class="poster-thumb-wrap">
                      <img src="${escapeHtml(item.poster)}" alt="Poster ${escapeHtml(item.title)}" class="poster-thumb-img" loading="lazy" />
                      <img src="${escapeHtml(getAppLogoPath(item.productId))}" alt="${escapeHtml(item.platform)}" class="poster-platform-logo" loading="lazy" />
                    </div>
                    <div class="poster-info">
                      <span class="poster-date-chip">${escapeHtml(item.date)}</span>
                      <h4>${escapeHtml(item.title)}</h4>
                      <p class="poster-genre">${escapeHtml(item.genre)}</p>
                      <div class="poster-footer">
                        <span class="poster-plat-name">${escapeHtml(item.platform)}</span>
                        <button class="btn-mini btn-sched-buy" data-sched-product="${escapeHtml(item.productId)}">Beli Akun →</button>
                      </div>
                    </div>
                  </article>`
                )
                .join("")}
            </div>`
          : `<div class="match-grid">
              ${items
                .map(
                  (m) => `
                  <article class="match-card">
                    <div class="match-head">
                      <span class="match-league">${escapeHtml(m.league)}</span>
                      <span class="match-tag ${m.tag === "Big Match" ? "is-big" : ""}">${escapeHtml(m.tag)}</span>
                    </div>
                    <div class="match-teams">
                      <div class="match-club">
                        <img src="${escapeHtml(m.homeLogo)}" alt="${escapeHtml(m.home)}" class="club-crest" loading="lazy" />
                        <span>${escapeHtml(m.home)}</span>
                      </div>
                      <span class="match-vs">VS</span>
                      <div class="match-club">
                        <img src="${escapeHtml(m.awayLogo)}" alt="${escapeHtml(m.away)}" class="club-crest" loading="lazy" />
                        <span>${escapeHtml(m.away)}</span>
                      </div>
                    </div>
                    <div class="match-footer">
                      <div class="match-time-wrap">
                        <img src="${escapeHtml(getAppLogoPath(m.productId))}" alt="${escapeHtml(m.platform)}" class="mini-plat-icon" loading="lazy" />
                        <span>${escapeHtml(m.time)}</span>
                      </div>
                      <button class="btn-mini btn-sched-buy" data-sched-product="${escapeHtml(m.productId)}">Beli ${escapeHtml(m.platform)} →</button>
                    </div>
                  </article>`
                )
                .join("")}
            </div>`
      }
    `;
  }

  function bindScheduleEvents() {
    document.querySelectorAll("[data-sched-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.scheduleTab = btn.getAttribute("data-sched-tab");
        renderCurrentView();
      });
    });
    document.querySelectorAll("[data-sched-product]").forEach((btn) => {
      btn.addEventListener("click", () => openProductModal(btn.getAttribute("data-sched-product")));
    });
  }

  // =========================================================
  // Product Package Selection Modal
  // =========================================================
  function openProductModal(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    state.modalProduct = product;
    const firstAvailable = product.packages.find((pkg) => pkg.stock > 0);
    state.selectedPkgId = firstAvailable ? firstAvailable.id : null;
    state.modalQty = 1;
    state.modalNote = "";

    renderProductModal();
    showModal("productModal");
  }

  function renderProductModal() {
    const product = state.modalProduct;
    if (!product) return;

    const groups = getProductGroups(product);
    const selectedPkg = product.packages.find((p) => p.id === state.selectedPkgId) || null;
    const subtotal = selectedPkg ? selectedPkg.price * state.modalQty : 0;

    const container = document.getElementById("productModalContent");
    container.innerHTML = `
      <div class="modal-head">
        <div class="modal-head-product">
          <div class="modal-icon-sm has-logo">
            <img src="${escapeHtml(getAppLogoPath(product.id))}" alt="Logo ${escapeHtml(product.name)}" class="app-logo-img" />
          </div>
          <div>
            <h2 class="modal-title" id="pmTitle">${escapeHtml(product.name)}</h2>
            <p class="modal-sub">${escapeHtml(product.category)} · Terjual ${product.sold}</p>
          </div>
        </div>
        <button class="close-btn" data-close-modal aria-label="Tutup">&times;</button>
      </div>

      <p style="margin:0 0 10px;font-size:0.86rem;color:var(--text-muted)">${escapeHtml(product.description)}</p>

      ${
        Array.isArray(product.terms) && product.terms.length
          ? `<details class="product-terms-box" open>
              <summary>📋 Syarat & Ketentuan ${escapeHtml(product.name)}</summary>
              <ul>
                ${product.terms.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
              </ul>
            </details>`
          : ""
      }

      ${groups
        .map((groupName) => {
          const pkgs = product.packages.filter((p) => p.group === groupName);
          return `
            <div class="pkg-group-label">${escapeHtml(groupName)}</div>
            <div class="pkg-grid">
              ${pkgs
                .map((pkg) => {
                  const disabled = pkg.stock <= 0;
                  const selected = state.selectedPkgId === pkg.id;
                  return `
                    <button type="button" class="pkg-btn ${selected ? "selected" : ""}" data-pkg-id="${escapeHtml(pkg.id)}" ${disabled ? "disabled" : ""}>
                      <span class="pkg-name">${escapeHtml(pkg.label)}</span>
                      <span class="pkg-price">${formatIDR(pkg.price)}</span>
                      <span class="pkg-stock">${disabled ? "Habis" : `Stok ${pkg.stock}`}</span>
                    </button>`;
                })
                .join("")}
            </div>`;
        })
        .join("")}

      <div style="margin-top:14px">
        <label class="field-label" for="pmNoteInput">Catatan / Email Akun (Opsional)</label>
        <input class="input-control" id="pmNoteInput" value="${escapeHtml(state.modalNote)}" placeholder="${escapeHtml(product.noteHint || "Tulis email atau catatan tambahan...")}" />
      </div>

      <div class="qty-summary-bar">
        <div class="qty-stepper">
          <button type="button" class="qty-btn" id="pmQtyMinus" ${!selectedPkg ? "disabled" : ""}>−</button>
          <strong style="min-width:20px;text-align:center">${state.modalQty}</strong>
          <button type="button" class="qty-btn" id="pmQtyPlus" ${!selectedPkg ? "disabled" : ""}>+</button>
        </div>
        <div style="text-align:right">
          <div style="font-size:0.72rem;color:var(--text-muted)">Subtotal</div>
          <div style="font-family:var(--font-display);font-size:1.12rem;font-weight:800;color:var(--sky)">${formatIDR(subtotal)}</div>
        </div>
      </div>

      <div class="modal-cta-row">
        <button type="button" class="btn-pill btn-outline" id="pmAddCartBtn" ${!selectedPkg ? "disabled" : ""}>+ Keranjang</button>
        <button type="button" class="btn-pill btn-primary-orange" id="pmBuyNowBtn" ${!selectedPkg ? "disabled" : ""}>
          ${selectedPkg ? "Beli Sekarang" : "Stok Habis"}
        </button>
      </div>
    `;

    container.querySelector("[data-close-modal]").addEventListener("click", closeAllModals);

    container.querySelectorAll("[data-pkg-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedPkgId = btn.getAttribute("data-pkg-id");
        const pkg = product.packages.find((p) => p.id === state.selectedPkgId);
        if (pkg && state.modalQty > pkg.stock) state.modalQty = Math.max(1, pkg.stock);
        renderProductModal();
      });
    });

    const noteInput = document.getElementById("pmNoteInput");
    if (noteInput) {
      noteInput.addEventListener("input", (e) => {
        state.modalNote = e.target.value;
      });
    }

    const minusBtn = document.getElementById("pmQtyMinus");
    const plusBtn = document.getElementById("pmQtyPlus");
    if (minusBtn) {
      minusBtn.addEventListener("click", () => {
        if (state.modalQty > 1) {
          state.modalQty -= 1;
          renderProductModal();
        }
      });
    }
    if (plusBtn && selectedPkg) {
      plusBtn.addEventListener("click", () => {
        if (state.modalQty < selectedPkg.stock) {
          state.modalQty += 1;
          renderProductModal();
        } else {
          showToast(`Maksimal stok tersedia: ${selectedPkg.stock}`);
        }
      });
    }

    const addCartBtn = document.getElementById("pmAddCartBtn");
    if (addCartBtn && selectedPkg) {
      addCartBtn.addEventListener("click", () => {
        addToCart({
          productId: product.id,
          productName: product.name,
          pkgId: selectedPkg.id,
          pkgLabel: selectedPkg.label,
          price: selectedPkg.price,
          qty: state.modalQty,
          note: state.modalNote.trim()
        });
        closeAllModals();
        showToast(`Ditambahkan ke keranjang: ${product.name}`);
      });
    }

    const buyNowBtn = document.getElementById("pmBuyNowBtn");
    if (buyNowBtn && selectedPkg) {
      buyNowBtn.addEventListener("click", () => {
        const directItem = {
          productId: product.id,
          productName: product.name,
          pkgId: selectedPkg.id,
          pkgLabel: selectedPkg.label,
          price: selectedPkg.price,
          qty: state.modalQty,
          note: state.modalNote.trim()
        };
        openCheckoutModal([directItem], false);
      });
    }
  }

  // =========================================================
  // Cart Management
  // =========================================================
  function addToCart(item) {
    const existing = state.cart.find(
      (c) => c.productId === item.productId && c.pkgId === item.pkgId && c.note === item.note
    );
    if (existing) {
      existing.qty += item.qty;
    } else {
      state.cart.push(item);
    }
    saveStorage("nova_store_cart", state.cart);
    updateCartBadge();
  }

  function updateCartBadge() {
    const totalQty = state.cart.reduce((s, i) => s + i.qty, 0);
    const badge = document.getElementById("cartBadge");
    badge.textContent = String(totalQty);
    badge.classList.toggle("hidden", totalQty === 0);
  }

  function openCartModal() {
    renderCartModal();
    showModal("cartModal");
  }

  function renderCartModal() {
    const total = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
    const container = document.getElementById("cartModalContent");

    container.innerHTML = `
      <div class="modal-head">
        <div>
          <h2 class="modal-title">Keranjang Belanja</h2>
          <p class="modal-sub">${state.cart.length ? `${state.cart.length} item siap checkout` : "Keranjang masih kosong"}</p>
        </div>
        <button class="close-btn" data-close-modal aria-label="Tutup">&times;</button>
      </div>

      ${
        state.cart.length
          ? `
            <div class="cart-list">
              ${state.cart
                .map(
                  (item, idx) => `
                  <div class="cart-item">
                    <div>
                      <h4>${escapeHtml(item.productName)}</h4>
                      <p>${escapeHtml(item.pkgLabel)} · <strong>${formatIDR(item.price)}</strong></p>
                      ${item.note ? `<p style="color:var(--sky)">Catatan: ${escapeHtml(item.note)}</p>` : ""}
                    </div>
                    <div class="qty-stepper">
                      <button type="button" class="qty-btn" data-cart-dec="${idx}">−</button>
                      <strong>${item.qty}</strong>
                      <button type="button" class="qty-btn" data-cart-inc="${idx}">+</button>
                    </div>
                  </div>`
                )
                .join("")}
            </div>

            <div class="qty-summary-bar" style="margin-top:0">
              <span style="font-weight:700">Total Pembayaran</span>
              <strong style="font-family:var(--font-display);font-size:1.15rem;color:var(--sky)">${formatIDR(total)}</strong>
            </div>

            <div class="modal-cta-row">
              <button type="button" class="btn-pill btn-outline" id="clearCartBtn">Kosongkan</button>
              <button type="button" class="btn-pill btn-primary-orange" id="checkoutCartBtn">Lanjut Checkout →</button>
            </div>`
          : `
            <div class="empty-state" style="padding:26px 10px">
              <h3>Belum ada produk di keranjang</h3>
              <p>Yuk pilih aplikasi premium favoritmu dari katalog.</p>
              <button type="button" class="btn-pill btn-primary-sky" id="goCatalogFromCart" style="margin-top:12px">Buka Katalog</button>
            </div>`
      }
    `;

    container.querySelector("[data-close-modal]").addEventListener("click", closeAllModals);

    container.querySelectorAll("[data-cart-dec]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-cart-dec"));
        if (state.cart[idx].qty > 1) {
          state.cart[idx].qty -= 1;
        } else {
          state.cart.splice(idx, 1);
        }
        saveStorage("nova_store_cart", state.cart);
        updateCartBadge();
        renderCartModal();
      });
    });

    container.querySelectorAll("[data-cart-inc]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-cart-inc"));
        state.cart[idx].qty += 1;
        saveStorage("nova_store_cart", state.cart);
        updateCartBadge();
        renderCartModal();
      });
    });

    const clearBtn = document.getElementById("clearCartBtn");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        state.cart = [];
        saveStorage("nova_store_cart", state.cart);
        updateCartBadge();
        renderCartModal();
      });
    }

    const checkoutBtn = document.getElementById("checkoutCartBtn");
    if (checkoutBtn) {
      checkoutBtn.addEventListener("click", () => {
        openCheckoutModal([...state.cart], true);
      });
    }

    const goCatBtn = document.getElementById("goCatalogFromCart");
    if (goCatBtn) {
      goCatBtn.addEventListener("click", () => {
        closeAllModals();
        window.location.hash = "#/3";
      });
    }
  }

  // =========================================================
  // Checkout Modal (QRIS Statis + WhatsApp)
  // =========================================================
  let checkoutFromCart = false;
  let activeOrderId = "";

  function openCheckoutModal(items, isFromCart) {
    state.checkoutItems = items;
    state.voucherInput = "";
    state.appliedVoucher = null;
    state.paymentProofDataUrl = "";
    checkoutFromCart = isFromCart;
    activeOrderId = generateOrderId();
    renderCheckoutModal();
    showModal("checkoutModal");
  }

  function renderDemoQrisSvg() {
    return `
      <svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="QRIS Demo Placeholder">
        <rect width="180" height="180" rx="8" fill="#ffffff"/>
        <!-- Corner Finder Patterns -->
        <rect x="14" y="14" width="42" height="42" rx="6" fill="none" stroke="#0f172a" stroke-width="6"/>
        <rect x="26" y="26" width="18" height="18" rx="3" fill="#0f172a"/>
        <rect x="124" y="14" width="42" height="42" rx="6" fill="none" stroke="#0f172a" stroke-width="6"/>
        <rect x="136" y="26" width="18" height="18" rx="3" fill="#0f172a"/>
        <rect x="14" y="124" width="42" height="42" rx="6" fill="none" stroke="#0f172a" stroke-width="6"/>
        <rect x="26" y="136" width="18" height="18" rx="3" fill="#0f172a"/>
        <!-- Decorative QR Matrix Modules -->
        <g fill="#0f172a">
          <rect x="70" y="16" width="10" height="10" rx="2"/><rect x="88" y="16" width="10" height="10" rx="2"/><rect x="104" y="24" width="10" height="10" rx="2"/>
          <rect x="70" y="36" width="10" height="10" rx="2"/><rect x="94" y="42" width="10" height="10" rx="2"/><rect x="78" y="54" width="10" height="10" rx="2"/>
          <rect x="16" y="70" width="10" height="10" rx="2"/><rect x="34" y="70" width="10" height="10" rx="2"/><rect x="52" y="70" width="10" height="10" rx="2"/>
          <rect x="24" y="88" width="10" height="10" rx="2"/><rect x="44" y="96" width="10" height="10" rx="2"/><rect x="16" y="104" width="10" height="10" rx="2"/>
          <rect x="124" y="70" width="10" height="10" rx="2"/><rect x="142" y="70" width="10" height="10" rx="2"/><rect x="156" y="84" width="10" height="10" rx="2"/>
          <rect x="128" y="96" width="10" height="10" rx="2"/><rect x="146" y="104" width="10" height="10" rx="2"/>
          <rect x="70" y="124" width="10" height="10" rx="2"/><rect x="90" y="124" width="10" height="10" rx="2"/><rect x="108" y="124" width="10" height="10" rx="2"/>
          <rect x="128" y="128" width="10" height="10" rx="2"/><rect x="148" y="128" width="10" height="10" rx="2"/><rect x="156" y="148" width="10" height="10" rx="2"/>
          <rect x="70" y="144" width="10" height="10" rx="2"/><rect x="88" y="156" width="10" height="10" rx="2"/><rect x="112" y="148" width="10" height="10" rx="2"/>
          <rect x="132" y="156" width="10" height="10" rx="2"/>
        </g>
        <!-- Center QRIS Badge -->
        <rect x="64" y="68" width="52" height="44" rx="10" fill="#f97316"/>
        <text x="90" y="95" text-anchor="middle" fill="#ffffff" font-family="Outfit, sans-serif" font-weight="800" font-size="14">QRIS</text>
      </svg>
    `;
  }

  function renderCheckoutModal() {
    const items = state.checkoutItems;
    const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
    const discountAmount = computeVoucherDiscount(subtotal, state.appliedVoucher);
    const total = Math.max(0, subtotal - discountAmount);
    const isQris = state.checkoutTab === "qris";

    const container = document.getElementById("checkoutModalContent");
    container.innerHTML = `
      <div class="modal-head">
        <div>
          <h2 class="modal-title">Checkout Pesanan</h2>
          <p class="modal-sub">Order ID: <strong>${escapeHtml(activeOrderId)}</strong></p>
        </div>
        <button class="close-btn" data-close-modal aria-label="Tutup">&times;</button>
      </div>

      <div class="cart-list" style="margin-bottom:12px">
        ${items
          .map(
            (i) => `
            <div class="cart-item" style="padding:10px 12px">
              <div>
                <h4>${escapeHtml(i.productName)} × ${i.qty}</h4>
                <p>${escapeHtml(i.pkgLabel)}${i.note ? ` · ${escapeHtml(i.note)}` : ""}</p>
              </div>
              <strong style="font-size:0.88rem;color:var(--sky)">${formatIDR(i.price * i.qty)}</strong>
            </div>`
          )
          .join("")}
      </div>

      ${
        state.appliedVoucher
          ? `<div class="voucher-applied-pill">
              <span>🎟️ Voucher <strong>${escapeHtml(state.appliedVoucher.code)}</strong> (−${formatIDR(discountAmount)})</span>
              <button type="button" class="text-btn text-danger" id="removeVoucherBtn">Hapus</button>
            </div>`
          : `<div class="voucher-row">
              <input class="input-control" id="coVoucherInput" value="${escapeHtml(state.voucherInput)}" placeholder="Punya kode voucher? (misal: STASY10)" style="text-transform:uppercase" />
              <button type="button" class="btn-pill btn-outline" id="applyVoucherBtn" style="height:40px">Pakai</button>
            </div>`
      }

      ${
        SB.isConfigured() && !state.authUser
          ? `<div class="auth-alert auth-alert-info" style="display:flex;align-items:center;justify-content:space-between;gap:8px">
              <span><strong>Masuk / Daftar dulu</strong> biar pesanan & detail akun tersimpan otomatis di akun kamu.</span>
              <button type="button" class="btn-mini" id="coLoginPromptBtn">Masuk</button>
            </div>`
          : ""
      }

      <div class="form-stack" style="margin-bottom:14px">
        <div>
          <label class="field-label" for="coBuyerName">Nama Pembeli</label>
          <input class="input-control" id="coBuyerName" value="${escapeHtml(state.buyerName)}" placeholder="Masukkan nama kamu..." />
        </div>
        <div>
          <label class="field-label" for="coBuyerContact">Email / Catatan Pengiriman (Opsional)</label>
          <input class="input-control" id="coBuyerContact" value="${escapeHtml(state.buyerContact)}" placeholder="Contoh: nama@gmail.com (untuk produk invite)" />
        </div>
      </div>

      <div class="tab-pills" style="margin-bottom:10px">
        <button type="button" class="tab-pill ${isQris ? "active" : ""}" data-co-tab="qris">Bayar QRIS Statis</button>
        <button type="button" class="tab-pill ${!isQris ? "active" : ""}" data-co-tab="wa">Order Langsung via WA</button>
      </div>

      ${
        isQris
          ? `
            <div class="qris-box">
              <div style="font-weight:800;font-size:0.86rem;margin-bottom:2px">${escapeHtml(CFG.qrisMerchantName)}</div>
              <div style="font-size:0.72rem;color:var(--text-soft);margin-bottom:10px">NMID: ${escapeHtml(CFG.qrisNmid)}</div>
              <div class="qris-card-frame">
                ${
                  CFG.qrisImageUrl
                    ? `<img src="${escapeHtml(CFG.qrisImageUrl)}" alt="Kode QRIS ${escapeHtml(CFG.storeName)}" />`
                    : renderDemoQrisSvg()
                }
              </div>
              <div class="qris-action-row">
                <div class="qris-total-pill">
                  <span>${formatIDR(total)}</span>
                  <button type="button" class="btn-mini" id="copyNominalBtn">Salin</button>
                </div>
                ${
                  CFG.qrisImageUrl
                    ? `<a href="${escapeHtml(CFG.qrisImageUrl)}" download="QRIS-STASY-STORE.jpg" class="btn-mini btn-mini-outline">Download QRIS</a>`
                    : ""
                }
              </div>

              <div class="proof-upload-box">
                <div style="font-size:0.78rem;color:var(--text-muted);margin-bottom:8px">
                  Upload screenshot bukti bayar QRIS (langsung masuk ke Dashboard Admin):
                </div>
                <label class="proof-upload-label" for="coProofFile">
                  📷 ${state.paymentProofDataUrl ? "Ganti Bukti Bayar" : "Pilih Screenshot Bukti Bayar"}
                </label>
                <input type="file" id="coProofFile" accept="image/*" class="hidden" />
                ${
                  state.paymentProofDataUrl
                    ? `<div class="proof-preview-wrap">
                        <img src="${state.paymentProofDataUrl}" alt="Preview Bukti QRIS" class="proof-preview-img" id="coProofPreviewImg" />
                        <button type="button" class="text-btn text-danger" id="coRemoveProofBtn">Hapus gambar</button>
                      </div>`
                    : ""
                }
              </div>
            </div>
            <button type="button" class="btn-pill btn-whatsapp" id="confirmOrderBtn" style="width:100%">
              Konfirmasi Bayar QRIS via WhatsApp (${formatIDR(total)})
            </button>`
          : `
            <div class="panel-card" style="margin-bottom:12px">
              <p style="margin:0;font-size:0.84rem;color:var(--text-muted)">
                Pesananmu akan diringkas otomatis dalam format rapi dan dikirim langsung ke WhatsApp Admin Order untuk cek stok & instruksi pembayaran.
              </p>
            </div>
            <button type="button" class="btn-pill btn-whatsapp" id="confirmOrderBtn" style="width:100%">
              Kirim Pesanan ke WhatsApp (${formatIDR(total)})
            </button>`
      }
    `;

    container.querySelector("[data-close-modal]").addEventListener("click", closeAllModals);

    const coLoginBtn = document.getElementById("coLoginPromptBtn");
    if (coLoginBtn) {
      coLoginBtn.addEventListener("click", () => openAuthModal("login"));
    }

    // Voucher input & apply
    const voucherInput = document.getElementById("coVoucherInput");
    if (voucherInput) {
      voucherInput.addEventListener("input", (e) => {
        state.voucherInput = e.target.value.toUpperCase();
      });
    }
    const applyVoucherBtn = document.getElementById("applyVoucherBtn");
    if (applyVoucherBtn) {
      applyVoucherBtn.addEventListener("click", async () => {
        const code = (state.voucherInput || "").trim().toUpperCase();
        if (!code) {
          showToast("Masukkan kode voucher terlebih dahulu.");
          return;
        }
        applyVoucherBtn.disabled = true;
        applyVoucherBtn.textContent = "Cek...";
        try {
          let found = null;
          if (SB.isConfigured()) {
            found = await SB.validateVoucher(code);
          } else if (code === "STASY10") {
            found = { code: "STASY10", discount_type: "percent", discount_value: 10, min_order: 15000, max_uses: 100, used_count: 0 };
          }
          if (!found) {
            showToast("Kode voucher tidak ditemukan atau tidak aktif.");
            renderCheckoutModal();
            return;
          }
          if (Number(found.used_count || 0) >= Number(found.max_uses || 1)) {
            showToast("Kuota voucher ini sudah habis.");
            renderCheckoutModal();
            return;
          }
          if (subtotal < Number(found.min_order || 0)) {
            showToast(`Minimal belanja ${formatIDR(found.min_order)} untuk voucher ${found.code}.`);
            renderCheckoutModal();
            return;
          }
          state.appliedVoucher = found;
          showToast(`Voucher ${found.code} berhasil dipakai!`);
          renderCheckoutModal();
        } catch (err) {
          showToast("Gagal cek voucher: " + err.message);
          renderCheckoutModal();
        }
      });
    }

    const removeVoucherBtn = document.getElementById("removeVoucherBtn");
    if (removeVoucherBtn) {
      removeVoucherBtn.addEventListener("click", () => {
        state.appliedVoucher = null;
        state.voucherInput = "";
        renderCheckoutModal();
      });
    }

    // Payment proof upload & compression
    const proofFileInput = document.getElementById("coProofFile");
    if (proofFileInput) {
      proofFileInput.addEventListener("change", async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          showToast("Mengompres bukti bayar...");
          state.paymentProofDataUrl = await compressImageToDataUrl(file, 920, 0.72);
          showToast("Bukti bayar siap dikirim!");
          renderCheckoutModal();
        } catch (err) {
          showToast(err.message || "Gagal memproses gambar.");
        }
      });
    }
    const proofPreview = document.getElementById("coProofPreviewImg");
    if (proofPreview) {
      proofPreview.addEventListener("click", () => openProofLightbox(state.paymentProofDataUrl));
    }
    const removeProofBtn = document.getElementById("coRemoveProofBtn");
    if (removeProofBtn) {
      removeProofBtn.addEventListener("click", () => {
        state.paymentProofDataUrl = "";
        renderCheckoutModal();
      });
    }

    document.getElementById("coBuyerName").addEventListener("input", (e) => {
      state.buyerName = e.target.value;
      saveStorage("stasy_store_buyer_name", state.buyerName);
    });
    document.getElementById("coBuyerContact").addEventListener("input", (e) => {
      state.buyerContact = e.target.value;
      saveStorage("stasy_store_buyer_contact", state.buyerContact);
    });

    container.querySelectorAll("[data-co-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.checkoutTab = btn.getAttribute("data-co-tab");
        renderCheckoutModal();
      });
    });

    const copyBtn = document.getElementById("copyNominalBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(String(total));
          showToast(`Nominal ${formatIDR(total)} disalin!`);
        } catch {
          showToast(`Total: ${formatIDR(total)}`);
        }
      });
    }

    document.getElementById("confirmOrderBtn").addEventListener("click", async () => {
      const name = state.buyerName.trim() || state.authProfile?.full_name || "Pelanggan";
      const contact = state.buyerContact.trim() || state.authUser?.email || "";
      const methodLabel = isQris ? "QRIS Statis (Sudah / Siap Transfer)" : "WhatsApp Direct";
      const voucherCode = state.appliedVoucher?.code || "";

      const lines = [
        `Halo Admin *${CFG.storeName}*, saya mau order:`,
        ``,
        `🆔 *Order ID*: ${activeOrderId}`,
        `👤 *Nama*: ${name}`,
        contact ? `📧 *Email / Catatan*: ${contact}` : null,
        `💳 *Metode*: ${methodLabel}`,
        voucherCode ? `🎟️ *Voucher*: ${voucherCode} (−${formatIDR(discountAmount)})` : null,
        state.paymentProofDataUrl ? `📷 *Bukti Bayar*: Sudah di-upload di website` : null,
        ``,
        `📦 *Detail Pesanan*:`,
        ...items.map(
          (it, i) =>
            `${i + 1}. ${it.productName} (${it.pkgLabel}) × ${it.qty} = ${formatIDR(it.price * it.qty)}${
              it.note ? `\n   Catatan: ${it.note}` : ""
            }`
        ),
        ``,
        `💰 *Total*: *${formatIDR(total)}*`,
        isQris ? `\nSaya lampirkan bukti transfer QRIS ya min. Terima kasih!` : `\nMohon info stok & langkah pembayarannya ya min. Terima kasih!`
      ].filter(Boolean);

      const waUrl = buildWhatsAppUrl(CFG.whatsappNumber, lines.join("\n"));
      const autoOrderTerms = buildOrderTermsText(items);

      // Save to Supabase cloud orders if logged in
      if (SB.isConfigured() && state.authUser) {
        try {
          await SB.createOrder({
            order_code: activeOrderId,
            user_id: state.authUser.id,
            buyer_name: name,
            buyer_email: state.authUser.email || contact,
            buyer_whatsapp: state.authProfile?.whatsapp || "",
            payment_method: isQris ? "QRIS Statis" : "WhatsApp",
            items,
            total,
            voucher_code: voucherCode,
            discount_amount: discountAmount,
            payment_proof: state.paymentProofDataUrl || "",
            order_terms: autoOrderTerms,
            status: "pending"
          });
          if (voucherCode) {
            await SB.incrementVoucherUsage(voucherCode);
          }
        } catch (err) {
          console.warn("Cloud order save failed:", err.message);
        }
      }

      // Also save to local orders history
      const orderRecord = {
        id: activeOrderId,
        createdAt: new Date().toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" }),
        buyerName: name,
        method: isQris ? "QRIS Statis" : "WhatsApp",
        items,
        total,
        voucher_code: voucherCode,
        discount_amount: discountAmount,
        order_terms: autoOrderTerms,
        waUrl
      };
      state.orders.unshift(orderRecord);
      saveStorage("stasy_store_orders", state.orders.slice(0, 30));

      if (checkoutFromCart) {
        state.cart = [];
        saveStorage("stasy_store_cart", state.cart);
        updateCartBadge();
      }

      closeAllModals();
      window.open(waUrl, "_blank", "noopener");
      showToast(`Order ${activeOrderId} tersimpan & membuka WhatsApp!`);
    });
  }

  // =========================================================
  // Orders History Modal (Cloud + Local Fallback)
  // =========================================================
  function formatOrderStatus(st) {
    const map = {
      pending: { label: "Menunggu Konfirmasi", cls: "st-pending" },
      processing: { label: "Sedang Diproses", cls: "st-processing" },
      completed: { label: "Selesai", cls: "st-completed" },
      cancelled: { label: "Dibatalkan", cls: "st-cancelled" }
    };
    return map[st] || { label: "Menunggu", cls: "st-pending" };
  }

  async function openOrdersModal() {
    showModal("ordersModal");
    if (SB.isConfigured() && state.authUser) {
      document.getElementById("ordersModalContent").innerHTML = `
        <div class="modal-head">
          <div><h2 class="modal-title">Pesanan Saya</h2><p class="modal-sub">Memuat pesanan akun kamu...</p></div>
          <button class="close-btn" data-close-modal aria-label="Tutup">&times;</button>
        </div>
        <div class="empty-state" style="padding:26px 10px"><p>Mengambil data dari server...</p></div>`;
      document.querySelector("#ordersModalContent [data-close-modal]").addEventListener("click", closeAllModals);
      try {
        state.cloudOrders = await SB.fetchMyOrders(state.authUser.id);
      } catch (err) {
        console.warn("fetchMyOrders:", err.message);
      }
    }
    renderOrdersModal();
  }

  function renderOrdersModal() {
    const container = document.getElementById("ordersModalContent");
    const isCloud = SB.isConfigured() && state.authUser;
    const list = isCloud ? state.cloudOrders : state.orders;

    container.innerHTML = `
      <div class="modal-head">
        <div>
          <h2 class="modal-title">Pesanan Saya</h2>
          <p class="modal-sub">${isCloud ? `Akun: ${escapeHtml(state.authUser.email)}` : "Tersimpan di perangkat ini"}</p>
        </div>
        <button class="close-btn" data-close-modal aria-label="Tutup">&times;</button>
      </div>

      ${
        !isCloud && SB.isConfigured()
          ? `<div class="auth-alert auth-alert-info" style="display:flex;align-items:center;justify-content:space-between;gap:8px">
              <span>Masuk ke akunmu untuk melihat status pesanan & detail akun kiriman admin.</span>
              <button type="button" class="btn-mini" id="ordersLoginBtn">Masuk</button>
            </div>`
          : ""
      }

      ${
        list.length
          ? `<div class="cart-list">
              ${list
                .map((ord, idx) => {
                  const orderCode = ord.order_code || ord.id;
                  const created = ord.created_at
                    ? new Date(ord.created_at).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" })
                    : ord.createdAt;
                  const method = ord.payment_method || ord.method || "QRIS Statis";
                  const st = formatOrderStatus(ord.status || "pending");
                  const items = Array.isArray(ord.items) ? ord.items : [];
                  return `
                  <div class="review-card" style="padding:13px">
                    <div class="review-top" style="margin-bottom:6px">
                      <div>
                        <strong style="font-size:0.88rem">${escapeHtml(orderCode)}</strong>
                        <span class="order-status-pill ${st.cls}" style="margin-left:6px">${escapeHtml(st.label)}</span>
                        <div style="font-size:0.74rem;color:var(--text-muted);margin-top:2px">${escapeHtml(created)} · ${escapeHtml(method)}</div>
                      </div>
                      <strong style="color:var(--sky);font-family:var(--font-display)">${formatIDR(ord.total)}</strong>
                    </div>
                    <div style="font-size:0.79rem;color:var(--text-muted)">
                      ${items.map((i) => `${escapeHtml(i.productName)} (${escapeHtml(i.pkgLabel)}) ×${i.qty}`).join(", ")}
                    </div>
                    ${
                      (() => {
                        const exp = getExpiryMeta(ord.expires_at);
                        if (!exp) return "";
                        return `<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-top:7px">
                          <span class="order-status-pill ${exp.cls}">${escapeHtml(exp.label)}</span>
                          ${
                            exp.state !== "active" && items[0]?.productId
                              ? `<button type="button" class="btn-mini" data-renew-prod="${escapeHtml(items[0].productId)}">🔄 Perpanjang Paket</button>`
                              : ""
                          }
                        </div>`;
                      })()
                    }
                    ${
                      ord.voucher_code || ord.payment_proof
                        ? `<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px">
                            ${ord.voucher_code ? `<span class="variant-chip variant-more">🎟️ ${escapeHtml(ord.voucher_code)} (−${formatIDR(ord.discount_amount || 0)})</span>` : ""}
                            ${ord.payment_proof ? `<span class="order-status-pill st-completed">📷 Bukti QRIS terkirim</span>` : ""}
                          </div>`
                        : ""
                    }
                    ${
                      ord.delivered_account
                        ? `<div class="delivered-vault-box">
                            <div class="delivered-vault-head">
                              <span>✅ DETAIL AKUN PREMIUM KAMU</span>
                              <button type="button" class="btn-mini" style="background:#22c55e" data-copy-delivered="${idx}">Salin Akun</button>
                            </div>
                            <pre class="delivered-vault-pre">${escapeHtml(ord.delivered_account)}</pre>
                            ${ord.admin_note ? `<div style="margin-top:6px;font-size:0.74rem;color:#cbd5e1">Catatan admin: ${escapeHtml(ord.admin_note)}</div>` : ""}
                          </div>`
                        : ""
                    }
                    ${
                      (() => {
                        const termsTxt = (ord.order_terms || buildOrderTermsText(items)).trim();
                        return termsTxt
                          ? `<details class="order-snk-box" ${ord.delivered_account ? "open" : ""}>
                              <summary>📋 Syarat & Ketentuan Akun & Garansi</summary>
                              <pre class="order-snk-pre">${escapeHtml(termsTxt)}</pre>
                            </details>`
                          : "";
                      })()
                    }
                    ${
                      isCloud && (ord.delivered_account || ord.status === "completed")
                        ? `<div class="login-proof-box">
                            <div class="login-proof-head">
                              <span>📲 Bukti Screenshot (SS) Berhasil Login</span>
                              ${
                                ord.login_proof
                                  ? `<span class="order-status-pill st-completed">✓ Garansi Aktif</span>`
                                  : `<span class="order-status-pill st-pending">Wajib Upload</span>`
                              }
                            </div>
                            <p style="margin:4px 0 8px;font-size:0.75rem;color:var(--text-muted)">
                              ${
                                ord.login_proof
                                  ? "SS berhasil login sudah diterima admin. Klik gambar untuk melihat."
                                  : "Setelah berhasil login ke aplikasi, wajib upload screenshot halaman akun agar garansi resmi aktif."
                              }
                            </p>
                            ${
                              ord.login_proof
                                ? `<div style="display:flex;align-items:center;gap:10px;margin-bottom:8px">
                                    <img src="${escapeHtml(ord.login_proof)}" alt="Bukti SS Login" class="admin-proof-thumb" data-zoom-cust-login="${idx}" />
                                    <div style="font-size:0.74rem;color:#6ee7b7">
                                      Terkirim ${ord.login_proof_at ? escapeHtml(new Date(ord.login_proof_at).toLocaleString("id-ID", { dateStyle: "short", timeStyle: "short" })) : "✓"}
                                    </div>
                                  </div>`
                                : ""
                            }
                            <label class="proof-upload-label" for="loginProofInput_${idx}">
                              📸 ${ord.login_proof ? "Ganti SS Berhasil Login" : "Upload SS Berhasil Login"}
                            </label>
                            <input type="file" id="loginProofInput_${idx}" accept="image/*" class="hidden" data-login-proof-file="${ord.id}" />
                          </div>`
                        : ""
                    }
                    ${
                      isCloud && ord.status === "completed" && !state.cloudReviews.some((r) => r.order_id === ord.id)
                        ? `<div class="review-write-box" data-rev-box="${ord.id}">
                            <div style="font-size:0.78rem;font-weight:700;color:#fdba74">⭐ Pesanan selesai! Tulis testimoni kamu:</div>
                            <div class="star-picker" data-star-picker="${ord.id}" data-rating="5">
                              ${[1, 2, 3, 4, 5].map((n) => `<button type="button" class="star-pick-btn active" data-star-val="${n}">★</button>`).join("")}
                            </div>
                            <textarea class="input-control" rows="2" data-rev-comment="${ord.id}" placeholder="Ceritakan pengalaman belanja di ${escapeHtml(CFG.storeName)}..."></textarea>
                            <button type="button" class="btn-mini" style="margin-top:8px" data-rev-submit="${ord.id}" data-rev-prod="${escapeHtml(items[0] ? `${items[0].productName} · ${items[0].pkgLabel}` : CFG.storeName)}">Kirim Testimoni</button>
                          </div>`
                        : isCloud && ord.status === "completed"
                          ? `<div style="margin-top:8px;font-size:0.75rem;color:var(--mint-text);font-weight:700">✓ Kamu sudah menulis testimoni untuk pesanan ini</div>`
                          : ""
                    }
                    ${
                      ord.waUrl
                        ? `<div style="margin-top:8px"><a href="${escapeHtml(ord.waUrl)}" target="_blank" rel="noopener" class="text-btn">Buka ulang chat WhatsApp →</a></div>`
                        : ""
                    }
                  </div>`;
                })
                .join("")}
            </div>`
          : `<div class="empty-state" style="padding:26px 10px">
              <h3>Belum ada riwayat pesanan</h3>
              <p>Pesanan yang kamu checkout lewat web akan muncul otomatis di sini.</p>
            </div>`
      }
    `;

    container.querySelector("[data-close-modal]").addEventListener("click", closeAllModals);
    const loginBtn = document.getElementById("ordersLoginBtn");
    if (loginBtn) loginBtn.addEventListener("click", () => openAuthModal("login"));

    container.querySelectorAll("[data-renew-prod]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pid = btn.getAttribute("data-renew-prod");
        closeAllModals();
        openProductModal(pid);
      });
    });

    container.querySelectorAll("[data-copy-delivered]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const idx = Number(btn.getAttribute("data-copy-delivered"));
        const text = list[idx]?.delivered_account || "";
        try {
          await navigator.clipboard.writeText(text);
          showToast("Detail akun berhasil disalin!");
        } catch {
          showToast("Silakan blok & salin manual detail akun di kotak hitam.");
        }
      });
    });

    // Customer upload & zoom SS Login Proof
    container.querySelectorAll("[data-zoom-cust-login]").forEach((img) => {
      img.addEventListener("click", () => {
        const idx = Number(img.getAttribute("data-zoom-cust-login"));
        if (list[idx]?.login_proof) openProofLightbox(list[idx].login_proof);
      });
    });

    container.querySelectorAll("[data-login-proof-file]").forEach((fileInput) => {
      fileInput.addEventListener("change", async (e) => {
        const file = e.target.files?.[0];
        const orderId = fileInput.getAttribute("data-login-proof-file");
        if (!file || !orderId) return;
        try {
          showToast("Mengunggah bukti SS Login...");
          const compressed = await compressImageToDataUrl(file, 920, 0.72);
          await SB.submitOrderLoginProof(orderId, compressed);
          state.cloudOrders = await SB.fetchMyOrders(state.authUser.id);
          showToast("✅ Bukti SS Login terkirim! Garansi resmi aktif.");
          renderOrdersModal();
        } catch (err) {
          showToast("Gagal upload SS Login: " + (err.message || "Pastikan SQL terbaru sudah dijalankan."));
        }
      });
    });

    // Interactive star picker & submit real review
    container.querySelectorAll("[data-star-picker]").forEach((picker) => {
      picker.querySelectorAll("[data-star-val]").forEach((starBtn) => {
        starBtn.addEventListener("click", () => {
          const val = Number(starBtn.getAttribute("data-star-val"));
          picker.setAttribute("data-rating", String(val));
          picker.querySelectorAll("[data-star-val]").forEach((b) => {
            b.classList.toggle("active", Number(b.getAttribute("data-star-val")) <= val);
          });
        });
      });
    });

    container.querySelectorAll("[data-rev-submit]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const orderId = btn.getAttribute("data-rev-submit");
        const prodLabel = btn.getAttribute("data-rev-prod") || CFG.storeName;
        const picker = container.querySelector(`[data-star-picker="${orderId}"]`);
        const rating = Number(picker?.getAttribute("data-rating") || 5);
        const comment = container.querySelector(`[data-rev-comment="${orderId}"]`)?.value.trim() || "";
        if (comment.length < 4) {
          showToast("Tulis ulasan minimal beberapa kata ya!");
          return;
        }
        btn.disabled = true;
        btn.textContent = "Mengirim...";
        try {
          await SB.submitReview({
            order_id: orderId,
            user_id: state.authUser.id,
            buyer_name: state.authProfile?.full_name || state.authUser.email?.split("@")[0] || "Pembeli",
            product_label: prodLabel,
            rating,
            comment
          });
          state.cloudReviews = await SB.fetchPublicReviews();
          showToast("Terima kasih! Testimoni kamu langsung tampil di Beranda.");
          renderOrdersModal();
          if (state.route === "1") renderCurrentView();
        } catch (err) {
          showToast("Gagal kirim testimoni: " + err.message);
          btn.disabled = false;
          btn.textContent = "Kirim Testimoni";
        }
      });
    });
  }

  // =========================================================
  // Customer & Admin Authentication Modal
  // =========================================================
  function openAuthModal(tab = "login") {
    state.authModalTab = tab;
    renderAuthModal();
    showModal("authModal");
  }

  function renderAuthModal(errorMsg = "") {
    const isLogin = state.authModalTab === "login";
    const configured = SB.isConfigured();
    const container = document.getElementById("authModalContent");

    container.innerHTML = `
      <div class="modal-head">
        <div>
          <h2 class="modal-title">${isLogin ? "Masuk ke Akun" : "Daftar Akun Baru"}</h2>
          <p class="modal-sub">${isLogin ? `Masuk sebagai pembeli atau admin ${escapeHtml(CFG.storeName)}` : "Buat akun gratis untuk melacak pesanan & terima detail akun langsung di web"}</p>
        </div>
        <button class="close-btn" data-close-modal aria-label="Tutup">&times;</button>
      </div>

      ${
        !configured
          ? `<div class="auth-alert auth-alert-info">
              <strong>Info Setup:</strong> Sistem akun (Supabase) sedang disiapkan. Isi <code>supabaseUrl</code> & <code>supabaseAnonKey</code> di <code>js/config-data.js</code> agar tombol Masuk/Daftar aktif.
            </div>`
          : ""
      }

      ${errorMsg ? `<div class="auth-alert auth-alert-error">${escapeHtml(errorMsg)}</div>` : ""}

      <div class="tab-pills" style="margin-bottom:14px">
        <button type="button" class="tab-pill ${isLogin ? "active" : ""}" data-auth-tab="login">Masuk</button>
        <button type="button" class="tab-pill ${!isLogin ? "active" : ""}" data-auth-tab="register">Daftar Baru</button>
      </div>

      <form class="form-stack" id="authForm">
        ${
          !isLogin
            ? `<div>
                <label class="field-label" for="authName">Nama Lengkap</label>
                <input class="input-control" id="authName" required placeholder="Contoh: Nadia Rahma" />
              </div>
              <div>
                <label class="field-label" for="authWa">Nomor WhatsApp</label>
                <input class="input-control" id="authWa" required placeholder="Contoh: 0851xxxx" />
              </div>`
            : ""
        }
        <div>
          <label class="field-label" for="authEmail">Email</label>
          <input class="input-control" id="authEmail" type="email" required placeholder="nama@gmail.com" />
        </div>
        <div>
          <label class="field-label" for="authPassword">Password</label>
          <input class="input-control" id="authPassword" type="password" minlength="6" required placeholder="Minimal 6 karakter" />
        </div>
        <button type="submit" class="btn-pill btn-primary-orange" id="authSubmitBtn" style="width:100%;margin-top:4px" ${!configured ? "disabled" : ""}>
          ${isLogin ? "Masuk Sekarang" : "Buat Akun"}
        </button>
      </form>
    `;

    container.querySelector("[data-close-modal]").addEventListener("click", closeAllModals);
    container.querySelectorAll("[data-auth-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.authModalTab = btn.getAttribute("data-auth-tab");
        renderAuthModal();
      });
    });

    const form = document.getElementById("authForm");
    if (form && configured) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const btn = document.getElementById("authSubmitBtn");
        btn.disabled = true;
        btn.textContent = "Memproses...";
        try {
          const email = document.getElementById("authEmail").value;
          const password = document.getElementById("authPassword").value;
          if (isLogin) {
            await SB.signIn({ email, password });
            await refreshAuthSession();
            closeAllModals();
            showToast(state.isAdmin ? "Selamat datang, Admin!" : "Berhasil masuk!");
            if (state.isAdmin) window.location.hash = "#/admin";
          } else {
            const fullName = document.getElementById("authName").value;
            const whatsapp = document.getElementById("authWa").value;
            const res = await SB.signUp({ email, password, fullName, whatsapp });
            await refreshAuthSession();
            closeAllModals();
            if (res.session) {
              showToast(state.isAdmin ? "Akun Admin aktif!" : "Pendaftaran berhasil & otomatis masuk!");
              if (state.isAdmin) window.location.hash = "#/admin";
            } else {
              showToast("Pendaftaran berhasil! Cek email untuk konfirmasi lalu Masuk.");
            }
          }
        } catch (err) {
          renderAuthModal(err.message || "Gagal memproses autentikasi.");
        }
      });
    }
  }

  function renderAuthHeaderUI() {
    const slot = document.getElementById("authHeaderSlot");
    const drawerSlot = document.getElementById("drawerAuthSlot");
    const drawerAdminLink = document.getElementById("drawerAdminLink");

    if (drawerAdminLink) {
      drawerAdminLink.classList.toggle("hidden", !state.isAdmin);
    }

    if (state.authUser) {
      const displayName = state.authProfile?.full_name || state.authUser.email?.split("@")[0] || "Akun";
      slot.innerHTML = `
        ${
          state.isAdmin
            ? `<a href="#/admin" class="btn-pill btn-admin-badge">⚡ Admin</a>`
            : `<button type="button" class="user-chip desktop-only" id="userChipBtn" title="${escapeHtml(state.authUser.email)}">
                <span>${escapeHtml(displayName)}</span>
              </button>`
        }
        <button type="button" class="btn-pill btn-outline" id="logoutHeaderBtn">Keluar</button>
      `;
      drawerSlot.innerHTML = `
        <div style="font-size:0.78rem;color:var(--text-muted);padding:4px 2px">Masuk sebagai <strong>${escapeHtml(state.authUser.email)}</strong></div>
        <button class="btn-soft-full" id="drawerLogoutBtn" style="color:var(--rose-text)">Keluar Akun</button>
      `;

      const chipBtn = document.getElementById("userChipBtn");
      if (chipBtn) chipBtn.addEventListener("click", openOrdersModal);
      document.getElementById("logoutHeaderBtn").addEventListener("click", handleLogout);
      document.getElementById("drawerLogoutBtn").addEventListener("click", () => {
        closeAllModals();
        handleLogout();
      });
    } else {
      slot.innerHTML = `
        <button class="btn-pill btn-outline" id="loginHeaderBtn" type="button">Masuk</button>
        <button class="btn-pill btn-primary-sky" id="registerHeaderBtn" type="button">Daftar</button>
      `;
      drawerSlot.innerHTML = `
        <button class="btn-pill btn-outline" id="drawerLoginBtn" style="width:100%">Masuk</button>
        <button class="btn-pill btn-primary-sky" id="drawerRegisterBtn" style="width:100%">Daftar Akun Baru</button>
      `;

      document.getElementById("loginHeaderBtn").addEventListener("click", () => openAuthModal("login"));
      document.getElementById("registerHeaderBtn").addEventListener("click", () => openAuthModal("register"));
      document.getElementById("drawerLoginBtn").addEventListener("click", () => openAuthModal("login"));
      document.getElementById("drawerRegisterBtn").addEventListener("click", () => openAuthModal("register"));
    }
  }

  async function handleLogout() {
    await SB.signOut();
    state.authUser = null;
    state.authProfile = null;
    state.isAdmin = false;
    state.cloudOrders = [];
    renderAuthHeaderUI();
    if (state.route === "admin") window.location.hash = "#/3";
    showToast("Kamu telah keluar dari akun.");
  }

  async function refreshAuthSession() {
    const sess = await SB.getSessionProfile();
    state.authUser = sess.user;
    state.authProfile = sess.profile;
    state.isAdmin = sess.isAdmin;
    if (state.authProfile?.full_name && !state.buyerName) {
      state.buyerName = state.authProfile.full_name;
    }
    if (state.authUser?.email && !state.buyerContact) {
      state.buyerContact = state.authUser.email;
    }
    renderAuthHeaderUI();
  }

  async function syncCatalogOverridesFromCloud() {
    if (!SB.isConfigured()) return;
    const overrides = await SB.fetchCatalogOverrides();
    if (!overrides.length) return;
    const byPkgId = new Map(overrides.map((o) => [o.pkg_id, o]));
    PRODUCTS.forEach((prod) => {
      prod.packages.forEach((pkg) => {
        const ov = byPkgId.get(pkg.id);
        if (ov) {
          pkg.price = Number(ov.price);
          pkg.stock = ov.is_active === false ? 0 : Number(ov.stock);
        }
      });
    });
    if (state.route === "3" || state.route === "1") {
      renderCurrentView();
    }
  }

  // =========================================================
  // View Admin: Dashboard Khusus Admin (#/admin)
  // =========================================================
  async function loadAdminData() {
    state.adminLoading = true;
    renderCurrentView();
    try {
      const [orders, inventory, vouchers, reviews, bundles, settings] = await Promise.all([
        SB.fetchAllOrders(),
        SB.fetchInventory(),
        SB.fetchAllVouchers().catch(() => []),
        SB.fetchPublicReviews().catch(() => []),
        SB.fetchFlashBundles().catch(() => null),
        SB.fetchSiteSettings().catch(() => ({}))
      ]);
      state.adminOrders = orders;
      state.adminInventory = inventory;
      state.adminVouchers = vouchers;
      state.cloudReviews = reviews;
      if (Array.isArray(bundles)) state.cloudBundles = bundles;
      if (Array.isArray(settings?.marquee) && settings.marquee.length) {
        state.marqueeList = settings.marquee;
        renderMarqueeTrack(state.marqueeList);
      }
      if (Array.isArray(settings?.notifications) && settings.notifications.length) {
        state.notifications = settings.notifications;
        renderNotifications();
      }
    } catch (err) {
      showToast("Gagal memuat data admin: " + err.message);
    } finally {
      state.adminLoading = false;
      if (state.route === "admin") renderCurrentView();
    }
  }

  async function syncVaultStockToCatalog(targetPkgIds = null) {
    // Count available accounts per pkg_id from latest inventory
    const freshInv = await SB.fetchInventory();
    state.adminInventory = freshInv;

    const counts = new Map();
    const touchedPkgs = new Set();
    freshInv.forEach((item) => {
      touchedPkgs.add(item.pkg_id);
      if (item.status === "available") {
        counts.set(item.pkg_id, (counts.get(item.pkg_id) || 0) + 1);
      }
    });

    const pkgIdsToSync = targetPkgIds ? [...new Set(targetPkgIds)] : [...touchedPkgs];
    let updatedCount = 0;

    for (const pkgId of pkgIdsToSync) {
      let matchedProd = null;
      let matchedPkg = null;
      for (const p of PRODUCTS) {
        const found = p.packages.find((x) => x.id === pkgId);
        if (found) {
          matchedProd = p;
          matchedPkg = found;
          break;
        }
      }
      if (!matchedProd || !matchedPkg) continue;
      const avail = counts.get(pkgId) || 0;
      await SB.upsertCatalogOverride({
        pkgId: matchedPkg.id,
        productId: matchedProd.id,
        price: matchedPkg.price,
        stock: avail,
        isActive: avail > 0
      });
      matchedPkg.stock = avail;
      updatedCount += 1;
    }
    return updatedCount;
  }

  function renderAdminView() {
    if (!SB.isConfigured()) {
      return `
        <div class="section-header">
          <div>
            <h1 class="section-title">dashboard admin</h1>
            <p class="section-subtitle">Hubungkan proyek Supabase untuk mengaktifkan Dashboard Admin, Gudang Stok Akun, dan Login Pembeli.</p>
          </div>
        </div>
        <div class="panel-card">
          <h3>Langkah Aktivasi (1 Menit)</h3>
          <ol class="rules-list">
            <li>Jalankan file SQL <code>supabase/schema.sql</code> di Supabase → <strong>SQL Editor</strong>.</li>
            <li>Salin <strong>Project URL</strong> & <strong>anon/publishable key</strong> dari Supabase → <strong>Settings → API</strong>.</li>
            <li>Isi ke <code>supabaseUrl</code> & <code>supabaseAnonKey</code> di <code>js/config-data.js</code> lalu commit ke GitHub.</li>
            <li>Daftar / Masuk menggunakan email admin <strong>${escapeHtml(CFG.adminEmail)}</strong>.</li>
          </ol>
        </div>
      `;
    }

    if (!state.authUser || !state.isAdmin) {
      return `
        <div class="empty-state" style="padding:48px 16px">
          <h3>🔒 Akses Khusus Admin ${escapeHtml(CFG.storeName)}</h3>
          <p>Silakan masuk menggunakan akun admin (<strong>${escapeHtml(CFG.adminEmail)}</strong>) untuk mengelola pesanan, gudang stok akun, dan harga produk.</p>
          <button type="button" class="btn-pill btn-primary-orange" id="adminLoginGateBtn" style="margin-top:12px">Masuk sebagai Admin</button>
        </div>
      `;
    }

    const totalOrders = state.adminOrders.length;
    const pendingOrders = state.adminOrders.filter((o) => o.status === "pending" || o.status === "processing").length;
    const totalRevenue = state.adminOrders
      .filter((o) => o.status === "completed")
      .reduce((sum, o) => sum + Number(o.total || 0), 0);
    const availableVault = state.adminInventory.filter((v) => v.status === "available").length;

    return `
      <div class="section-header">
        <div>
          <h1 class="section-title">dashboard admin</h1>
          <p class="section-subtitle">Kelola pesanan masuk, gudang stok akun premium, dan harga katalog secara real-time.</p>
        </div>
        <button type="button" class="btn-pill btn-outline" id="adminRefreshBtn">↻ Muat Ulang</button>
      </div>

      <div class="admin-kpi-grid">
        <div class="admin-kpi-card">
          <div class="admin-kpi-label">Perlu Diproses</div>
          <div class="admin-kpi-value" style="color:var(--accent)">${pendingOrders}</div>
        </div>
        <div class="admin-kpi-card">
          <div class="admin-kpi-label">Total Pesanan</div>
          <div class="admin-kpi-value">${totalOrders}</div>
        </div>
        <div class="admin-kpi-card">
          <div class="admin-kpi-label">Omzet Selesai</div>
          <div class="admin-kpi-value" style="color:var(--sky)">${formatIDR(totalRevenue)}</div>
        </div>
        <div class="admin-kpi-card">
          <div class="admin-kpi-label">Akun di Gudang</div>
          <div class="admin-kpi-value" style="color:var(--mint-text)">${availableVault}</div>
        </div>
      </div>

      <div class="tab-pills">
        <button class="tab-pill ${state.adminTab === "orders" ? "active" : ""}" data-admin-tab="orders">Pesanan (${totalOrders})</button>
        <button class="tab-pill ${state.adminTab === "vault" ? "active" : ""}" data-admin-tab="vault">Gudang Akun (${availableVault})</button>
        <button class="tab-pill ${state.adminTab === "catalog" ? "active" : ""}" data-admin-tab="catalog">Produk & Harga</button>
        <button class="tab-pill ${state.adminTab === "flash" ? "active" : ""}" data-admin-tab="flash">⚡ Flash Sale</button>
        <button class="tab-pill ${state.adminTab === "vouchers" ? "active" : ""}" data-admin-tab="vouchers">Voucher (${state.adminVouchers.length})</button>
        <button class="tab-pill ${state.adminTab === "reviews" ? "active" : ""}" data-admin-tab="reviews">Testimoni (${state.cloudReviews.length})</button>
        <button class="tab-pill ${state.adminTab === "settings" ? "active" : ""}" data-admin-tab="settings">📢 Pengumuman</button>
      </div>

      ${state.adminLoading ? `<div class="empty-state"><p>Memuat data dari Supabase...</p></div>` : ""}
      ${!state.adminLoading && state.adminTab === "orders" ? renderAdminOrdersTab() : ""}
      ${!state.adminLoading && state.adminTab === "vault" ? renderAdminVaultTab() : ""}
      ${!state.adminLoading && state.adminTab === "catalog" ? renderAdminCatalogTab() : ""}
      ${!state.adminLoading && state.adminTab === "flash" ? renderAdminFlashTab() : ""}
      ${!state.adminLoading && state.adminTab === "vouchers" ? renderAdminVouchersTab() : ""}
      ${!state.adminLoading && state.adminTab === "reviews" ? renderAdminReviewsTab() : ""}
      ${!state.adminLoading && state.adminTab === "settings" ? renderAdminSettingsTab() : ""}
    `;
  }

  function renderAdminOrdersTab() {
    const expiringCount = state.adminOrders.filter((o) => {
      const m = getExpiryMeta(o.expires_at);
      return o.status === "completed" && m && (m.state === "expiring" || m.state === "expired");
    }).length;

    const filtered = state.adminOrders.filter((o) => {
      if (state.adminOrderFilter === "all") return true;
      if (state.adminOrderFilter === "expiring") {
        const m = getExpiryMeta(o.expires_at);
        return o.status === "completed" && m && (m.state === "expiring" || m.state === "expired");
      }
      return o.status === state.adminOrderFilter;
    });
    const availableAccounts = state.adminInventory.filter((v) => v.status === "available");

    return `
      <div class="admin-toolbar">
        <div class="category-pills">
          ${[
            ["all", "Semua"],
            ["pending", "Menunggu"],
            ["processing", "Diproses"],
            ["completed", "Selesai"],
            ["expiring", `⏰ Mau Habis / Expired (${expiringCount})`],
            ["cancelled", "Dibatalkan"]
          ]
            .map(
              ([val, label]) =>
                `<button class="cat-pill ${state.adminOrderFilter === val ? "active" : ""}" data-ao-filter="${val}">${label}</button>`
            )
            .join("")}
        </div>
      </div>

      ${
        filtered.length
          ? `<div class="vault-list">
              ${filtered
                .map((ord) => {
                  const st = formatOrderStatus(ord.status);
                  const items = Array.isArray(ord.items) ? ord.items : [];
                  const created = new Date(ord.created_at).toLocaleString("id-ID", {
                    dateStyle: "medium",
                    timeStyle: "short"
                  });
                  const waReplyUrl = ord.buyer_whatsapp
                    ? buildWhatsAppUrl(
                        ord.buyer_whatsapp.replace(/^0/, "62"),
                        `Halo Kak ${ord.buyer_name}, pesanan *${ord.order_code}* di ${CFG.storeName} sudah selesai!\n\nDetail akun:\n${ord.delivered_account || "(cek di halaman Pesanan Saya di https://stasy.my.id)"}\n\nTerima kasih sudah order!`
                      )
                    : "";

                  const expMeta = getExpiryMeta(ord.expires_at);
                  const pkgTitle = items[0] ? `${items[0].productName} (${items[0].pkgLabel})` : "Paket Premium";
                  const waRemindUrl = ord.buyer_whatsapp
                    ? buildWhatsAppUrl(
                        ord.buyer_whatsapp.replace(/^0/, "62"),
                        expMeta && expMeta.daysLeft < 0
                          ? `Halo Kak ${ord.buyer_name}! Masa aktif paket *${pkgTitle}* (${ord.order_code}) di *${CFG.storeName}* telah berakhir pada ${expMeta.dateStr}.\n\nKalau mau perpanjang supaya lanjut terus, tinggal balas pesan ini atau order langsung di https://stasy.my.id ya! Terima kasih ✨`
                          : `Halo Kak ${ord.buyer_name}! Mengingatkan masa aktif paket *${pkgTitle}* (${ord.order_code}) di *${CFG.storeName}* ${expMeta ? `tinggal *${expMeta.daysLeft} hari lagi* (berakhir ${expMeta.dateStr})` : "akan segera berakhir"}.\n\nKalau mau perpanjang supaya akunnya lanjut tanpa putus, tinggal balas pesan ini atau order di https://stasy.my.id ya! Terima kasih ✨`
                      )
                    : "";

                  // Auto-suggest expiry date based on package duration if not set yet
                  const suggestedDays = parseDurationDaysFromItems(items);
                  const defaultExpDate = expMeta
                    ? expMeta.inputDate
                    : suggestedDays
                      ? new Date(Date.now() + suggestedDays * 86400000).toISOString().slice(0, 10)
                      : "";

                  return `
                    <article class="admin-order-card">
                      <div class="admin-order-top">
                        <div>
                          <strong>${escapeHtml(ord.order_code)}</strong>
                          <span class="order-status-pill ${st.cls}" style="margin-left:6px">${escapeHtml(st.label)}</span>
                          ${expMeta ? `<span class="order-status-pill ${expMeta.cls}" style="margin-left:6px">${escapeHtml(expMeta.label)}</span>` : ""}
                          <div style="font-size:0.78rem;color:var(--text-muted);margin-top:3px">
                            ${escapeHtml(ord.buyer_name)} · ${escapeHtml(ord.buyer_email || "-")} ${ord.buyer_whatsapp ? `· WA: ${escapeHtml(ord.buyer_whatsapp)}` : ""}
                          </div>
                          <div style="font-size:0.74rem;color:var(--text-soft)">${escapeHtml(created)} · ${escapeHtml(ord.payment_method)}</div>
                        </div>
                        <strong style="font-family:var(--font-display);font-size:1.05rem;color:var(--sky)">${formatIDR(ord.total)}</strong>
                      </div>

                      <div style="font-size:0.83rem;background:var(--surface-soft);padding:9px 11px;border-radius:10px">
                        ${items
                          .map(
                            (it) =>
                              `<div>• <strong>${escapeHtml(it.productName)}</strong> (${escapeHtml(it.pkgLabel)}) × ${it.qty}${it.note ? ` — <em>${escapeHtml(it.note)}</em>` : ""}</div>`
                          )
                          .join("")}
                        ${
                          ord.voucher_code
                            ? `<div style="margin-top:5px;color:#6ee7b7;font-weight:700">🎟️ Voucher: ${escapeHtml(ord.voucher_code)} (−${formatIDR(ord.discount_amount || 0)})</div>`
                            : ""
                        }
                      </div>

                      ${
                        ord.payment_proof
                          ? `<div class="admin-proof-box">
                              <img src="${escapeHtml(ord.payment_proof)}" alt="Bukti QRIS ${escapeHtml(ord.order_code)}" class="admin-proof-thumb" data-zoom-proof="${ord.id}" />
                              <div>
                                <strong style="font-size:0.82rem;color:#7dd3fc">📷 Bukti Transfer QRIS Terlampir</strong>
                                <div style="font-size:0.74rem;color:var(--text-muted);margin:2px 0 6px">Klik gambar untuk perbesar & cek nominal transfer.</div>
                                <button type="button" class="btn-mini" data-zoom-proof="${ord.id}">🔍 Lihat Bukti Bayar</button>
                              </div>
                            </div>`
                          : ""
                      }

                      ${
                        ord.login_proof
                          ? `<div class="admin-proof-box" style="background:rgba(16,185,129,0.09);border-color:rgba(52,211,153,0.3)">
                              <img src="${escapeHtml(ord.login_proof)}" alt="SS Login ${escapeHtml(ord.order_code)}" class="admin-proof-thumb" data-zoom-login-proof="${ord.id}" />
                              <div>
                                <strong style="font-size:0.82rem;color:#6ee7b7">📲 Bukti SS Berhasil Login (Garansi Aktif)</strong>
                                <div style="font-size:0.74rem;color:var(--text-muted);margin:2px 0 6px">
                                  Dikirim pembeli ${ord.login_proof_at ? escapeHtml(new Date(ord.login_proof_at).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" })) : ""}
                                </div>
                                <button type="button" class="btn-mini" style="background:#16a34a" data-zoom-login-proof="${ord.id}">🔍 Lihat SS Login</button>
                              </div>
                            </div>`
                          : ord.delivered_account || ord.status === "completed"
                            ? `<div style="font-size:0.75rem;color:#fcd34d;padding:6px 10px;border-radius:8px;background:rgba(245,158,11,0.1);border:1px solid rgba(245,158,11,0.22)">
                                ⏳ Menunggu pembeli meng-upload Bukti SS Berhasil Login
                              </div>`
                            : ""
                      }

                      <div class="admin-order-actions">
                        <div class="admin-inline-row">
                          <select class="input-control" style="width:auto;min-width:155px" data-order-status="${ord.id}">
                            <option value="pending" ${ord.status === "pending" ? "selected" : ""}>Menunggu</option>
                            <option value="processing" ${ord.status === "processing" ? "selected" : ""}>Sedang Diproses</option>
                            <option value="completed" ${ord.status === "completed" ? "selected" : ""}>Selesai</option>
                            <option value="cancelled" ${ord.status === "cancelled" ? "selected" : ""}>Dibatalkan</option>
                          </select>

                          <select class="input-control" style="flex:1;min-width:200px" data-order-vault-pick="${ord.id}">
                            <option value="">— Pilih akun dari Gudang Stok (${availableAccounts.length} tersedia) —</option>
                            ${availableAccounts
                              .map(
                                (v) =>
                                  `<option value="${v.id}">[${escapeHtml(v.product_name)} · ${escapeHtml(v.pkg_label)}] ${escapeHtml(v.credentials.slice(0, 48))}</option>`
                              )
                              .join("")}
                          </select>
                        </div>

                        <textarea class="input-control" rows="2" data-order-delivered="${ord.id}" placeholder="Detail akun yang dikirim ke pembeli (email, password, profil/PIN, atau link invite)...">${escapeHtml(ord.delivered_account || "")}</textarea>

                        <textarea class="input-control" rows="2" data-order-terms="${ord.id}" placeholder="📋 Syarat & Ketentuan akun/garansi (tampil di Pesanan Saya pembeli)...">${escapeHtml(ord.order_terms || buildOrderTermsText(items))}</textarea>

                        <div class="admin-inline-row">
                          <label style="font-size:0.75rem;color:var(--text-muted);font-weight:700">⏰ Berakhir Tgl:</label>
                          <input type="date" class="input-control" style="width:auto" data-order-expires="${ord.id}" value="${escapeHtml(defaultExpDate)}" />
                          <input class="input-control" style="flex:1;min-width:170px" data-order-note="${ord.id}" value="${escapeHtml(ord.admin_note || "")}" placeholder="Catatan tambahan untuk pembeli..." />
                          <button type="button" class="btn-pill btn-primary-orange" style="height:38px" data-order-save="${ord.id}">Simpan & Kirim</button>
                          ${waReplyUrl ? `<a href="${waReplyUrl}" target="_blank" rel="noopener" class="btn-pill btn-whatsapp" style="height:38px">Kirim WA</a>` : ""}
                          ${
                            waRemindUrl && ord.status === "completed"
                              ? `<a href="${waRemindUrl}" target="_blank" rel="noopener" class="btn-pill btn-outline" style="height:38px;border-color:rgba(251,191,36,0.45);color:#fcd34d">🔔 Ingatkan Perpanjang</a>`
                              : ""
                          }
                        </div>
                      </div>
                    </article>`;
                })
                .join("")}
            </div>`
          : `<div class="empty-state"><h3>Belum ada pesanan di filter ini</h3><p>Order dari pembeli yang login akan otomatis masuk ke sini.</p></div>`
      }
    `;
  }

  function renderAdminVaultTab() {
    const filtered = state.adminInventory.filter(
      (v) => state.adminVaultFilter === "all" || v.status === state.adminVaultFilter
    );
    const firstProd = PRODUCTS[0];

    return `
      <div class="panel-card" style="margin-bottom:16px">
        <h3>+ Tambah Stok Akun ke Gudang (Terkunci Khusus Admin)</h3>
        <form class="form-stack" id="vaultAddForm">
          <div class="admin-inline-row">
            <div style="flex:1;min-width:180px">
              <label class="field-label" for="vaultProductSelect">Aplikasi / Produk</label>
              <select class="input-control" id="vaultProductSelect">
                ${PRODUCTS.map((p) => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.name)}</option>`).join("")}
              </select>
            </div>
            <div style="flex:1;min-width:180px">
              <label class="field-label" for="vaultPkgSelect">Paket / Durasi</label>
              <select class="input-control" id="vaultPkgSelect">
                ${firstProd.packages.map((pkg) => `<option value="${escapeHtml(pkg.id)}">${escapeHtml(pkg.label)}</option>`).join("")}
              </select>
            </div>
          </div>

          <div>
            <label class="field-label" for="vaultCredsInput">Detail Akun (bisa banyak sekaligus: pisahkan tiap akun dengan baris kosong atau 1 baris = 1 akun)</label>
            <textarea class="input-control" id="vaultCredsInput" rows="3" required placeholder="Contoh:&#10;Email: netflix01@mail.com | Pass: Stasy123 | Profil 2 PIN 4545&#10;Email: netflix02@mail.com | Pass: Stasy456 | Profil 3 PIN 1212"></textarea>
          </div>

          <div class="admin-inline-row">
            <input class="input-control" id="vaultNotesInput" style="flex:1" placeholder="Catatan internal admin (misal: Exp 8 Jan 2027 / Supplier A)" />
            <button type="submit" class="btn-pill btn-primary-orange">Simpan ke Gudang</button>
          </div>
        </form>
      </div>

      <div class="admin-toolbar">
        <div class="category-pills">
          <button class="cat-pill ${state.adminVaultFilter === "available" ? "active" : ""}" data-av-filter="available">Tersedia</button>
          <button class="cat-pill ${state.adminVaultFilter === "delivered" ? "active" : ""}" data-av-filter="delivered">Sudah Dikirim</button>
          <button class="cat-pill ${state.adminVaultFilter === "all" ? "active" : ""}" data-av-filter="all">Semua</button>
        </div>
        <button type="button" class="btn-pill btn-outline" id="syncAllVaultStockBtn" style="height:36px;font-size:0.78rem">↻ Sinkronkan Stok ke Katalog</button>
      </div>

      ${
        filtered.length
          ? `<div class="vault-list">
              ${filtered
                .map(
                  (v) => `
                  <div class="vault-item">
                    <div class="admin-order-top">
                      <div>
                        <strong>${escapeHtml(v.product_name)}</strong> · <span style="color:var(--sky);font-weight:700">${escapeHtml(v.pkg_label)}</span>
                        <span class="order-status-pill ${v.status === "available" ? "st-completed" : "st-processing"}" style="margin-left:6px">
                          ${v.status === "available" ? "Tersedia" : "Sudah Dikirim"}
                        </span>
                        ${v.notes ? `<div style="font-size:0.74rem;color:var(--text-muted);margin-top:2px">Catatan: ${escapeHtml(v.notes)}</div>` : ""}
                      </div>
                      <div class="admin-inline-row">
                        <button type="button" class="btn-mini" data-vault-copy="${v.id}">Salin</button>
                        <button type="button" class="btn-mini" style="background:var(--rose-text)" data-vault-del="${v.id}">Hapus</button>
                      </div>
                    </div>
                    <div class="vault-cred-line">${escapeHtml(v.credentials)}</div>
                  </div>`
                )
                .join("")}
            </div>`
          : `<div class="empty-state"><h3>Gudang stok masih kosong</h3><p>Tambahkan stok akun premium kamu lewat form di atas — aman & hanya bisa dilihat oleh kamu sebagai admin.</p></div>`
      }
    `;
  }

  function renderAdminCatalogTab() {
    return `
      <p style="font-size:0.84rem;color:var(--text-muted);margin:0 0 12px">
        Ubah harga atau stok (isi <code>0</code> untuk status <strong>Habis</strong>) lalu klik <strong>Simpan</strong> — langsung live untuk semua pengunjung di <strong>https://stasy.my.id</strong>!
      </p>
      ${PRODUCTS.map(
        (p) => `
        <div class="catalog-admin-group">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px">
            <img src="${escapeHtml(getAppLogoPath(p.id))}" alt="${escapeHtml(p.name)}" style="width:28px;height:28px;border-radius:7px;object-fit:cover" />
            <strong>${escapeHtml(p.name)}</strong>
            <span class="variant-chip">${escapeHtml(p.category)}</span>
          </div>
          ${p.packages
            .map(
              (pkg) => `
              <div class="catalog-admin-pkg-row">
                <div style="font-size:0.82rem;font-weight:600">${escapeHtml(pkg.label)}</div>
                <input type="number" class="input-control" style="padding:7px 9px" data-cat-price="${pkg.id}" value="${pkg.price}" min="0" step="500" aria-label="Harga ${escapeHtml(pkg.label)}" />
                <input type="number" class="input-control" style="padding:7px 9px" data-cat-stock="${pkg.id}" value="${pkg.stock}" min="0" aria-label="Stok ${escapeHtml(pkg.label)}" />
                <button type="button" class="btn-mini" data-cat-save="${pkg.id}" data-cat-prod="${p.id}">Simpan</button>
              </div>`
            )
            .join("")}
        </div>`
      ).join("")}
    `;
  }

  function renderAdminFlashTab() {
    const list = Array.isArray(state.cloudBundles) ? state.cloudBundles : (window.STORE_BUNDLES || []).map((b, i) => ({
      id: b.id,
      badge: b.badge,
      title: b.title,
      subtitle: b.subtitle,
      app_1: b.apps?.[0] || "netflix",
      app_2: b.apps?.[1] || "viu",
      original_price: b.originalPrice,
      price: b.price,
      is_active: true,
      sort_order: i + 1
    }));
    const editing = list.find((x) => x.id === state.editingBundleId) || null;

    return `
      <div class="panel-card" style="margin-bottom:16px">
        <h3>${editing ? `✏️ Edit Paket Flash Sale: ${escapeHtml(editing.title)}` : "+ Tambah Paket Flash Sale Baru"}</h3>
        <form class="form-stack" id="flashBundleForm">
          <input type="hidden" id="fbIdInput" value="${escapeHtml(editing?.id || "")}" />
          <div class="admin-inline-row">
            <div style="flex:1.4;min-width:180px">
              <label class="field-label" for="fbTitleInput">Judul Paket</label>
              <input class="input-control" id="fbTitleInput" required value="${escapeHtml(editing?.title || "")}" placeholder="Contoh: Paket Marathon Drakor & Film" />
            </div>
            <div style="flex:1;min-width:140px">
              <label class="field-label" for="fbBadgeInput">Badge Label Merah</label>
              <input class="input-control" id="fbBadgeInput" required value="${escapeHtml(editing?.badge || "Hemat Rp10.000")}" placeholder="Contoh: Hemat Rp10.000" />
            </div>
          </div>
          <div>
            <label class="field-label" for="fbSubInput">Rincian Aplikasi & Durasi</label>
            <input class="input-control" id="fbSubInput" required value="${escapeHtml(editing?.subtitle || "")}" placeholder="Contoh: Netflix 1P2U (30 Hari) + Viu Antilimit (30 Hari)" />
          </div>
          <div class="admin-inline-row">
            <div style="flex:1;min-width:140px">
              <label class="field-label" for="fbApp1Select">Logo Aplikasi 1</label>
              <select class="input-control" id="fbApp1Select">
                ${PRODUCTS.map((p) => `<option value="${escapeHtml(p.id)}" ${(editing?.app_1 || "netflix") === p.id ? "selected" : ""}>${escapeHtml(p.name)}</option>`).join("")}
              </select>
            </div>
            <div style="flex:1;min-width:140px">
              <label class="field-label" for="fbApp2Select">Logo Aplikasi 2</label>
              <select class="input-control" id="fbApp2Select">
                ${PRODUCTS.map((p) => `<option value="${escapeHtml(p.id)}" ${(editing?.app_2 || "viu") === p.id ? "selected" : ""}>${escapeHtml(p.name)}</option>`).join("")}
              </select>
            </div>
            <div style="flex:0.8;min-width:120px">
              <label class="field-label" for="fbOrigInput">Harga Coret (Rp)</label>
              <input type="number" class="input-control" id="fbOrigInput" required min="0" value="${editing ? editing.original_price : 56000}" />
            </div>
            <div style="flex:0.8;min-width:120px">
              <label class="field-label" for="fbPriceInput">Harga Promo (Rp)</label>
              <input type="number" class="input-control" id="fbPriceInput" required min="0" value="${editing ? editing.price : 47000}" />
            </div>
          </div>
          <div class="admin-inline-row">
            <button type="submit" class="btn-pill btn-primary-orange">${editing ? "Simpan Perubahan" : "Simpan Paket Flash Sale"}</button>
            ${editing ? `<button type="button" class="btn-pill btn-outline" id="fbCancelEditBtn">Batal Edit</button>` : ""}
          </div>
        </form>
      </div>

      <div class="vault-list">
        ${list
          .map(
            (b) => `
            <div class="vault-item">
              <div class="admin-order-top">
                <div style="display:flex;align-items:center;gap:12px">
                  <div class="bundle-logos">
                    <img src="${escapeHtml(getAppLogoPath(b.app_1 || "netflix"))}" alt="" />
                    <img src="${escapeHtml(getAppLogoPath(b.app_2 || "viu"))}" alt="" />
                  </div>
                  <div>
                    <strong>${escapeHtml(b.title)}</strong>
                    <span class="order-status-pill ${b.is_active !== false ? "st-completed" : "st-cancelled"}" style="margin-left:6px">
                      ${b.is_active !== false ? "Aktif" : "Nonaktif"}
                    </span>
                    <div style="font-size:0.78rem;color:var(--text-muted)">${escapeHtml(b.subtitle)}</div>
                    <div style="font-size:0.8rem;margin-top:2px">
                      <span style="text-decoration:line-through;color:var(--text-soft)">${formatIDR(b.original_price)}</span>
                      → <strong style="color:var(--sky)">${formatIDR(b.price)}</strong>
                      · <span style="color:#fdba74">${escapeHtml(b.badge)}</span>
                    </div>
                  </div>
                </div>
                <div class="admin-inline-row">
                  <button type="button" class="btn-mini" style="background:#0284c7" data-fb-edit="${escapeHtml(b.id)}">Edit</button>
                  <button type="button" class="btn-mini" data-fb-toggle="${escapeHtml(b.id)}" data-fb-active="${b.is_active !== false ? "0" : "1"}">
                    ${b.is_active !== false ? "Matikan" : "Aktifkan"}
                  </button>
                  <button type="button" class="btn-mini" style="background:var(--rose-text)" data-fb-del="${escapeHtml(b.id)}">Hapus</button>
                </div>
              </div>
            </div>`
          )
          .join("")}
      </div>
    `;
  }

  function renderAdminSettingsTab() {
    return `
      <div class="info-split">
        <div class="panel-card">
          <h3>📢 Running Text Pengumuman Atas (Marquee)</h3>
          <p style="margin:0 0 10px;font-size:0.8rem;color:var(--text-muted)">Tulis 1 kalimat pengumuman per baris — langsung tampil berjalan di bagian atas seluruh halaman.</p>
          <textarea class="input-control" id="adminMarqueeTextarea" rows="5">${escapeHtml(state.marqueeList.join("\n"))}</textarea>
          <button type="button" class="btn-pill btn-primary-orange" id="saveMarqueeBtn" style="margin-top:10px">Simpan Running Text</button>
        </div>

        <div class="panel-card">
          <h3>🔔 Kirim Info ke Lonceng Notifikasi Pengunjung</h3>
          <form class="form-stack" id="adminNotifForm">
            <div>
              <label class="field-label" for="anTitle">Judul Notifikasi</label>
              <input class="input-control" id="anTitle" required placeholder="Contoh: Restock Spotify & Netflix Ready!" />
            </div>
            <div>
              <label class="field-label" for="anDesc">Isi Pesan</label>
              <textarea class="input-control" id="anDesc" rows="2" required placeholder="Tulis info promo atau restock terbaru..."></textarea>
            </div>
            <button type="submit" class="btn-pill btn-primary-sky">Kirim ke Lonceng Pengunjung</button>
          </form>
        </div>
      </div>
    `;
  }

  function renderAdminVouchersTab() {
    return `
      <div class="panel-card" style="margin-bottom:16px">
        <h3>+ Buat Voucher / Kupon Diskon Baru</h3>
        <form class="form-stack" id="voucherAddForm">
          <div class="admin-inline-row">
            <div style="flex:1;min-width:150px">
              <label class="field-label" for="vCodeInput">Kode Voucher</label>
              <input class="input-control" id="vCodeInput" required placeholder="Contoh: STASY15" style="text-transform:uppercase" />
            </div>
            <div style="flex:1;min-width:140px">
              <label class="field-label" for="vTypeSelect">Tipe Diskon</label>
              <select class="input-control" id="vTypeSelect">
                <option value="percent">Persen (%)</option>
                <option value="fixed">Nominal (Rp)</option>
              </select>
            </div>
            <div style="flex:1;min-width:130px">
              <label class="field-label" for="vValInput">Nilai Diskon</label>
              <input type="number" class="input-control" id="vValInput" required min="1" placeholder="10 atau 5000" />
            </div>
          </div>
          <div class="admin-inline-row">
            <div style="flex:1;min-width:140px">
              <label class="field-label" for="vMinInput">Min. Belanja (Rp)</label>
              <input type="number" class="input-control" id="vMinInput" value="15000" min="0" />
            </div>
            <div style="flex:1;min-width:140px">
              <label class="field-label" for="vMaxInput">Kuota Pemakaian</label>
              <input type="number" class="input-control" id="vMaxInput" value="100" min="1" />
            </div>
            <button type="submit" class="btn-pill btn-primary-orange" style="align-self:flex-end;height:40px">Simpan Voucher</button>
          </div>
        </form>
      </div>

      ${
        state.adminVouchers.length
          ? `<div class="vault-list">
              ${state.adminVouchers
                .map(
                  (v) => `
                  <div class="vault-item">
                    <div class="admin-order-top">
                      <div>
                        <strong style="font-size:1rem;color:#fdba74">${escapeHtml(v.code)}</strong>
                        <span class="order-status-pill ${v.is_active ? "st-completed" : "st-cancelled"}" style="margin-left:6px">
                          ${v.is_active ? "Aktif" : "Nonaktif"}
                        </span>
                        <div style="font-size:0.78rem;color:var(--text-muted);margin-top:3px">
                          Diskon: <strong>${v.discount_type === "percent" ? `${v.discount_value}%` : formatIDR(v.discount_value)}</strong>
                          · Min. Belanja ${formatIDR(v.min_order)}
                          · Dipakai ${v.used_count}/${v.max_uses}
                        </div>
                      </div>
                      <div class="admin-inline-row">
                        <button type="button" class="btn-mini" data-v-toggle="${escapeHtml(v.code)}" data-v-active="${v.is_active ? "0" : "1"}">
                          ${v.is_active ? "Nonaktifkan" : "Aktifkan"}
                        </button>
                        <button type="button" class="btn-mini" style="background:var(--rose-text)" data-v-del="${escapeHtml(v.code)}">Hapus</button>
                      </div>
                    </div>
                  </div>`
                )
                .join("")}
            </div>`
          : `<div class="empty-state"><h3>Belum ada voucher</h3><p>Buat kode promo pertamamu lewat form di atas (misal <code>STASY10</code>).</p></div>`
      }
    `;
  }

  function renderAdminReviewsTab() {
    return state.cloudReviews.length
      ? `<div class="vault-list">
          ${state.cloudReviews
            .map(
              (r) => `
              <div class="vault-item">
                <div class="admin-order-top">
                  <div>
                    <strong>${escapeHtml(r.buyer_name)}</strong> · <span style="color:var(--sky);font-size:0.8rem">${escapeHtml(r.product_label)}</span>
                    <div class="review-stars" style="margin-top:2px">${"★".repeat(r.rating)}</div>
                  </div>
                  <span style="font-size:0.74rem;color:var(--text-soft)">${new Date(r.created_at).toLocaleDateString("id-ID")}</span>
                </div>
                <p style="margin:0;font-size:0.85rem;color:#e2e8f0">${escapeHtml(r.comment)}</p>
                <div class="admin-inline-row">
                  <input class="input-control" style="flex:1" data-rev-reply-input="${r.id}" value="${escapeHtml(r.admin_reply || "")}" placeholder="Tulis balasan resmi ${escapeHtml(CFG.storeName)}..." />
                  <button type="button" class="btn-mini" data-rev-reply-save="${r.id}">Balas</button>
                </div>
              </div>`
            )
            .join("")}
        </div>`
      : `<div class="empty-state"><h3>Belum ada testimoni pembeli di database</h3><p>Setelah pesanan ditandai <strong>Selesai</strong>, pembeli bisa langsung menulis testimoni dari menu <strong>Pesanan Saya</strong>.</p></div>`;
  }

  function bindAdminEvents() {
    const gateBtn = document.getElementById("adminLoginGateBtn");
    if (gateBtn) gateBtn.addEventListener("click", () => openAuthModal("login"));

    const refreshBtn = document.getElementById("adminRefreshBtn");
    if (refreshBtn) refreshBtn.addEventListener("click", loadAdminData);

    document.querySelectorAll("[data-admin-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.adminTab = btn.getAttribute("data-admin-tab");
        renderCurrentView();
      });
    });

    document.querySelectorAll("[data-ao-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.adminOrderFilter = btn.getAttribute("data-ao-filter");
        renderCurrentView();
      });
    });

    document.querySelectorAll("[data-av-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.adminVaultFilter = btn.getAttribute("data-av-filter");
        renderCurrentView();
      });
    });

    // Picking an account from vault auto-fills the delivered textarea & sets status to completed
    document.querySelectorAll("[data-order-vault-pick]").forEach((sel) => {
      sel.addEventListener("change", () => {
        const orderId = sel.getAttribute("data-order-vault-pick");
        const invId = sel.value;
        if (!invId) return;
        const found = state.adminInventory.find((v) => v.id === invId);
        if (!found) return;
        const ta = document.querySelector(`[data-order-delivered="${orderId}"]`);
        const stSel = document.querySelector(`[data-order-status="${orderId}"]`);
        if (ta) ta.value = found.credentials;
        if (stSel) stSel.value = "completed";
      });
    });

    // Save order update (+ mark picked vault item delivered)
    document.querySelectorAll("[data-order-save]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const orderId = btn.getAttribute("data-order-save");
        const status = document.querySelector(`[data-order-status="${orderId}"]`)?.value || "pending";
        const delivered_account = document.querySelector(`[data-order-delivered="${orderId}"]`)?.value.trim() || "";
        const order_terms = document.querySelector(`[data-order-terms="${orderId}"]`)?.value.trim() || "";
        const admin_note = document.querySelector(`[data-order-note="${orderId}"]`)?.value.trim() || "";
        const rawExpDate = document.querySelector(`[data-order-expires="${orderId}"]`)?.value || "";
        const expires_at =
          status === "completed" && rawExpDate
            ? new Date(`${rawExpDate}T23:59:59+07:00`).toISOString()
            : status === "cancelled"
              ? null
              : undefined;
        const pickedVaultId = document.querySelector(`[data-order-vault-pick="${orderId}"]`)?.value || "";

        btn.disabled = true;
        btn.textContent = "Menyimpan...";
        try {
          const updateFields = { status, delivered_account, order_terms, admin_note };
          if (expires_at !== undefined) updateFields.expires_at = expires_at;
          await SB.updateOrder(orderId, updateFields);
          if (pickedVaultId) {
            const pickedItem = state.adminInventory.find((v) => v.id === pickedVaultId);
            await SB.markInventoryDelivered(pickedVaultId, orderId);
            if (pickedItem?.pkg_id) {
              await syncVaultStockToCatalog([pickedItem.pkg_id]);
            }
          }
          showToast("Pesanan diperbarui & stok gudang disinkronkan!");
          await loadAdminData();
        } catch (err) {
          showToast("Gagal menyimpan: " + err.message);
          btn.disabled = false;
          btn.textContent = "Simpan & Kirim";
        }
      });
    });

    // Zoom uploaded payment proof & customer SS login proof
    document.querySelectorAll("[data-zoom-proof]").forEach((el) => {
      el.addEventListener("click", () => {
        const oid = el.getAttribute("data-zoom-proof");
        const ord = state.adminOrders.find((o) => o.id === oid);
        if (ord?.payment_proof) openProofLightbox(ord.payment_proof);
      });
    });

    document.querySelectorAll("[data-zoom-login-proof]").forEach((el) => {
      el.addEventListener("click", () => {
        const oid = el.getAttribute("data-zoom-login-proof");
        const ord = state.adminOrders.find((o) => o.id === oid);
        if (ord?.login_proof) openProofLightbox(ord.login_proof);
      });
    });

    // Manual sync all vault stock to catalog
    const syncAllBtn = document.getElementById("syncAllVaultStockBtn");
    if (syncAllBtn) {
      syncAllBtn.addEventListener("click", async () => {
        syncAllBtn.disabled = true;
        syncAllBtn.textContent = "Menyinkronkan...";
        try {
          const count = await syncVaultStockToCatalog(null);
          showToast(`Berhasil sinkronkan stok ${count} paket dari Gudang ke Katalog!`);
        } catch (err) {
          showToast("Gagal sinkron stok: " + err.message);
        } finally {
          syncAllBtn.disabled = false;
          syncAllBtn.textContent = "↻ Sinkronkan Stok ke Katalog";
        }
      });
    }

    // Vault add form
    const prodSelect = document.getElementById("vaultProductSelect");
    const pkgSelect = document.getElementById("vaultPkgSelect");
    if (prodSelect && pkgSelect) {
      prodSelect.addEventListener("change", () => {
        const p = PRODUCTS.find((x) => x.id === prodSelect.value);
        if (!p) return;
        pkgSelect.innerHTML = p.packages
          .map((pkg) => `<option value="${escapeHtml(pkg.id)}">${escapeHtml(pkg.label)}</option>`)
          .join("");
      });
    }

    const vaultForm = document.getElementById("vaultAddForm");
    if (vaultForm) {
      vaultForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const prod = PRODUCTS.find((x) => x.id === prodSelect.value);
        const pkg = prod?.packages.find((x) => x.id === pkgSelect.value);
        const rawText = document.getElementById("vaultCredsInput").value.trim();
        const notes = document.getElementById("vaultNotesInput").value.trim();
        if (!prod || !pkg || !rawText) return;

        // Support bulk lines: each non-empty line becomes 1 account item
        const entries = rawText
          .split(/\r?\n/)
          .map((line) => line.trim())
          .filter(Boolean);

        const rows = entries.map((cred) => ({
          product_id: prod.id,
          product_name: prod.name,
          pkg_id: pkg.id,
          pkg_label: pkg.label,
          credentials: cred,
          notes,
          status: "available"
        }));

        try {
          await SB.addInventoryItems(rows);
          await syncVaultStockToCatalog([pkg.id]);
          showToast(`${rows.length} akun disimpan & stok Katalog otomatis terupdate!`);
          await loadAdminData();
        } catch (err) {
          showToast("Gagal simpan ke Gudang: " + err.message);
        }
      });
    }

    document.querySelectorAll("[data-vault-copy]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.getAttribute("data-vault-copy");
        const item = state.adminInventory.find((v) => v.id === id);
        if (!item) return;
        try {
          await navigator.clipboard.writeText(item.credentials);
          showToast("Detail akun disalin!");
        } catch {
          showToast("Gagal menyalin otomatis.");
        }
      });
    });

    document.querySelectorAll("[data-vault-del]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.getAttribute("data-vault-del");
        const item = state.adminInventory.find((v) => v.id === id);
        try {
          await SB.deleteInventoryItem(id);
          if (item?.pkg_id) await syncVaultStockToCatalog([item.pkg_id]);
          showToast("Item dihapus & stok Katalog disinkronkan.");
          await loadAdminData();
        } catch (err) {
          showToast("Gagal hapus: " + err.message);
        }
      });
    });

    // Voucher management handlers
    const voucherForm = document.getElementById("voucherAddForm");
    if (voucherForm) {
      voucherForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        try {
          await SB.upsertVoucher({
            code: document.getElementById("vCodeInput").value,
            discount_type: document.getElementById("vTypeSelect").value,
            discount_value: document.getElementById("vValInput").value,
            min_order: document.getElementById("vMinInput").value,
            max_uses: document.getElementById("vMaxInput").value,
            is_active: true
          });
          showToast("Voucher berhasil disimpan!");
          await loadAdminData();
        } catch (err) {
          showToast("Gagal simpan voucher: " + err.message);
        }
      });
    }

    document.querySelectorAll("[data-v-toggle]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const code = btn.getAttribute("data-v-toggle");
        const nextActive = btn.getAttribute("data-v-active") === "1";
        try {
          await SB.toggleVoucher(code, nextActive);
          showToast(`Voucher ${code} ${nextActive ? "diaktifkan" : "dinonaktifkan"}.`);
          await loadAdminData();
        } catch (err) {
          showToast("Gagal ubah status voucher: " + err.message);
        }
      });
    });

    document.querySelectorAll("[data-v-del]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const code = btn.getAttribute("data-v-del");
        try {
          await SB.deleteVoucher(code);
          showToast(`Voucher ${code} dihapus.`);
          await loadAdminData();
        } catch (err) {
          showToast("Gagal hapus voucher: " + err.message);
        }
      });
    });

    // Admin reply to customer reviews
    document.querySelectorAll("[data-rev-reply-save]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const revId = btn.getAttribute("data-rev-reply-save");
        const replyText = document.querySelector(`[data-rev-reply-input="${revId}"]`)?.value.trim() || "";
        try {
          await SB.replyReview(revId, replyText);
          showToast("Balasan testimoni tersimpan!");
          await loadAdminData();
        } catch (err) {
          showToast("Gagal simpan balasan: " + err.message);
        }
      });
    });

    // Flash Sale Bundle Admin handlers
    const fbForm = document.getElementById("flashBundleForm");
    if (fbForm) {
      fbForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        try {
          await SB.upsertFlashBundle({
            id: document.getElementById("fbIdInput").value.trim() || undefined,
            title: document.getElementById("fbTitleInput").value,
            badge: document.getElementById("fbBadgeInput").value,
            subtitle: document.getElementById("fbSubInput").value,
            app_1: document.getElementById("fbApp1Select").value,
            app_2: document.getElementById("fbApp2Select").value,
            original_price: document.getElementById("fbOrigInput").value,
            price: document.getElementById("fbPriceInput").value,
            is_active: true
          });
          state.editingBundleId = null;
          showToast("Paket Flash Sale berhasil disimpan!");
          await loadAdminData();
        } catch (err) {
          showToast("Gagal simpan Flash Sale: " + err.message);
        }
      });
    }

    const fbCancelBtn = document.getElementById("fbCancelEditBtn");
    if (fbCancelBtn) {
      fbCancelBtn.addEventListener("click", () => {
        state.editingBundleId = null;
        renderCurrentView();
      });
    }

    document.querySelectorAll("[data-fb-edit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.editingBundleId = btn.getAttribute("data-fb-edit");
        renderCurrentView();
        window.scrollTo({ top: 180, behavior: "smooth" });
      });
    });

    document.querySelectorAll("[data-fb-toggle]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.getAttribute("data-fb-toggle");
        const nextActive = btn.getAttribute("data-fb-active") === "1";
        try {
          await SB.toggleFlashBundle(id, nextActive);
          showToast(`Flash Sale ${nextActive ? "diaktifkan" : "dinonaktifkan"}.`);
          await loadAdminData();
        } catch (err) {
          showToast("Gagal ubah status Flash Sale: " + err.message);
        }
      });
    });

    document.querySelectorAll("[data-fb-del]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.getAttribute("data-fb-del");
        try {
          await SB.deleteFlashBundle(id);
          showToast("Paket Flash Sale dihapus.");
          await loadAdminData();
        } catch (err) {
          showToast("Gagal hapus Flash Sale: " + err.message);
        }
      });
    });

    // Announcements & Broadcast Notification handlers
    const saveMarqueeBtn = document.getElementById("saveMarqueeBtn");
    if (saveMarqueeBtn) {
      saveMarqueeBtn.addEventListener("click", async () => {
        const lines = (document.getElementById("adminMarqueeTextarea")?.value || "")
          .split(/\r?\n/)
          .map((s) => s.trim())
          .filter(Boolean);
        if (!lines.length) {
          showToast("Isi minimal 1 baris running text.");
          return;
        }
        try {
          await SB.saveSiteSetting("marquee", lines);
          state.marqueeList = lines;
          renderMarqueeTrack(lines);
          showToast("Running text pengumuman berhasil diperbarui live!");
        } catch (err) {
          showToast("Gagal simpan running text: " + err.message);
        }
      });
    }

    const adminNotifForm = document.getElementById("adminNotifForm");
    if (adminNotifForm) {
      adminNotifForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const newNotif = {
          id: "n-" + Date.now(),
          title: document.getElementById("anTitle").value.trim(),
          desc: document.getElementById("anDesc").value.trim(),
          time: new Date().toLocaleDateString("id-ID", { day: "numeric", month: "short" }),
          unread: true
        };
        const updatedList = [newNotif, ...state.notifications].slice(0, 10);
        try {
          await SB.saveSiteSetting("notifications", updatedList);
          state.notifications = updatedList;
          renderNotifications();
          adminNotifForm.reset();
          showToast("Notifikasi berhasil dikirim ke lonceng semua pengunjung!");
        } catch (err) {
          showToast("Gagal kirim notifikasi: " + err.message);
        }
      });
    }

    // Live Catalog Price & Stock Save
    document.querySelectorAll("[data-cat-save]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const pkgId = btn.getAttribute("data-cat-save");
        const productId = btn.getAttribute("data-cat-prod");
        const price = Number(document.querySelector(`[data-cat-price="${pkgId}"]`)?.value || 0);
        const stock = Number(document.querySelector(`[data-cat-stock="${pkgId}"]`)?.value || 0);
        btn.disabled = true;
        btn.textContent = "...";
        try {
          await SB.upsertCatalogOverride({ pkgId, productId, price, stock, isActive: stock > 0 });
          const prod = PRODUCTS.find((p) => p.id === productId);
          const pkg = prod?.packages.find((x) => x.id === pkgId);
          if (pkg) {
            pkg.price = price;
            pkg.stock = stock;
          }
          showToast(`Harga & stok disimpan live!`);
        } catch (err) {
          showToast("Gagal simpan katalog: " + err.message);
        } finally {
          btn.disabled = false;
          btn.textContent = "Simpan";
        }
      });
    });
  }

  // =========================================================
  // Notifications
  // =========================================================
  function renderNotifications() {
    const unreadCount = state.notifications.filter((n) => n.unread).length;
    const badge = document.getElementById("notifBadge");
    badge.textContent = String(unreadCount);
    badge.classList.toggle("hidden", unreadCount === 0);

    const listEl = document.getElementById("notifList");
    if (!state.notifications.length) {
      listEl.innerHTML = `<div class="empty-state" style="padding:24px 12px"><p style="margin:0">Tidak ada notifikasi.</p></div>`;
      return;
    }

    listEl.innerHTML = state.notifications
      .map(
        (n) => `
        <div class="notif-item ${n.unread ? "unread" : ""}">
          <h5>${escapeHtml(n.title)}</h5>
          <p>${escapeHtml(n.desc)}</p>
          <span class="notif-time">${escapeHtml(n.time)}</span>
        </div>`
      )
      .join("");
  }

  // =========================================================
  // Floating Music Player
  // =========================================================
  function parseMusicUrlToEmbed(url) {
    const clean = url.trim();
    if (!clean) return null;

    // Spotify track / playlist / album
    const spMatch = clean.match(/open\.spotify\.com\/(track|playlist|album)\/([a-zA-Z0-9]+)/);
    if (spMatch) {
      return `https://open.spotify.com/embed/${spMatch[1]}/${spMatch[2]}?utm_source=generator&theme=0`;
    }
    if (clean.includes("open.spotify.com/embed/")) return clean;

    // YouTube watch or youtu.be
    const ytMatch =
      clean.match(/youtube\.com\/watch\?v=([a-zA-Z0-9_-]+)/) ||
      clean.match(/youtu\.be\/([a-zA-Z0-9_-]+)/);
    if (ytMatch) {
      return `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1`;
    }

    return null;
  }

  function renderMusicEmbed() {
    const slot = document.getElementById("musicEmbedSlot");
    if (!state.musicActive || !state.musicEmbedUrl) {
      slot.innerHTML = `<p class="music-placeholder">Klik <strong>Putar Playlist Santai</strong> atau tempel link Spotify / YouTube di bawah.</p>`;
      return;
    }
    slot.innerHTML = `<iframe src="${escapeHtml(state.musicEmbedUrl)}" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>`;
  }

  // =========================================================
  // Modals, Popovers & Drawer Helpers
  // =========================================================
  function showModal(id) {
    closeAllModals(false);
    document.getElementById("modalBackdrop").classList.remove("hidden");
    document.getElementById(id).classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function openDrawer() {
    closeAllModals(false);
    document.getElementById("modalBackdrop").classList.remove("hidden");
    document.getElementById("menuDrawer").classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeAllModals(unlockScroll = true) {
    ["productModal", "cartModal", "checkoutModal", "ordersModal", "authModal", "menuDrawer"].forEach((id) => {
      document.getElementById(id).classList.add("hidden");
    });
    document.getElementById("modalBackdrop").classList.add("hidden");
    if (unlockScroll) document.body.style.overflow = "";
  }

  function bindGlobalEvents() {
    window.addEventListener("hashchange", () => {
      closeAllModals();
      syncRoute(true);
    });

    document.getElementById("modalBackdrop").addEventListener("click", () => closeAllModals());
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeAllModals();
        document.getElementById("notifPopover").classList.add("hidden");
        document.getElementById("musicPopover").classList.add("hidden");
      }
    });

    // Header & Mobile Buttons
    document.getElementById("cartBtn").addEventListener("click", openCartModal);
    document.getElementById("ordersHeaderBtn").addEventListener("click", openOrdersModal);
    document.getElementById("mobileOrdersBtn").addEventListener("click", openOrdersModal);
    document.getElementById("mobileMenuBtn").addEventListener("click", openDrawer);
    document.getElementById("closeDrawerBtn").addEventListener("click", () => closeAllModals());
    document.getElementById("drawerCartBtn").addEventListener("click", openCartModal);
    document.getElementById("drawerOrdersBtn").addEventListener("click", openOrdersModal);
    document.querySelectorAll(".drawer-link").forEach((a) => {
      a.addEventListener("click", () => closeAllModals());
    });

    // Notification Popover
    const notifBtn = document.getElementById("notifBtn");
    const notifPopover = document.getElementById("notifPopover");
    notifBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      notifPopover.classList.toggle("hidden");
      document.getElementById("musicPopover").classList.add("hidden");
    });

    document.getElementById("markReadBtn").addEventListener("click", () => {
      state.notifications = state.notifications.map((n) => ({ ...n, unread: false }));
      saveStorage("nova_store_notifs", state.notifications);
      renderNotifications();
      showToast("Semua notifikasi ditandai sudah dibaca");
    });

    document.getElementById("clearNotifBtn").addEventListener("click", () => {
      state.notifications = [];
      saveStorage("nova_store_notifs", state.notifications);
      renderNotifications();
    });

    // Floating Music Player
    const musicFab = document.getElementById("musicFab");
    const musicPopover = document.getElementById("musicPopover");
    musicFab.addEventListener("click", (e) => {
      e.stopPropagation();
      musicPopover.classList.toggle("hidden");
      notifPopover.classList.add("hidden");
    });

    document.getElementById("playDefaultMusicBtn").addEventListener("click", () => {
      state.musicActive = true;
      state.musicEmbedUrl = CFG.defaultMusicEmbed;
      renderMusicEmbed();
      showToast("Memuat playlist musik santai...");
    });

    document.getElementById("applyMusicBtn").addEventListener("click", () => {
      const raw = document.getElementById("musicUrlInput").value;
      const embed = parseMusicUrlToEmbed(raw);
      if (!embed) {
        showToast("Tempel link Spotify atau YouTube yang valid ya.");
        return;
      }
      state.musicActive = true;
      state.musicEmbedUrl = embed;
      renderMusicEmbed();
      showToast("Musik latar diperbarui!");
    });

    document.getElementById("disableMusicBtn").addEventListener("click", () => {
      state.musicActive = false;
      state.musicEmbedUrl = "";
      renderMusicEmbed();
      musicPopover.classList.add("hidden");
      showToast("Musik dimatikan");
    });

    // Click outside popovers to close
    document.addEventListener("click", (e) => {
      if (!notifPopover.contains(e.target) && !notifBtn.contains(e.target)) {
        notifPopover.classList.add("hidden");
      }
      if (!musicPopover.contains(e.target) && !musicFab.contains(e.target)) {
        musicPopover.classList.add("hidden");
      }
    });
  }

  // Boot
  initShell();
  renderAuthHeaderUI();
  syncRoute(false);

  (async function bootBackend() {
    if (!SB.isConfigured()) return;
    const [, , cloudRevs, cloudBundles, settings] = await Promise.all([
      refreshAuthSession(),
      syncCatalogOverridesFromCloud(),
      SB.fetchPublicReviews().catch(() => []),
      SB.fetchFlashBundles().catch(() => null),
      SB.fetchSiteSettings().catch(() => ({}))
    ]);
    state.cloudReviews = cloudRevs || [];
    if (Array.isArray(cloudBundles)) state.cloudBundles = cloudBundles;
    if (Array.isArray(settings?.marquee) && settings.marquee.length) {
      state.marqueeList = settings.marquee;
      renderMarqueeTrack(state.marqueeList);
    }
    if (Array.isArray(settings?.notifications) && settings.notifications.length) {
      state.notifications = settings.notifications;
      renderNotifications();
    }
    if (state.route === "1" || state.route === "3") renderCurrentView();
    if (state.route === "5") loadLiveLeaderboardForTab(state.leaderboardTab);
    if (state.route === "admin" && state.isAdmin) {
      loadAdminData();
    }
    const client = SB.getClient();
    if (client) {
      client.auth.onAuthStateChange(async () => {
        await refreshAuthSession();
        if (state.route === "admin") {
          renderCurrentView();
          if (state.isAdmin) loadAdminData();
        }
      });
    }
  })();
})();
