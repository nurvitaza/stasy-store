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
    fetchInventory,
    addInventoryItems,
    markInventoryDelivered,
    deleteInventoryItem
  };
})();
