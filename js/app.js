(() => {
  const CFG = window.STORE_CONFIG;
  const PRODUCTS = window.STORE_PRODUCTS;
  const CATEGORIES = window.STORE_CATEGORIES;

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
    cart: loadStorage("nova_store_cart", []),
    orders: loadStorage("nova_store_orders", []),
    notifications: loadStorage("nova_store_notifs", CFG.notifications),
    modalProduct: null,
    selectedPkgId: null,
    modalQty: 1,
    modalNote: "",
    checkoutItems: [],
    checkoutTab: "qris", // 'qris' | 'wa'
    buyerName: loadStorage("nova_store_buyer_name", ""),
    buyerContact: loadStorage("nova_store_buyer_contact", ""),
    musicActive: false,
    musicEmbedUrl: ""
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
    const marqueeTrack = document.getElementById("marqueeTrack");
    const items = [...CFG.marqueeItems, ...CFG.marqueeItems];
    marqueeTrack.innerHTML = items
      .map((t) => `<span>${escapeHtml(t)}</span><span class="marquee-dot"></span>`)
      .join("");

    // Footer contacts
    const footerContacts = document.getElementById("footerContacts");
    footerContacts.innerHTML = CFG.admins
      .map(
        (adm) =>
          `<li><a href="${buildWhatsAppUrl(adm.wa, `Halo ${adm.name} ${CFG.storeName}, saya mau tanya produk.`)}" target="_blank" rel="noopener">${escapeHtml(adm.name)} (${escapeHtml(adm.role)})</a></li>`
      )
      .join("");

    updateCartBadge();
    renderNotifications();
    bindGlobalEvents();
  }

  // =========================================================
  // Router
  // =========================================================
  function getHashRoute() {
    const h = window.location.hash || "#/3";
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
      default:
        root.innerHTML = renderCatalogView();
        bindCatalogEvents();
    }
  }

  // =========================================================
  // View 1: Beranda (#/1)
  // =========================================================
  function renderHomeView() {
    const bestSellers = PRODUCTS.filter((p) => p.bestSeller || p.sold >= 160).slice(0, 5);
    const reviewsPerPage = 4;
    const totalPages = Math.ceil(window.STORE_REVIEWS.length / reviewsPerPage);
    const startIdx = (state.reviewPage - 1) * reviewsPerPage;
    const pageReviews = window.STORE_REVIEWS.slice(startIdx, startIdx + reviewsPerPage);

    return `
      <section class="hero-card">
        <span class="hero-eyebrow">⚡ Instant Process · QRIS & WhatsApp Checkout</span>
        <h1 class="hero-title">${escapeHtml(CFG.storeTagline)}</h1>
        <p class="hero-desc">${escapeHtml(CFG.storeSubtitle)}</p>
        <div class="hero-cta-row">
          <a href="#/3" class="btn-pill btn-primary-orange">Buka Katalog Produk</a>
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
      </section>

      <div class="feature-strip">
        <div class="feature-card">
          <h4>Proses 1–5 Menit</h4>
          <p>Order masuk langsung diproses admin aktif setiap hari.</p>
        </div>
        <div class="feature-card">
          <h4>Harga Transparan</h4>
          <p>Pilih paket sharing, invite email, atau private tanpa biaya tersembunyi.</p>
        </div>
        <div class="feature-card">
          <h4>Garansi Penuh</h4>
          <p>Kendala akun langsung dibantu ganti sesuai masa aktif paket.</p>
        </div>
        <div class="feature-card">
          <h4>QRIS Semua Bank</h4>
          <p>Bayar praktis via GoPay, OVO, DANA, ShopeePay, dan m-Banking.</p>
        </div>
      </div>

      <section class="sub-section">
        <div class="sub-section-head">
          <h3>Paling Laris Minggu Ini</h3>
          <a href="#/3" class="link-accent">Lihat semua →</a>
        </div>
        <div class="product-grid">
          ${bestSellers.map(renderProductCard).join("")}
        </div>
      </section>

      <section class="sub-section">
        <div class="sub-section-head">
          <h3>Testimoni Pembeli (${window.STORE_REVIEWS.length})</h3>
          <span style="font-size:0.8rem;color:var(--text-muted)">Terverifikasi</span>
        </div>
        <div class="reviews-grid">
          ${pageReviews
            .map(
              (r) => `
              <article class="review-card">
                <div class="review-top">
                  <div>
                    <div class="review-name">${escapeHtml(r.name)}</div>
                    <div class="review-product">${escapeHtml(r.product)}</div>
                  </div>
                  <div style="text-align:right">
                    <div class="review-stars">${"★".repeat(r.rating)}</div>
                    <div style="font-size:0.72rem;color:var(--text-soft)">${escapeHtml(r.date)}</div>
                  </div>
                </div>
                <p class="review-text">${escapeHtml(r.comment)}</p>
                <div class="review-reply"><strong>Balasan ${escapeHtml(CFG.storeName)}:</strong> ${escapeHtml(r.reply)}</div>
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

  function getAppLogoPath(productId) {
    return `assets/logos/${productId}.png`;
  }

  function renderProductCard(product) {
    const totalStock = getProductTotalStock(product);
    const isReady = totalStock > 0;
    const minPrice = getProductMinPrice(product);
    const groups = getProductGroups(product);
    const visibleGroups = groups.slice(0, 2);
    const extraCount = groups.length - visibleGroups.length;
    const logoSrc = getAppLogoPath(product.id);

    return `
      <button type="button" class="product-card ${isReady ? "" : "is-out"}" data-product-id="${escapeHtml(product.id)}">
        <div class="product-thumb" style="background:${product.gradient}">
          <span class="status-badge ${isReady ? "status-ready" : "status-habis"}">${isReady ? "Ready" : "Habis"}</span>
          ${product.bestSeller ? `<span class="bestseller-badge">🔥 Best Seller</span>` : ""}
          <div class="brand-icon-tile has-logo">
            <img src="${escapeHtml(logoSrc)}" alt="Logo ${escapeHtml(product.name)}" class="app-logo-img" loading="lazy" />
          </div>
        </div>
        <div class="product-body">
          <h3 class="product-name">${escapeHtml(product.name)}</h3>
          <div class="product-meta-row">
            <span>${escapeHtml(product.category)}</span>
            <span>Terjual ${product.sold}</span>
          </div>
          <div class="product-variants">
            ${visibleGroups.map((g) => `<span class="variant-chip">${escapeHtml(g)}</span>`).join("")}
            ${extraCount > 0 ? `<span class="variant-chip">+${extraCount}</span>` : ""}
          </div>
          <div class="product-price-row">
            <span class="price-label">Mulai</span>
            <span class="price-value">${formatIDR(minPrice)}</span>
          </div>
        </div>
      </button>
    `;
  }

  function renderCatalogView() {
    const filtered = getFilteredProducts();
    const readyCount = filtered.filter((p) => getProductTotalStock(p) > 0).length;

    return `
      <div class="section-header">
        <div>
          <h1 class="section-title">katalog produk</h1>
          <p class="section-subtitle">Klik produk untuk memilih paket, durasi, dan pembayaran via QRIS / WhatsApp.</p>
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
          <select class="sort-select" id="catalogSortSelect" aria-label="Urutkan produk">
            <option value="popular" ${state.sort === "popular" ? "selected" : ""}>Terlaris</option>
            <option value="ready" ${state.sort === "ready" ? "selected" : ""}>Ready Dulu</option>
            <option value="cheapest" ${state.sort === "cheapest" ? "selected" : ""}>Termurah</option>
          </select>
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
            >${escapeHtml(cat)}</button>`
          ).join("")}
        </div>
      </div>

      <div class="catalog-meta">
        <span>Menampilkan <strong>${filtered.length}</strong> produk (${readyCount} ready)</span>
        <span>Pembayaran: QRIS · WhatsApp</span>
      </div>

      <div id="catalogGridWrap">
        ${
          filtered.length
            ? `<div class="product-grid">${filtered.map(renderProductCard).join("")}</div>`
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
      meta.innerHTML = `<span>Menampilkan <strong>${filtered.length}</strong> produk (${readyCount} ready)</span><span>Pembayaran: QRIS · WhatsApp</span>`;
    }
    const wrap = document.getElementById("catalogGridWrap");
    if (!wrap) return;
    wrap.innerHTML = filtered.length
      ? `<div class="product-grid">${filtered.map(renderProductCard).join("")}</div>`
      : `<div class="empty-state">
          <h3>Produk tidak ditemukan</h3>
          <p>Coba kata kunci lain atau pilih kategori "Semua".</p>
          <button class="btn-pill btn-outline" id="resetFilterBtn" style="margin-top:10px">Reset Filter</button>
        </div>`;
    bindProductCardClicks();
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

    const sortSelect = document.getElementById("catalogSortSelect");
    if (sortSelect) {
      sortSelect.addEventListener("change", (e) => {
        state.sort = e.target.value;
        updateCatalogGridOnly();
      });
    }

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
  // View 5: Leaderboard (#/5)
  // =========================================================
  function renderLeaderboardView() {
    const tabs = Object.keys(window.STORE_LEADERBOARD);
    const rows = window.STORE_LEADERBOARD[state.leaderboardTab] || [];
    const top3 = rows.slice(0, 3);
    const rest = rows.slice(3);

    return `
      <div class="section-header">
        <div>
          <h1 class="section-title">leaderboard pembeli</h1>
          <p class="section-subtitle">Apresiasi pelanggan & reseller teraktif di ${escapeHtml(CFG.storeName)}.</p>
        </div>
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
    const total = items.reduce((s, i) => s + i.price * i.qty, 0);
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
              <p style="margin:10px 0 0;font-size:0.76rem;color:var(--text-muted)">
                Scan QRIS di atas dengan e-wallet / m-Banking, lalu klik tombol di bawah untuk kirim bukti bayar ke WhatsApp admin.
              </p>
            </div>
            <button type="button" class="btn-pill btn-whatsapp" id="confirmOrderBtn" style="width:100%">
              Konfirmasi Bayar QRIS via WhatsApp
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

    document.getElementById("coBuyerName").addEventListener("input", (e) => {
      state.buyerName = e.target.value;
      saveStorage("nova_store_buyer_name", state.buyerName);
    });
    document.getElementById("coBuyerContact").addEventListener("input", (e) => {
      state.buyerContact = e.target.value;
      saveStorage("nova_store_buyer_contact", state.buyerContact);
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

    document.getElementById("confirmOrderBtn").addEventListener("click", () => {
      const name = state.buyerName.trim() || "Pelanggan";
      const contact = state.buyerContact.trim();
      const methodLabel = isQris ? "QRIS Statis (Sudah / Siap Transfer)" : "WhatsApp Direct";

      const lines = [
        `Halo Admin *${CFG.storeName}*, saya mau order:`,
        ``,
        `🆔 *Order ID*: ${activeOrderId}`,
        `👤 *Nama*: ${name}`,
        contact ? `📧 *Email / Catatan*: ${contact}` : null,
        `💳 *Metode*: ${methodLabel}`,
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

      // Save to local orders history
      const orderRecord = {
        id: activeOrderId,
        createdAt: new Date().toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" }),
        buyerName: name,
        method: isQris ? "QRIS Statis" : "WhatsApp",
        items,
        total,
        waUrl
      };
      state.orders.unshift(orderRecord);
      saveStorage("nova_store_orders", state.orders.slice(0, 30));

      if (checkoutFromCart) {
        state.cart = [];
        saveStorage("nova_store_cart", state.cart);
        updateCartBadge();
      }

      closeAllModals();
      window.open(waUrl, "_blank", "noopener");
      showToast(`Order ${activeOrderId} tersimpan & membuka WhatsApp!`);
    });
  }

  // =========================================================
  // Orders History Modal
  // =========================================================
  function openOrdersModal() {
    renderOrdersModal();
    showModal("ordersModal");
  }

  function renderOrdersModal() {
    const container = document.getElementById("ordersModalContent");
    container.innerHTML = `
      <div class="modal-head">
        <div>
          <h2 class="modal-title">Riwayat Pesanan</h2>
          <p class="modal-sub">Tersimpan otomatis di perangkat ini</p>
        </div>
        <button class="close-btn" data-close-modal aria-label="Tutup">&times;</button>
      </div>

      ${
        state.orders.length
          ? `<div class="cart-list">
              ${state.orders
                .map(
                  (ord) => `
                  <div class="review-card" style="padding:12px">
                    <div class="review-top" style="margin-bottom:6px">
                      <div>
                        <strong style="font-size:0.88rem">${escapeHtml(ord.id)}</strong>
                        <div style="font-size:0.74rem;color:var(--text-muted)">${escapeHtml(ord.createdAt)} · ${escapeHtml(ord.method)}</div>
                      </div>
                      <strong style="color:var(--sky);font-family:var(--font-display)">${formatIDR(ord.total)}</strong>
                    </div>
                    <div style="font-size:0.79rem;color:var(--text-muted);margin-bottom:8px">
                      ${ord.items.map((i) => `${escapeHtml(i.productName)} (${escapeHtml(i.pkgLabel)}) ×${i.qty}`).join(", ")}
                    </div>
                    <a href="${escapeHtml(ord.waUrl)}" target="_blank" rel="noopener" class="text-btn">Buka ulang chat WhatsApp →</a>
                  </div>`
                )
                .join("")}
            </div>`
          : `<div class="empty-state" style="padding:26px 10px">
              <h3>Belum ada riwayat pesanan</h3>
              <p>Pesanan yang kamu checkout lewat web akan muncul otomatis di sini.</p>
            </div>`
      }
    `;
    container.querySelector("[data-close-modal]").addEventListener("click", closeAllModals);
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
    ["productModal", "cartModal", "checkoutModal", "ordersModal", "menuDrawer"].forEach((id) => {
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
  syncRoute(false);
})();
