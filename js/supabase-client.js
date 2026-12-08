/**
 * STASY STORE — Supabase Backend Adapter (Auth, Cloud Orders, Admin Vault & Live Catalog)
 * Aman dipakai di frontend static (GitHub Pages) karena semua akses dijaga Row Level Security (RLS).
 */

window.StasyBackend = (() => {
  let client = null;

  function isConfigured() {
    const cfg = window.STORE_CONFIG || {};
    return Boolean(
      cfg.supabaseUrl &&
        cfg.supabaseAnonKey &&
        cfg.supabaseUrl.startsWith("https://") &&
        window.supabase &&
        typeof window.supabase.createClient === "function"
    );
  }

  function getClient() {
    if (!isConfigured()) return null;
    if (!client) {
      const cfg = window.STORE_CONFIG;
      client = window.supabase.createClient(cfg.supabaseUrl.trim(), cfg.supabaseAnonKey.trim());
    }
    return client;
  }

  function isAdminEmail(email) {
    const admin = (window.STORE_CONFIG?.adminEmail || "nvtzaaa05435@gmail.com").toLowerCase();
    return String(email || "").toLowerCase() === admin;
  }

  // ---------------- AUTH ----------------
  async function getSessionProfile() {
    const sb = getClient();
    if (!sb) return { user: null, profile: null, isAdmin: false };

    const { data: sessData } = await sb.auth.getSession();
    const user = sessData?.session?.user || null;
    if (!user) return { user: null, profile: null, isAdmin: false };

    const { data: profile } = await sb
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .maybeSingle();

    const admin = Boolean(profile?.role === "admin" || isAdminEmail(user.email));
    return {
      user,
      profile: profile || {
        id: user.id,
        email: user.email,
        full_name: user.user_metadata?.full_name || user.email?.split("@")[0] || "Pengguna",
        whatsapp: user.user_metadata?.whatsapp || "",
        role: admin ? "admin" : "customer"
      },
      isAdmin: admin
    };
  }

  async function signUp({ email, password, fullName, whatsapp }) {
    const sb = getClient();
    if (!sb) throw new Error("Supabase belum terhubung. Isi supabaseUrl & supabaseAnonKey di config-data.js.");

    const { data, error } = await sb.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: {
          full_name: fullName.trim(),
          whatsapp: whatsapp.trim()
        }
      }
    });
    if (error) throw error;
    return data;
  }

  async function signIn({ email, password }) {
    const sb = getClient();
    if (!sb) throw new Error("Supabase belum terhubung. Isi supabaseUrl & supabaseAnonKey di config-data.js.");

    const { data, error } = await sb.auth.signInWithPassword({
      email: email.trim(),
      password
    });
    if (error) throw error;
    return data;
  }

  async function signOut() {
    const sb = getClient();
    if (!sb) return;
    await sb.auth.signOut();
  }

  // ---------------- CATALOG OVERRIDES ----------------
  async function fetchCatalogOverrides() {
    const sb = getClient();
    if (!sb) return [];
    const { data, error } = await sb.from("catalog_overrides").select("*");
    if (error) {
      console.warn("fetchCatalogOverrides:", error.message);
      return [];
    }
    return data || [];
  }

  async function upsertCatalogOverride({ pkgId, productId, price, stock, isActive = true }) {
    const sb = getClient();
    if (!sb) throw new Error("Supabase belum terhubung.");
    const { data, error } = await sb
      .from("catalog_overrides")
      .upsert(
        {
          pkg_id: pkgId,
          product_id: productId,
          price: Number(price),
          stock: Number(stock),
          is_active: Boolean(isActive),
          updated_at: new Date().toISOString()
        },
        { onConflict: "pkg_id" }
      )
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  // ---------------- ORDERS ----------------
  async function createOrder(orderPayload) {
    const sb = getClient();
    if (!sb) return null;
    const { data, error } = await sb.from("orders").insert(orderPayload).select().single();
    if (error) throw error;
    return data;
  }

  async function fetchMyOrders(userId) {
    const sb = getClient();
    if (!sb || !userId) return [];
    const { data, error } = await sb
      .from("orders")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(50);
    if (error) throw error;
    return data || [];
  }

  async function fetchAllOrders() {
    const sb = getClient();
    if (!sb) return [];
    const { data, error } = await sb
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(100);
    if (error) throw error;
    return data || [];
  }

  async function updateOrder(orderId, fields) {
    const sb = getClient();
    if (!sb) throw new Error("Supabase belum terhubung.");
    const { data, error } = await sb
      .from("orders")
      .update({ ...fields, updated_at: new Date().toISOString() })
      .eq("id", orderId)
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  async function submitOrderLoginProof(orderId, proofDataUrl) {
    const sb = getClient();
    if (!sb) throw new Error("Supabase belum terhubung.");
    const { error } = await sb.rpc("submit_order_login_proof", {
      p_order_id: orderId,
      p_proof: proofDataUrl
    });
    if (error) throw error;
  }

  // ---------------- ACCOUNT INVENTORY VAULT (ADMIN ONLY) ----------------
  async function fetchInventory() {
    const sb = getClient();
    if (!sb) return [];
    const { data, error } = await sb
      .from("account_inventory")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(300);
    if (error) throw error;
    return data || [];
  }

  async function addInventoryItems(rows) {
    const sb = getClient();
    if (!sb) throw new Error("Supabase belum terhubung.");
    const { data, error } = await sb.from("account_inventory").insert(rows).select();
    if (error) throw error;
    return data || [];
  }

  async function markInventoryDelivered(inventoryId, orderId) {
    const sb = getClient();
    if (!sb) throw new Error("Supabase belum terhubung.");
    const { data, error } = await sb
      .from("account_inventory")
      .update({
        status: "delivered",
        assigned_order_id: orderId,
        delivered_at: new Date().toISOString()
      })
      .eq("id", inventoryId)
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  async function deleteInventoryItem(inventoryId) {
    const sb = getClient();
    if (!sb) throw new Error("Supabase belum terhubung.");
    const { error } = await sb.from("account_inventory").delete().eq("id", inventoryId);
    if (error) throw error;
  }

  // ---------------- VOUCHERS ----------------
  async function validateVoucher(code) {
    const sb = getClient();
    if (!sb) throw new Error("Supabase belum terhubung.");
    const clean = String(code || "").trim().toUpperCase();
    if (!clean) return null;
    const { data, error } = await sb
      .from("vouchers")
      .select("*")
      .eq("code", clean)
      .eq("is_active", true)
      .maybeSingle();
    if (error) throw error;
    return data;
  }

  async function incrementVoucherUsage(code) {
    const sb = getClient();
    if (!sb || !code) return;
    await sb.rpc("increment_voucher_usage", { v_code: code });
  }

  async function fetchAllVouchers() {
    const sb = getClient();
    if (!sb) return [];
    const { data, error } = await sb.from("vouchers").select("*").order("created_at", { ascending: false });
    if (error) throw error;
    return data || [];
  }

  async function upsertVoucher(voucher) {
    const sb = getClient();
    if (!sb) throw new Error("Supabase belum terhubung.");
    const { data, error } = await sb
      .from("vouchers")
      .upsert(
        {
          code: String(voucher.code).trim().toUpperCase(),
          discount_type: voucher.discount_type,
          discount_value: Number(voucher.discount_value),
          min_order: Number(voucher.min_order || 0),
          max_uses: Number(voucher.max_uses || 100),
          is_active: voucher.is_active !== false
        },
        { onConflict: "code" }
      )
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  async function toggleVoucher(code, isActive) {
    const sb = getClient();
    if (!sb) throw new Error("Supabase belum terhubung.");
    const { error } = await sb.from("vouchers").update({ is_active: Boolean(isActive) }).eq("code", code);
    if (error) throw error;
  }

  async function deleteVoucher(code) {
    const sb = getClient();
    if (!sb) throw new Error("Supabase belum terhubung.");
    const { error } = await sb.from("vouchers").delete().eq("code", code);
    if (error) throw error;
  }

  // ---------------- REVIEWS (REAL CUSTOMER TESTIMONIALS) ----------------
  async function fetchPublicReviews() {
    const sb = getClient();
    if (!sb) return [];
    const { data, error } = await sb
      .from("reviews")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(40);
    if (error) {
      console.warn("fetchPublicReviews:", error.message);
      return [];
    }
    return data || [];
  }

  async function submitReview(payload) {
    const sb = getClient();
    if (!sb) throw new Error("Supabase belum terhubung.");
    const { data, error } = await sb.from("reviews").insert(payload).select().single();
    if (error) throw error;
    return data;
  }

  async function replyReview(reviewId, replyText) {
    const sb = getClient();
    if (!sb) throw new Error("Supabase belum terhubung.");
    const { error } = await sb.from("reviews").update({ admin_reply: replyText }).eq("id", reviewId);
    if (error) throw error;
  }

  // ---------------- LIVE PUBLIC LEADERBOARD RPC ----------------
  async function fetchLiveLeaderboard(periodDays = 30) {
    const sb = getClient();
    if (!sb) return [];
    const { data, error } = await sb.rpc("get_public_leaderboard", { period_days: periodDays });
    if (error) {
      console.warn("fetchLiveLeaderboard:", error.message);
      return [];
    }
    return data || [];
  }

  // ---------------- FLASH SALE BUNDLES ----------------
  async function fetchFlashBundles() {
    const sb = getClient();
    if (!sb) return null;
    const { data, error } = await sb
      .from("flash_bundles")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("updated_at", { ascending: false });
    if (error) {
      console.warn("fetchFlashBundles:", error.message);
      return null;
    }
    return data || [];
  }

  async function upsertFlashBundle(bundle) {
    const sb = getClient();
    if (!sb) throw new Error("Supabase belum terhubung.");
    const id =
      bundle.id ||
      "bundle-" +
        String(bundle.title || "promo")
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "") +
        "-" +
        Math.floor(100 + Math.random() * 900);
    const { data, error } = await sb
      .from("flash_bundles")
      .upsert(
        {
          id,
          badge: String(bundle.badge || "Promo").trim(),
          title: String(bundle.title || "").trim(),
          subtitle: String(bundle.subtitle || "").trim(),
          app_1: bundle.app_1 || "netflix",
          app_2: bundle.app_2 || "viu",
          original_price: Number(bundle.original_price || 0),
          price: Number(bundle.price || 0),
          is_active: bundle.is_active !== false,
          sort_order: Number(bundle.sort_order || 0),
          updated_at: new Date().toISOString()
        },
        { onConflict: "id" }
      )
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  async function toggleFlashBundle(id, isActive) {
    const sb = getClient();
    if (!sb) throw new Error("Supabase belum terhubung.");
    const { error } = await sb
      .from("flash_bundles")
      .update({ is_active: Boolean(isActive), updated_at: new Date().toISOString() })
      .eq("id", id);
    if (error) throw error;
  }

  async function deleteFlashBundle(id) {
    const sb = getClient();
    if (!sb) throw new Error("Supabase belum terhubung.");
    const { error } = await sb.from("flash_bundles").delete().eq("id", id);
    if (error) throw error;
  }

  // ---------------- SITE SETTINGS (MARQUEE & NOTIFICATIONS) ----------------
  async function fetchSiteSettings() {
    const sb = getClient();
    if (!sb) return {};
    const { data, error } = await sb.from("site_settings").select("*");
    if (error) {
      console.warn("fetchSiteSettings:", error.message);
      return {};
    }
    const map = {};
    (data || []).forEach((row) => {
      map[row.key] = row.value;
    });
    return map;
  }

  async function saveSiteSetting(key, value) {
    const sb = getClient();
    if (!sb) throw new Error("Supabase belum terhubung.");
    const { error } = await sb
      .from("site_settings")
      .upsert({ key, value, updated_at: new Date().toISOString() }, { onConflict: "key" });
    if (error) throw error;
  }

  return {
    isConfigured,
    getClient,
    isAdminEmail,
    getSessionProfile,
    signUp,
    signIn,
    signOut,
    fetchCatalogOverrides,
    upsertCatalogOverride,
    createOrder,
    fetchMyOrders,
    fetchAllOrders,
    updateOrder,
    submitOrderLoginProof,
    fetchInventory,
    addInventoryItems,
    markInventoryDelivered,
    deleteInventoryItem,
    validateVoucher,
    incrementVoucherUsage,
    fetchAllVouchers,
    upsertVoucher,
    toggleVoucher,
    deleteVoucher,
    fetchPublicReviews,
    submitReview,
    replyReview,
    fetchLiveLeaderboard,
    fetchFlashBundles,
    upsertFlashBundle,
    toggleFlashBundle,
    deleteFlashBundle,
    fetchSiteSettings,
    saveSiteSetting
  };
})();
