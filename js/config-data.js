/**
 * KONFIGURASI TOKO & DATA KATALOG RESMI STASY STORE
 * Harga menggunakan Harga Jual resmi + Stok & Syarat Ketentuan (S&K) lengkap 37 Aplikasi.
 */

window.STORE_CONFIG = {
  storeName: "STASY STORE",
  storeTagline: "Akun Premium & Produk Digital Bergaransi",
  storeSubtitle: "Proses cepat, harga transparan, garansi jelas sesuai S&K, pembayaran via QRIS & e-wallet.",
  copyrightYear: "2026",
  whatsappNumber: "6285155013099", // WA Bisnis STASY STORE (085155013099)
  qrisImageUrl: "assets/qris.jpg", // Gambar QRIS asli GoPay Merchant
  qrisMerchantName: "QR STASY STORE",
  qrisNmid: "ID1024310559504",
  // Konfigurasi Supabase (Gratis Rp0)
  supabaseUrl: "https://ljkhhfzpezkcijihznmy.supabase.co",
  supabaseAnonKey: "sb_publishable_29vq-WBlyJ0hhHOYHInGrw_fyNnIHgL",
  adminEmail: "nvtzaaa05435@gmail.com",
  defaultMusicEmbed: "https://open.spotify.com/embed/playlist/37i9dQZF1DX4WYpdgoIcn6?utm_source=generator&theme=0",
  marqueeItems: [
    "Best seller: Netflix Plan Premium, CapCut Pro, Claude AI, ChatGPT Plus & Disney+ Hotstar",
    "Proses cepat 1–5 menit · Detail akun langsung masuk ke Pesanan Saya & WhatsApp",
    "Pembayaran mudah via QRIS STASY STORE (GoPay, OVO, DANA, ShopeePay, m-Banking)",
    "Admin aktif setiap hari 08.00 – 23.00 WIB · Tersedia 37+ Aplikasi Digital"
  ],
  stats: [
    { value: "37+", label: "Produk Digital" },
    { value: "3.400+", label: "Order Sukses" },
    { value: "4.9/5", label: "Rating Pembeli" },
    { value: "100%", label: "Garansi S&K" }
  ],
  admins: [
    {
      name: "Admin Order",
      role: "Order & Info Stok",
      hours: "08.00 – 23.00 WIB",
      wa: "6285155013099",
      badge: "Fast Response",
      accent: "#2563EB"
    },
    {
      name: "Admin Garansi",
      role: "Kendala & Klaim Garansi",
      hours: "09.00 – 22.00 WIB",
      wa: "6285155013099",
      badge: "Claim Support",
      accent: "#10B981"
    },
    {
      name: "Partner & Reseller",
      role: "Harga Grosir & Kerja Sama",
      hours: "10.00 – 21.00 WIB",
      wa: "6285155013099",
      badge: "Reseller Open",
      accent: "#F97316"
    }
  ],
  notifications: [
    {
      id: "n1",
      title: "Katalog 37 Aplikasi Terbaru Sudah Update!",
      desc: "Harga & stok terbaru Netflix, CapCut, Disney+, Viu, DramaBox, Meitu, hingga Coursera sudah aktif.",
      time: "Baru saja",
      unread: true
    },
    {
      id: "n2",
      title: "Kode Voucher Promo: STASY10",
      desc: "Gunakan kode STASY10 saat checkout untuk diskon spesial 10% (min. belanja Rp15.000).",
      time: "Hari ini",
      unread: true
    },
    {
      id: "n3",
      title: "Upload Bukti QRIS Langsung di Web",
      desc: "Sekarang kamu bisa lampirkan screenshot bukti bayar QRIS langsung di halaman Checkout!",
      time: "Hari ini",
      unread: true
    }
  ]
};

window.STORE_CATEGORIES = [
  "Semua",
  "Streaming",
  "AI & Kerja",
  "Editing",
  "Musik",
  "Belajar"
];

window.STORE_PRODUCTS = [
  {
    "id": "netflix",
    "name": "Netflix Plan Premium",
    "category": "Streaming",
    "sold": 412,
    "bestSeller": true,
    "iconText": "N",
    "gradient": "linear-gradient(135deg, #18181B 0%, #3F0A0D 100%)",
    "description": "Streaming film & serial kualitas Ultra HD 4K HDR tanpa iklan. Support all device sesuai ketentuan paket.",
    "noteHint": "Tulis tipe perangkat (HP / TV / Laptop)",
    "terms": [
      "All device 4K UHD & limit screen 4.",
      "Semi Private: bisa login max 2 device, tidak bisa nonton bersamaan.",
      "Sharing 2U: sharing maksimal 10 device.",
      "Private: wajib jaga keamanan akun sendiri.",
      "Garansi berlaku untuk kendala wiped/backfree (BF) dan hold payment."
    ],
    "packages": [
      {
        "id": "netflix-1",
        "group": "1P1U",
        "label": "1P1U · 1 hari",
        "price": 8000,
        "stock": 7
      },
      {
        "id": "netflix-2",
        "group": "1P1U",
        "label": "1P1U · 2 hari",
        "price": 10000,
        "stock": 7
      },
      {
        "id": "netflix-3",
        "group": "1P1U",
        "label": "1P1U · 3 hari",
        "price": 11000,
        "stock": 7
      },
      {
        "id": "netflix-4",
        "group": "1P1U",
        "label": "1P1U · 4 hari",
        "price": 15000,
        "stock": 7
      },
      {
        "id": "netflix-5",
        "group": "1P1U",
        "label": "1P1U · 5 hari",
        "price": 16000,
        "stock": 7
      },
      {
        "id": "netflix-6",
        "group": "1P1U",
        "label": "1P1U · 6 hari",
        "price": 17000,
        "stock": 7
      },
      {
        "id": "netflix-7",
        "group": "1P1U",
        "label": "1P1U · 7 hari",
        "price": 25000,
        "stock": 7
      },
      {
        "id": "netflix-8",
        "group": "1P1U",
        "label": "1P1U · 14 hari",
        "price": 31500,
        "stock": 7
      },
      {
        "id": "netflix-9",
        "group": "1P1U",
        "label": "1P1U · 30 hari",
        "price": 53000,
        "stock": 7
      },
      {
        "id": "netflix-10",
        "group": "1P1U",
        "label": "1P1U · 60 hari",
        "price": 86000,
        "stock": 7
      },
      {
        "id": "netflix-11",
        "group": "Semi Private 2u",
        "label": "Semi Private 2u · 30 hari",
        "price": 55000,
        "stock": 2
      },
      {
        "id": "netflix-12",
        "group": "Semi Private 2u",
        "label": "Semi Private 2u · 60 hari",
        "price": 90000,
        "stock": 2
      },
      {
        "id": "netflix-13",
        "group": "Semi Private 2u",
        "label": "Semi Private 2u · 90 hari",
        "price": 125000,
        "stock": 2
      },
      {
        "id": "netflix-14",
        "group": "1P2U",
        "label": "1P2U · 1 hari",
        "price": 7000,
        "stock": 3
      },
      {
        "id": "netflix-15",
        "group": "1P2U",
        "label": "1P2U · 2 hari",
        "price": 8000,
        "stock": 3
      },
      {
        "id": "netflix-16",
        "group": "1P2U",
        "label": "1P2U · 3 hari",
        "price": 9000,
        "stock": 3
      },
      {
        "id": "netflix-17",
        "group": "1P2U",
        "label": "1P2U · 4 hari",
        "price": 13000,
        "stock": 3
      },
      {
        "id": "netflix-18",
        "group": "1P2U",
        "label": "1P2U · 5 hari",
        "price": 14000,
        "stock": 3
      },
      {
        "id": "netflix-19",
        "group": "1P2U",
        "label": "1P2U · 6 hari",
        "price": 15000,
        "stock": 3
      },
      {
        "id": "netflix-20",
        "group": "1P2U",
        "label": "1P2U · 7 hari",
        "price": 23000,
        "stock": 3
      },
      {
        "id": "netflix-21",
        "group": "1P2U",
        "label": "1P2U · 14 hari",
        "price": 26000,
        "stock": 3
      },
      {
        "id": "netflix-22",
        "group": "1P2U",
        "label": "1P2U · 30 hari",
        "price": 38000,
        "stock": 3
      },
      {
        "id": "netflix-23",
        "group": "1P2U",
        "label": "1P2U · 60 hari",
        "price": 56000,
        "stock": 3
      },
      {
        "id": "netflix-24",
        "group": "1P2U",
        "label": "1P2U · 90 hari",
        "price": 74000,
        "stock": 3
      },
      {
        "id": "netflix-25",
        "group": "Private",
        "label": "Private · 30 hari",
        "price": 176000,
        "stock": 2
      }
    ]
  },
  {
    "id": "capcut",
    "name": "CapCut Pro",
    "category": "Editing",
    "sold": 328,
    "bestSeller": true,
    "iconText": "CC",
    "gradient": "linear-gradient(135deg, #0F172A 0%, #334155 100%)",
    "description": "Buka semua efek Pro, auto-caption, transisi eksklusif, dan export 4K tanpa watermark.",
    "noteHint": "Opsional: perangkat yang digunakan (Android/iOS/PC)",
    "terms": [
      "Akun disediakan oleh store sesuai tipe paket (Sharing 2U / 3U / Private).",
      "Dilarang mengubah email atau password pada akun Sharing.",
      "Garansi sesuai keterangan paket yang dipilih."
    ],
    "packages": [
      {
        "id": "capcut-1",
        "group": "Sharing 3 User",
        "label": "Sharing 3 User · 1 hari",
        "price": 7000,
        "stock": 2
      },
      {
        "id": "capcut-2",
        "group": "Sharing 3 User",
        "label": "Sharing 3 User · 2 hari",
        "price": 7500,
        "stock": 2
      },
      {
        "id": "capcut-3",
        "group": "Sharing 3 User",
        "label": "Sharing 3 User · 3 hari",
        "price": 8000,
        "stock": 2
      },
      {
        "id": "capcut-4",
        "group": "Sharing 3 User",
        "label": "Sharing 3 User · 7 hari",
        "price": 18500,
        "stock": 2
      },
      {
        "id": "capcut-5",
        "group": "Sharing 3 User",
        "label": "Sharing 3 User · 14 hari",
        "price": 20000,
        "stock": 2
      },
      {
        "id": "capcut-6",
        "group": "Sharing 3 User",
        "label": "Sharing 3 User · 30 hari",
        "price": 29500,
        "stock": 2
      },
      {
        "id": "capcut-7",
        "group": "Sharing 2 User",
        "label": "Sharing 2 User · 1 hari",
        "price": 7000,
        "stock": 10
      },
      {
        "id": "capcut-8",
        "group": "Sharing 2 User",
        "label": "Sharing 2 User · 2 hari",
        "price": 8000,
        "stock": 10
      },
      {
        "id": "capcut-9",
        "group": "Sharing 2 User",
        "label": "Sharing 2 User · 3 hari",
        "price": 9000,
        "stock": 10
      },
      {
        "id": "capcut-10",
        "group": "Sharing 2 User",
        "label": "Sharing 2 User · 7 hari",
        "price": 20000,
        "stock": 10
      },
      {
        "id": "capcut-11",
        "group": "Sharing 2 User",
        "label": "Sharing 2 User · 14 hari",
        "price": 22000,
        "stock": 10
      },
      {
        "id": "capcut-12",
        "group": "Sharing 2 User",
        "label": "Sharing 2 User · 30 hari",
        "price": 31000,
        "stock": 10
      },
      {
        "id": "capcut-13",
        "group": "Private full garansi",
        "label": "Private full garansi · 7 hari",
        "price": 21000,
        "stock": 3
      },
      {
        "id": "capcut-14",
        "group": "Private full garansi",
        "label": "Private full garansi · 14 hari",
        "price": 30000,
        "stock": 3
      },
      {
        "id": "capcut-15",
        "group": "Private garansi 7d",
        "label": "Private garansi 7d · 30 hari",
        "price": 134000,
        "stock": 2
      },
      {
        "id": "capcut-16",
        "group": "Private full garansi",
        "label": "Private full garansi · 30 hari",
        "price": 134000,
        "stock": 3
      }
    ]
  },
  {
    "id": "claude",
    "name": "Claude AI Pro",
    "category": "AI & Kerja",
    "sold": 245,
    "bestSeller": true,
    "iconText": "AI",
    "gradient": "linear-gradient(135deg, #432818 0%, #B85D3B 100%)",
    "description": "Akses model Claude Pro terbaru untuk coding, penulisan panjang, analisis PDF, dan riset mendalam.",
    "noteHint": "Opsional: email pribadi (khusus paket Private)",
    "terms": [
      "Paket Sharing menggunakan akun dari store (beri ruang pemakaian wajar bersama user lain).",
      "Paket Private bisa menggunakan akun customer (siap akses link OTP/login).",
      "Garansi backfree (BF) & disable 1x sesuai S&K."
    ],
    "packages": [
      {
        "id": "claude-1",
        "group": "Pro 5u",
        "label": "Pro 5u · 7 hari",
        "price": 65000,
        "stock": 2
      },
      {
        "id": "claude-2",
        "group": "Pro 3u",
        "label": "Pro 3u · 7 hari",
        "price": 80000,
        "stock": 2
      },
      {
        "id": "claude-3",
        "group": "Pro private",
        "label": "Pro private · 30 hari",
        "price": 400000,
        "stock": 2
      },
      {
        "id": "claude-4",
        "group": "Pro private",
        "label": "Pro private · 7 hari",
        "price": 180000,
        "stock": 5
      },
      {
        "id": "claude-5",
        "group": "Pro 5u",
        "label": "Pro 5u · 30 hari",
        "price": 105000,
        "stock": 2
      },
      {
        "id": "claude-6",
        "group": "Pro 3u",
        "label": "Pro 3u · 30 hari",
        "price": 150000,
        "stock": 2
      }
    ]
  },
  {
    "id": "chatgpt",
    "name": "ChatGPT Plus",
    "category": "AI & Kerja",
    "sold": 219,
    "bestSeller": false,
    "iconText": "GPT",
    "gradient": "linear-gradient(135deg, #064E3B 0%, #10A37F 100%)",
    "description": "Akses cepat model GPT Plus terbaru, upload & analisis dokumen, generate gambar, dan browsing real-time.",
    "noteHint": "Tulis email aktif untuk pengiriman detail akun",
    "terms": [
      "Hitungan durasi 1 bulan = 25 hari.",
      "Akun dari store (paket Private bisa request email customer).",
      "Garansi berlaku khusus kendala backfree (BF); tidak termasuk gangguan global dari sistem OpenAI."
    ],
    "packages": [
      {
        "id": "chatgpt-1",
        "group": "Sharing",
        "label": "Sharing · 1 hari",
        "price": 8000,
        "stock": 10
      },
      {
        "id": "chatgpt-2",
        "group": "Sharing",
        "label": "Sharing · 3 hari",
        "price": 12000,
        "stock": 10
      },
      {
        "id": "chatgpt-3",
        "group": "Sharing",
        "label": "Sharing · 7 hari",
        "price": 16000,
        "stock": 10
      },
      {
        "id": "chatgpt-4",
        "group": "Sharing",
        "label": "Sharing · 14 hari",
        "price": 23000,
        "stock": 8
      },
      {
        "id": "chatgpt-5",
        "group": "Sharing 1 Bulan",
        "label": "1 Bulan (8U)",
        "price": 37000,
        "stock": 8
      },
      {
        "id": "chatgpt-6",
        "group": "Sharing 1 Bulan",
        "label": "1 Bulan (6U)",
        "price": 57000,
        "stock": 6
      },
      {
        "id": "chatgpt-7",
        "group": "Sharing 1 Bulan",
        "label": "1 Bulan (3U)",
        "price": 85000,
        "stock": 4
      },
      {
        "id": "chatgpt-8",
        "group": "Sharing 3 Bulan",
        "label": "3 Bulan (8U)",
        "price": 95000,
        "stock": 5
      },
      {
        "id": "chatgpt-9",
        "group": "Sharing 3 Bulan",
        "label": "3 Bulan (6U)",
        "price": 145000,
        "stock": 4
      },
      {
        "id": "chatgpt-10",
        "group": "Sharing 3 Bulan",
        "label": "3 Bulan (3U)",
        "price": 215000,
        "stock": 3
      },
      {
        "id": "chatgpt-11",
        "group": "Private",
        "label": "1 Bulan (Full Garansi)",
        "price": 220000,
        "stock": 3
      }
    ]
  },
  {
    "id": "canva",
    "name": "Canva Pro",
    "category": "Editing",
    "sold": 194,
    "bestSeller": false,
    "iconText": "Cv",
    "gradient": "linear-gradient(135deg, #2563EB 0%, #06B6D4 100%)",
    "description": "Akses jutaan template premium, hapus background 1-klik, dan fitur Magic langsung via invite email pribadi.",
    "noteHint": "Wajib isi email akun Canva kamu",
    "terms": [
      "Aktivasi via invite email customer (khusus akses Member).",
      "Request role Designer +Rp500 (perpanjang tiap bulan).",
      "Paket 1 Tahun bergaransi 6 bulan; paket Lifetime Edu bergaransi 1 tahun."
    ],
    "packages": [
      {
        "id": "canva-1",
        "group": "Member Invite",
        "label": "Member Invite · 1 bulan",
        "price": 5000,
        "stock": 25
      },
      {
        "id": "canva-2",
        "group": "Member Invite",
        "label": "Member Invite · 2 bulan",
        "price": 7000,
        "stock": 20
      },
      {
        "id": "canva-3",
        "group": "Member Invite",
        "label": "Member Invite · 3 bulan",
        "price": 10000,
        "stock": 20
      },
      {
        "id": "canva-4",
        "group": "Member Invite",
        "label": "Member Invite · 4 bulan",
        "price": 15000,
        "stock": 15
      },
      {
        "id": "canva-5",
        "group": "Member Invite",
        "label": "Member Invite · 5 bulan",
        "price": 17000,
        "stock": 15
      },
      {
        "id": "canva-6",
        "group": "Member Invite",
        "label": "Member Invite · 6 bulan",
        "price": 20000,
        "stock": 15
      },
      {
        "id": "canva-7",
        "group": "Member Invite (Gar 6 Bln)",
        "label": "Member Invite (Gar 6 Bln) · 1 tahun",
        "price": 25000,
        "stock": 15
      },
      {
        "id": "canva-8",
        "group": "Member Edu (Gar 1 Thn)",
        "label": "Member Edu (Gar 1 Thn) · Lifetime",
        "price": 35000,
        "stock": 10
      }
    ]
  },
  {
    "id": "disney",
    "name": "Disney+ Hotstar",
    "category": "Streaming",
    "sold": 164,
    "bestSeller": false,
    "iconText": "D+",
    "gradient": "linear-gradient(135deg, #0F172A 0%, #1D4ED8 100%)",
    "description": "Tonton Marvel, Pixar, Star Wars, drama Korea eksklusif, dan film box office.",
    "noteHint": "Wajib kirim screenshot setelah berhasil login",
    "terms": [
      "Login email & password dari store (Private email store only).",
      "Limit layar: Basic 2 screen, Premium 4 screen. Bisa dipakai di luar negeri.",
      "Wajib kirim screenshot (SS) saat berhasil login agar garansi durasi aktif penuh."
    ],
    "packages": [
      {
        "id": "disney-1",
        "group": "Sharing (6u-8u)",
        "label": "Sharing (6u-8u) · 1 hari",
        "price": 6000,
        "stock": 9
      },
      {
        "id": "disney-2",
        "group": "Sharing (6u-8u)",
        "label": "Sharing (6u-8u) · 2 hari",
        "price": 7000,
        "stock": 9
      },
      {
        "id": "disney-3",
        "group": "Sharing (6u-8u)",
        "label": "Sharing (6u-8u) · 3 hari",
        "price": 8000,
        "stock": 9
      },
      {
        "id": "disney-4",
        "group": "Sharing (6u-8u)",
        "label": "Sharing (6u-8u) · 4 hari",
        "price": 12000,
        "stock": 9
      },
      {
        "id": "disney-5",
        "group": "Sharing (6u-8u)",
        "label": "Sharing (6u-8u) · 5 hari",
        "price": 13000,
        "stock": 9
      },
      {
        "id": "disney-6",
        "group": "Sharing (6u-8u)",
        "label": "Sharing (6u-8u) · 7 hari",
        "price": 21000,
        "stock": 9
      },
      {
        "id": "disney-7",
        "group": "Sharing (6u-8u)",
        "label": "Sharing (6u-8u) · 14 hari",
        "price": 22000,
        "stock": 9
      },
      {
        "id": "disney-8",
        "group": "Sharing (6u-8u)",
        "label": "Sharing (6u-8u) · 30 hari",
        "price": 35000,
        "stock": 9
      },
      {
        "id": "disney-9",
        "group": "Anlim",
        "label": "Anlim · 30 hari",
        "price": 50000,
        "stock": 2
      },
      {
        "id": "disney-10",
        "group": "Private premium",
        "label": "Private premium · 30 hari",
        "price": 109000,
        "stock": 2
      },
      {
        "id": "disney-11",
        "group": "Private basic",
        "label": "Private basic · 30 hari",
        "price": 55000,
        "stock": 2
      }
    ]
  },
  {
    "id": "viu",
    "name": "Viu Premium",
    "category": "Streaming",
    "sold": 152,
    "bestSeller": false,
    "iconText": "VIU",
    "gradient": "linear-gradient(135deg, #78350F 0%, #F59E0B 100%)",
    "description": "Koleksi drama Korea, variety show, dan drama Asia lengkap tanpa iklan + bebas download.",
    "noteHint": "Akun dari store siap pakai",
    "terms": [
      "Akun disediakan langsung oleh store.",
      "Full garansi apabila terjadi kendala backfire (BF) selama masa aktif."
    ],
    "packages": [
      {
        "id": "viu-1",
        "group": "Private Antilimit",
        "label": "Private Antilimit · Lifetime (Full Garansi)",
        "price": 40000,
        "stock": 50
      },
      {
        "id": "viu-2",
        "group": "Sharing",
        "label": "Sharing · 1 hari",
        "price": 4000,
        "stock": 95
      },
      {
        "id": "viu-3",
        "group": "Sharing",
        "label": "Sharing · 3 hari",
        "price": 4000,
        "stock": 95
      },
      {
        "id": "viu-4",
        "group": "Sharing",
        "label": "Sharing · 7 hari",
        "price": 11500,
        "stock": 95
      },
      {
        "id": "viu-5",
        "group": "Antilimit",
        "label": "Antilimit · 30 hari",
        "price": 18000,
        "stock": 95
      },
      {
        "id": "viu-6",
        "group": "Antilimit",
        "label": "Antilimit · 90 hari",
        "price": 20000,
        "stock": 95
      },
      {
        "id": "viu-7",
        "group": "Antilimit",
        "label": "Antilimit · 180 hari",
        "price": 22000,
        "stock": 95
      },
      {
        "id": "viu-8",
        "group": "Antilimit",
        "label": "Antilimit · 360 hari",
        "price": 29000,
        "stock": 95
      }
    ]
  },
  {
    "id": "dramabox",
    "name": "DramaBox VIP",
    "category": "Streaming",
    "sold": 143,
    "bestSeller": false,
    "iconText": "DB",
    "gradient": "linear-gradient(135deg, #7F1D1D 0%, #E11D48 100%)",
    "description": "Tonton ratusan short drama viral & episode eksklusif tanpa iklan dan tanpa kunci koin.",
    "noteHint": "Akun sharing siap login",
    "terms": [
      "Akun sharing dari store, dilarang mengubah profil atau pengaturan akun.",
      "Garansi penuh sesuai durasi paket yang dibeli."
    ],
    "packages": [
      {
        "id": "dramabox-1",
        "group": "Sharing",
        "label": "Sharing · 1 hari",
        "price": 4000,
        "stock": 154
      },
      {
        "id": "dramabox-2",
        "group": "Sharing",
        "label": "Sharing · 3 hari",
        "price": 5000,
        "stock": 154
      },
      {
        "id": "dramabox-3",
        "group": "Sharing",
        "label": "Sharing · 5 hari",
        "price": 8000,
        "stock": 154
      },
      {
        "id": "dramabox-4",
        "group": "Sharing",
        "label": "Sharing · 7 hari",
        "price": 14000,
        "stock": 154
      },
      {
        "id": "dramabox-5",
        "group": "Sharing",
        "label": "Sharing · 30 hari",
        "price": 24000,
        "stock": 154
      },
      {
        "id": "dramabox-6",
        "group": "Sharing",
        "label": "Sharing · 90 hari",
        "price": 33000,
        "stock": 154
      }
    ]
  },
  {
    "id": "hbomax",
    "name": "HBO Max",
    "category": "Streaming",
    "sold": 128,
    "bestSeller": false,
    "iconText": "MAX",
    "gradient": "linear-gradient(135deg, #172554 0%, #2563EB 100%)",
    "description": "Serial HBO Originals, Warner Bros, Harry Potter, dan DC Universe kualitas HD/4K.",
    "noteHint": "Untuk pemakaian di TV wajib ambil 2 slot",
    "terms": [
      "Akun dari store only (plan Standard / Ultimate, limit screen 2U, sharing 8U).",
      "Khusus login di Smart TV wajib membeli 2 slot."
    ],
    "packages": [
      {
        "id": "hbomax-1",
        "group": "Sharing",
        "label": "Sharing · 1 hari",
        "price": 5500,
        "stock": 10
      },
      {
        "id": "hbomax-2",
        "group": "Sharing",
        "label": "Sharing · 3 hari",
        "price": 7000,
        "stock": 10
      },
      {
        "id": "hbomax-3",
        "group": "Sharing",
        "label": "Sharing · 5 hari",
        "price": 11000,
        "stock": 10
      },
      {
        "id": "hbomax-4",
        "group": "Sharing",
        "label": "Sharing · 7 hari",
        "price": 19000,
        "stock": 10
      },
      {
        "id": "hbomax-5",
        "group": "Sharing",
        "label": "Sharing · 30 hari",
        "price": 27000,
        "stock": 10
      },
      {
        "id": "hbomax-6",
        "group": "Sharing",
        "label": "Sharing · 60 hari",
        "price": 35000,
        "stock": 10
      },
      {
        "id": "hbomax-7",
        "group": "Sharing",
        "label": "Sharing · 90 hari",
        "price": 44000,
        "stock": 10
      },
      {
        "id": "hbomax-8",
        "group": "Private",
        "label": "Private · 30 hari",
        "price": 69000,
        "stock": 2
      },
      {
        "id": "hbomax-9",
        "group": "Private",
        "label": "Private · 60 hari",
        "price": 148000,
        "stock": 2
      },
      {
        "id": "hbomax-10",
        "group": "Private",
        "label": "Private · 90 hari",
        "price": 227000,
        "stock": 2
      }
    ]
  },
  {
    "id": "prime",
    "name": "Prime Video",
    "category": "Streaming",
    "sold": 119,
    "bestSeller": false,
    "iconText": "PV",
    "gradient": "linear-gradient(135deg, #0C4A6E 0%, #0284C7 100%)",
    "description": "Streaming Amazon Originals populer, film lokal & internasional kualitas tajam di semua perangkat.",
    "noteHint": "Maksimal login 1 device",
    "terms": [
      "Akun disediakan dari store, support all device.",
      "Maksimal login pada 1 device saja.",
      "Garansi berlaku untuk kendala backfree & terkunci (lock)."
    ],
    "packages": [
      {
        "id": "prime-1",
        "group": "Sharing",
        "label": "Sharing · 1 hari",
        "price": 5000,
        "stock": 10
      },
      {
        "id": "prime-2",
        "group": "Sharing",
        "label": "Sharing · 2 hari",
        "price": 5500,
        "stock": 10
      },
      {
        "id": "prime-3",
        "group": "Sharing",
        "label": "Sharing · 3 hari",
        "price": 6000,
        "stock": 10
      },
      {
        "id": "prime-4",
        "group": "Sharing",
        "label": "Sharing · 5 hari",
        "price": 8500,
        "stock": 10
      },
      {
        "id": "prime-5",
        "group": "Sharing",
        "label": "Sharing · 7 hari",
        "price": 15000,
        "stock": 10
      },
      {
        "id": "prime-6",
        "group": "Sharing",
        "label": "Sharing · 30 hari",
        "price": 22000,
        "stock": 10
      },
      {
        "id": "prime-7",
        "group": "Private",
        "label": "Private · 30 hari",
        "price": 49000,
        "stock": 2
      }
    ]
  },
  {
    "id": "youtube",
    "name": "YouTube Premium",
    "category": "Streaming",
    "sold": 116,
    "bestSeller": false,
    "iconText": "YT",
    "gradient": "linear-gradient(135deg, #7F1D1D 0%, #DC2626 100%)",
    "description": "Nonton YouTube bebas iklan, putar di latar belakang, download offline + YouTube Music Premium.",
    "noteHint": "Tulis email Gmail aktif (untuk Famplan Invite)",
    "terms": [
      "Akun pembeli untuk Famplan maksimal join 2x dalam setahun (atau sudah 1 tahun tidak join Family).",
      "Pastikan email belum terkena limit join sebelum order.",
      "Garansi mengikuti varian paket yang dipilih (BF Only atau BF + HH)."
    ],
    "packages": [
      {
        "id": "youtube-1",
        "group": "Indplan (Login Gsuite)",
        "label": "Indplan (Login Gsuite) · 1 bulan",
        "price": 40000,
        "stock": 2
      },
      {
        "id": "youtube-2",
        "group": "Indplan (Login Gmail)",
        "label": "Indplan (Login Gmail) · 1 bulan",
        "price": 35000,
        "stock": 2
      },
      {
        "id": "youtube-3",
        "group": "Famplan Invite (Gar BF Only)",
        "label": "Famplan Invite (Gar BF Only) · 30 hari",
        "price": 24000,
        "stock": 2
      },
      {
        "id": "youtube-4",
        "group": "Famplan Invite (Gar BF Only)",
        "label": "Famplan Invite (Gar BF Only) · 60 hari",
        "price": 28000,
        "stock": 2
      },
      {
        "id": "youtube-5",
        "group": "Famplan Invite (Gar BF & HH)",
        "label": "Famplan Invite (Gar BF & HH) · 30 hari",
        "price": 26000,
        "stock": 3
      },
      {
        "id": "youtube-6",
        "group": "Famplan Invite (Gar BF & HH)",
        "label": "Famplan Invite (Gar BF & HH) · 60 hari",
        "price": 32000,
        "stock": 3
      }
    ]
  },
  {
    "id": "spotify",
    "name": "Spotify Premium",
    "category": "Musik",
    "sold": 112,
    "bestSeller": false,
    "iconText": "SP",
    "gradient": "linear-gradient(135deg, #052E16 0%, #16A34A 100%)",
    "description": "Streaming musik & podcast bebas iklan, audio jernih, skip tak terbatas, dan mode offline.",
    "noteHint": "Tulis email Spotify (jika belum pernah limit)",
    "terms": [
      "Garansi aktif sesuai varian paket (25 hari untuk paket bulanan).",
      "Bisa memakai akun customer selama belum limit; jika akun limit otomatis diganti akun dari store."
    ],
    "packages": [
      {
        "id": "spotify-1",
        "group": "Famplan",
        "label": "Famplan · 30 hari",
        "price": 44000,
        "stock": 2
      },
      {
        "id": "spotify-2",
        "group": "Famplan",
        "label": "Famplan · 60 hari",
        "price": 55000,
        "stock": 2
      },
      {
        "id": "spotify-3",
        "group": "Famplan",
        "label": "Famplan · 90 hari",
        "price": 65000,
        "stock": 2
      },
      {
        "id": "spotify-4",
        "group": "Indplan",
        "label": "Indplan · 30 hari",
        "price": 41000,
        "stock": 2
      },
      {
        "id": "spotify-5",
        "group": "Indplan (Garansi 24 Jam)",
        "label": "Indplan (Garansi 24 Jam) · 90 hari",
        "price": 35000,
        "stock": 2
      },
      {
        "id": "spotify-6",
        "group": "Indplan (Garansi 7 Hari)",
        "label": "Indplan (Garansi 7 Hari) · 90 hari",
        "price": 45000,
        "stock": 2
      }
    ]
  },
  {
    "id": "meitu",
    "name": "Meitu VIP",
    "category": "Editing",
    "sold": 98,
    "bestSeller": false,
    "iconText": "MT",
    "gradient": "linear-gradient(135deg, #831843 0%, #EC4899 100%)",
    "description": "Edit foto & retouch AI kualitas profesional dengan fitur eksklusif VIP & VIP Plus.",
    "noteHint": "Wajib tulis OS HP kamu (Android / iOS)",
    "terms": [
      "Wajib sebutkan OS sebelum order: pengguna iOS WAJIB memilih paket VIP Plus.",
      "Sistem perpanjangan (renew) setiap 7 hari, akun resmi dari store (tidak termasuk coin/credit).",
      "Metode login: iOS via email biasa | Android via login Google. Full garansi sesuai durasi."
    ],
    "packages": [
      {
        "id": "meitu-1",
        "group": "VIP (Android only) Sharing",
        "label": "VIP (Android only) Sharing · 7 hari",
        "price": 17000,
        "stock": 2
      },
      {
        "id": "meitu-2",
        "group": "VIP (Android only) Sharing",
        "label": "VIP (Android only) Sharing · 30 hari",
        "price": 25000,
        "stock": 2
      },
      {
        "id": "meitu-3",
        "group": "VIP (Android only) Private",
        "label": "VIP (Android only) Private · 7 hari",
        "price": 20000,
        "stock": 2
      },
      {
        "id": "meitu-4",
        "group": "VIP (Android only) Private",
        "label": "VIP (Android only) Private · 30 hari",
        "price": 35000,
        "stock": 2
      },
      {
        "id": "meitu-5",
        "group": "VIP Plus (iOS & Android) Sharing",
        "label": "VIP Plus (iOS & Android) Sharing · 7 hari",
        "price": 20000,
        "stock": 4
      },
      {
        "id": "meitu-6",
        "group": "VIP Plus (iOS & Android) Sharing",
        "label": "VIP Plus (iOS & Android) Sharing · 30 hari",
        "price": 28500,
        "stock": 4
      },
      {
        "id": "meitu-7",
        "group": "VIP Plus (iOS & Android) Private",
        "label": "VIP Plus (iOS & Android) Private · 7 hari",
        "price": 22000,
        "stock": 7
      },
      {
        "id": "meitu-8",
        "group": "VIP Plus (iOS & Android) Private",
        "label": "VIP Plus (iOS & Android) Private · 30 hari",
        "price": 50000,
        "stock": 7
      }
    ]
  },
  {
    "id": "wetv",
    "name": "WeTV VIP",
    "category": "Streaming",
    "sold": 91,
    "bestSeller": false,
    "iconText": "We",
    "gradient": "linear-gradient(135deg, #1E3A8A 0%, #3B82F6 100%)",
    "description": "Nonton drama Asia, anime, dan WeTV Original VIP lebih awal tanpa iklan.",
    "noteHint": "Untuk Smart TV wajib pilih paket Anlim / Private",
    "terms": [
      "Akun resmi dari store dengan full garansi sesuai durasi.",
      "Varian Sharing biasa tidak bisa login di TV (untuk TV wajib pilih varian Anlim / Antilimit)."
    ],
    "packages": [
      {
        "id": "wetv-1",
        "group": "Sharing",
        "label": "Sharing · 30 hari",
        "price": 23000,
        "stock": 7
      },
      {
        "id": "wetv-2",
        "group": "Sharing",
        "label": "Sharing · 90 hari",
        "price": 32000,
        "stock": 7
      },
      {
        "id": "wetv-3",
        "group": "Anlim",
        "label": "Anlim · 30 hari",
        "price": 30000,
        "stock": 3
      },
      {
        "id": "wetv-4",
        "group": "Anlim",
        "label": "Anlim · 90 hari",
        "price": 42000,
        "stock": 3
      },
      {
        "id": "wetv-5",
        "group": "Private",
        "label": "Private · 30 hari",
        "price": 35700,
        "stock": 2
      }
    ]
  },
  {
    "id": "zoom",
    "name": "Zoom Pro 100 Peserta",
    "category": "AI & Kerja",
    "sold": 86,
    "bestSeller": false,
    "iconText": "ZM",
    "gradient": "linear-gradient(135deg, #1D4ED8 0%, #38BDF8 100%)",
    "description": "Meeting online hingga 100 peserta bebas batas 40 menit, fitur co-host, breakout room & recording.",
    "noteHint": "Tulis tanggal & jam mulai pemakaian",
    "terms": [
      "Kapasitas hingga 100 peserta tanpa limit durasi 40 menit.",
      "Akun disediakan oleh store sesuai durasi harian/bulanan yang dipilih."
    ],
    "packages": [
      {
        "id": "zoom-1",
        "group": "100 Peserta",
        "label": "100 Peserta · 1 hari",
        "price": 8000,
        "stock": 10
      },
      {
        "id": "zoom-2",
        "group": "100 Peserta",
        "label": "100 Peserta · 3 hari",
        "price": 9000,
        "stock": 10
      },
      {
        "id": "zoom-3",
        "group": "100 Peserta",
        "label": "100 Peserta · 5 hari",
        "price": 14000,
        "stock": 10
      },
      {
        "id": "zoom-4",
        "group": "100 Peserta",
        "label": "100 Peserta · 7 hari",
        "price": 23000,
        "stock": 10
      },
      {
        "id": "zoom-5",
        "group": "100 Peserta",
        "label": "100 Peserta · 30 hari",
        "price": 50000,
        "stock": 10
      }
    ]
  },
  {
    "id": "picsart",
    "name": "PicsArt Gold",
    "category": "Editing",
    "sold": 82,
    "bestSeller": false,
    "iconText": "PA",
    "gradient": "linear-gradient(135deg, #701A75 0%, #D946EF 100%)",
    "description": "Buka semua aset desain Gold, AI Background Remover, efek foto, dan font premium.",
    "noteHint": "Support Android, iOS & Web",
    "terms": [
      "Akun disediakan oleh store.",
      "Dilarang mengubah data keamanan pada paket Sharing."
    ],
    "packages": [
      {
        "id": "picsart-1",
        "group": "Sharing",
        "label": "Sharing · 7 hari",
        "price": 14000,
        "stock": 2
      },
      {
        "id": "picsart-2",
        "group": "Sharing",
        "label": "Sharing · 30 hari",
        "price": 21000,
        "stock": 2
      },
      {
        "id": "picsart-3",
        "group": "Sharing",
        "label": "Sharing · 60 hari",
        "price": 29000,
        "stock": 2
      },
      {
        "id": "picsart-4",
        "group": "Private",
        "label": "Private · 7 hari",
        "price": 19000,
        "stock": 2
      },
      {
        "id": "picsart-5",
        "group": "Private",
        "label": "Private · 30 hari",
        "price": 40000,
        "stock": 2
      },
      {
        "id": "picsart-6",
        "group": "Private",
        "label": "Private · 60 hari",
        "price": 55000,
        "stock": 2
      },
      {
        "id": "picsart-7",
        "group": "Private No Renew",
        "label": "Private No Renew · 6 bulan",
        "price": 119000,
        "stock": 36
      }
    ]
  },
  {
    "id": "ilovepdf",
    "name": "iLovePDF Premium",
    "category": "AI & Kerja",
    "sold": 77,
    "bestSeller": false,
    "iconText": "PDF",
    "gradient": "linear-gradient(135deg, #7F1D1D 0%, #EF4444 100%)",
    "description": "Merge, compress, convert Word/Excel, OCR, dan e-Sign PDF ukuran besar tanpa iklan.",
    "noteHint": "Support Web, Desktop & Mobile",
    "terms": [
      "Akun dari store, siap digunakan di web maupun aplikasi iLovePDF.",
      "Garansi aktif sesuai durasi paket."
    ],
    "packages": [
      {
        "id": "ilovepdf-1",
        "group": "Sharing",
        "label": "Sharing · 7 hari",
        "price": 12000,
        "stock": 8
      },
      {
        "id": "ilovepdf-2",
        "group": "Sharing",
        "label": "Sharing · 30 hari",
        "price": 19000,
        "stock": 8
      },
      {
        "id": "ilovepdf-3",
        "group": "Sharing",
        "label": "Sharing · 360 hari",
        "price": 23000,
        "stock": 8
      },
      {
        "id": "ilovepdf-4",
        "group": "Private",
        "label": "Private · 7 hari",
        "price": 18000,
        "stock": 2
      },
      {
        "id": "ilovepdf-5",
        "group": "Private",
        "label": "Private · 30 hari",
        "price": 40000,
        "stock": 2
      },
      {
        "id": "ilovepdf-6",
        "group": "Private",
        "label": "Private · 1 tahun",
        "price": 56000,
        "stock": 25
      }
    ]
  },
  {
    "id": "vidio",
    "name": "Vidio Platinum",
    "category": "Streaming",
    "sold": 75,
    "bestSeller": false,
    "iconText": "VD",
    "gradient": "linear-gradient(135deg, #881337 0%, #F43F5E 100%)",
    "description": "Streaming Liga Champions (UCL), BRI Liga 1, olahraga dunia, dan Vidio Original Series.",
    "noteHint": "Perhatikan tipe Mobile Only vs All Device",
    "terms": [
      "Pilih paket Mobile khusus HP/Tablet, atau All Device untuk TV/Laptop.",
      "Dilarang login melebihi batas device paket."
    ],
    "packages": [
      {
        "id": "vidio-1",
        "group": "Platinum All Device 2U",
        "label": "Platinum All Device 2U · 30 hari",
        "price": 40000,
        "stock": 2
      },
      {
        "id": "vidio-2",
        "group": "Platinum Mobile 2U",
        "label": "Platinum Mobile 2U · 30 hari",
        "price": 31000,
        "stock": 2
      },
      {
        "id": "vidio-3",
        "group": "Platinum Mobile Private",
        "label": "Platinum Mobile Private · 30 hari",
        "price": 39000,
        "stock": 2
      }
    ]
  },
  {
    "id": "applemusic",
    "name": "Apple Music",
    "category": "Musik",
    "sold": 71,
    "bestSeller": false,
    "iconText": "AM",
    "gradient": "linear-gradient(135deg, #9F1239 0%, #FB7185 100%)",
    "description": "Audio Lossless & Spatial Audio Dolby Atmos via invite email / Apple ID.",
    "noteHint": "Wajib tulis email Apple ID aktif",
    "terms": [
      "Aktivasi melalui invite iMessage / email Apple ID.",
      "Pastikan region Apple ID Indonesia."
    ],
    "packages": [
      {
        "id": "applemusic-1",
        "group": "iMess (invite email / Apple ID)",
        "label": "iMess (invite email / Apple ID) · 30 hari",
        "price": 21000,
        "stock": 2
      },
      {
        "id": "applemusic-2",
        "group": "iMess (invite email / Apple ID)",
        "label": "iMess (invite email / Apple ID) · 60 hari",
        "price": 24000,
        "stock": 2
      },
      {
        "id": "applemusic-3",
        "group": "iMess (invite email / Apple ID)",
        "label": "iMess (invite email / Apple ID) · 90 hari",
        "price": 27000,
        "stock": 2
      }
    ]
  },
  {
    "id": "duolingo",
    "name": "Duolingo Super",
    "category": "Belajar",
    "sold": 69,
    "bestSeller": false,
    "iconText": "DUO",
    "gradient": "linear-gradient(135deg, #14532D 0%, #22C55E 100%)",
    "description": "Belajar bahasa asing dengan nyawa tak terbatas, bebas iklan, dan latihan personal.",
    "noteHint": "Wajib tulis username / email Duolingo kamu",
    "terms": [
      "Aktivasi via invite Family Plan ke akun Duolingo pribadi kamu.",
      "Progress belajar lama 100% aman."
    ],
    "packages": [
      {
        "id": "duolingo-1",
        "group": "Famplan",
        "label": "Famplan · 14 hari",
        "price": 16000,
        "stock": 4
      },
      {
        "id": "duolingo-2",
        "group": "Famplan",
        "label": "Famplan · 30 hari",
        "price": 24000,
        "stock": 4
      },
      {
        "id": "duolingo-3",
        "group": "Famplan",
        "label": "Famplan · 60 hari",
        "price": 31000,
        "stock": 4
      }
    ]
  },
  {
    "id": "grammarly",
    "name": "Grammarly Premium",
    "category": "Belajar",
    "sold": 64,
    "bestSeller": false,
    "iconText": "Gr",
    "gradient": "linear-gradient(135deg, #065F46 0%, #10B981 100%)",
    "description": "Koreksi grammar bahasa Inggris otomatis, paraphrase kalimat akademis, dan cek plagiarisme.",
    "noteHint": "Cocok untuk tugas kuliah, jurnal & kerja",
    "terms": [
      "Akun disediakan dari store.",
      "Garansi backfree (BF) penuh sesuai durasi paket yang dibeli."
    ],
    "packages": [
      {
        "id": "grammarly-1",
        "group": "Sharing",
        "label": "Sharing · 3 hari",
        "price": 7000,
        "stock": 4
      },
      {
        "id": "grammarly-2",
        "group": "Sharing",
        "label": "Sharing · 7 hari",
        "price": 17000,
        "stock": 4
      },
      {
        "id": "grammarly-3",
        "group": "Sharing",
        "label": "Sharing · 30 hari",
        "price": 26000,
        "stock": 4
      },
      {
        "id": "grammarly-4",
        "group": "Private",
        "label": "Private · 7 hari",
        "price": 27000,
        "stock": 2
      },
      {
        "id": "grammarly-5",
        "group": "Private",
        "label": "Private · 30 hari",
        "price": 60000,
        "stock": 2
      }
    ]
  },
  {
    "id": "gemini",
    "name": "Gemini AI Advanced",
    "category": "AI & Kerja",
    "sold": 61,
    "bestSeller": false,
    "iconText": "Gm",
    "gradient": "linear-gradient(135deg, #312E81 0%, #6366F1 100%)",
    "description": "Akses Google Gemini Advanced + Google One cloud storage via Famplan Invite atau Famhead.",
    "noteHint": "Wajib tulis email Gmail aktif",
    "terms": [
      "Paket Famplan Invite dikirim ke Gmail pribadi (pastikan tidak sedang tergabung Google Family lain)."
    ],
    "packages": [
      {
        "id": "gemini-1",
        "group": "Famplan invite",
        "label": "Famplan invite · 30 hari",
        "price": 35000,
        "stock": 2
      },
      {
        "id": "gemini-2",
        "group": "Famplan invite",
        "label": "Famplan invite · 60 hari",
        "price": 50000,
        "stock": 2
      },
      {
        "id": "gemini-3",
        "group": "Famplan invite",
        "label": "Famplan invite · 90 hari",
        "price": 65000,
        "stock": 2
      },
      {
        "id": "gemini-4",
        "group": "Famplan invite",
        "label": "Famplan invite · 180 hari",
        "price": 110000,
        "stock": 2
      },
      {
        "id": "gemini-5",
        "group": "Famplan invite",
        "label": "Famplan invite · 360 hari",
        "price": 200000,
        "stock": 2
      },
      {
        "id": "gemini-6",
        "group": "Famhead Gemini",
        "label": "Famhead Gemini · 30 hari",
        "price": 100000,
        "stock": 2
      }
    ]
  },
  {
    "id": "iqiyi",
    "name": "iQIYI VIP",
    "category": "Streaming",
    "sold": 58,
    "bestSeller": false,
    "iconText": "iQ",
    "gradient": "linear-gradient(135deg, #064E3B 0%, #22C55E 100%)",
    "description": "Streaming drama China, anime populer, dan film Asia kualitas 1080p/4K Dolby Audio.",
    "noteHint": "Akun VIP dari store",
    "terms": [
      "Akun disediakan dari store, garansi backfree (BF) only.",
      "Terdapat limit download film (khusus perangkat TV tidak mendukung download)."
    ],
    "packages": [
      {
        "id": "iqiyi-1",
        "group": "Sharing Premium",
        "label": "Sharing Premium · 30 hari",
        "price": 23000,
        "stock": 2
      },
      {
        "id": "iqiyi-2",
        "group": "Sharing Premium",
        "label": "Sharing Premium · 90 hari",
        "price": 27000,
        "stock": 2
      },
      {
        "id": "iqiyi-3",
        "group": "Sharing Premium",
        "label": "Sharing Premium · 360 hari",
        "price": 32000,
        "stock": 2
      }
    ]
  },
  {
    "id": "bstation",
    "name": "Bstation (Bilibili) Premium",
    "category": "Streaming",
    "sold": 56,
    "bestSeller": false,
    "iconText": "BS",
    "gradient": "linear-gradient(135deg, #0C4A6E 0%, #38BDF8 100%)",
    "description": "Nonton anime resmi resolusi tinggi 1080p60 tanpa iklan langsung di aplikasi Bstation.",
    "noteHint": "Wajib download untuk hindari limit screen",
    "terms": [
      "Akun sharing dari store: disarankan download episode terlebih dahulu untuk menghindari limit screen."
    ],
    "packages": [
      {
        "id": "bstation-1",
        "group": "Sharing (Limit Screen Download)",
        "label": "Sharing (Limit Screen Download) · 1 hari",
        "price": 4000,
        "stock": 10
      },
      {
        "id": "bstation-2",
        "group": "Sharing (Limit Screen Download)",
        "label": "Sharing (Limit Screen Download) · 7 hari",
        "price": 12000,
        "stock": 10
      },
      {
        "id": "bstation-3",
        "group": "Sharing (Limit Screen Download)",
        "label": "Sharing (Limit Screen Download) · 14 hari",
        "price": 13000,
        "stock": 10
      },
      {
        "id": "bstation-4",
        "group": "Sharing (Limit Screen Download)",
        "label": "Sharing (Limit Screen Download) · 30 hari",
        "price": 20000,
        "stock": 10
      },
      {
        "id": "bstation-5",
        "group": "Sharing (Limit Screen Download)",
        "label": "Sharing (Limit Screen Download) · 360 hari",
        "price": 25000,
        "stock": 10
      }
    ]
  },
  {
    "id": "youku",
    "name": "YOUKU VIP",
    "category": "Streaming",
    "sold": 53,
    "bestSeller": false,
    "iconText": "YK",
    "gradient": "linear-gradient(135deg, #1E3A8A 0%, #EC4899 100%)",
    "description": "Koleksi drama China terbaru & variety show eksklusif YOUKU dengan subtitle Indonesia.",
    "noteHint": "Akun sharing siap pakai",
    "terms": [
      "Akun sharing resmi dari store, dilarang mengubah data profil/keamanan."
    ],
    "packages": [
      {
        "id": "youku-1",
        "group": "Sharing",
        "label": "Sharing · 1 hari",
        "price": 4000,
        "stock": 10
      },
      {
        "id": "youku-2",
        "group": "Sharing",
        "label": "Sharing · 3 hari",
        "price": 5000,
        "stock": 10
      },
      {
        "id": "youku-3",
        "group": "Sharing",
        "label": "Sharing · 7 hari",
        "price": 13000,
        "stock": 10
      },
      {
        "id": "youku-4",
        "group": "Sharing",
        "label": "Sharing · 30 hari",
        "price": 20000,
        "stock": 10
      },
      {
        "id": "youku-5",
        "group": "Sharing",
        "label": "Sharing · 60 hari",
        "price": 25000,
        "stock": 10
      },
      {
        "id": "youku-6",
        "group": "Sharing",
        "label": "Sharing · 360 hari",
        "price": 27000,
        "stock": 10
      }
    ]
  },
  {
    "id": "alightmotion",
    "name": "Alight Motion Pro",
    "category": "Editing",
    "sold": 52,
    "bestSeller": false,
    "iconText": "AM",
    "gradient": "linear-gradient(135deg, #064E3B 0%, #14B8A6 100%)",
    "description": "Motion graphics, keyframe animation, efek visual Pro tanpa watermark di Android & iOS.",
    "noteHint": "Tulis OS perangkat (Android / iOS)",
    "terms": [
      "Akun disediakan oleh store, support Android maupun iOS (pilih salah satu).",
      "Khusus paket 1 tahun bergaransi 6 bulan."
    ],
    "packages": [
      {
        "id": "alightmotion-1",
        "group": "Sharing",
        "label": "Sharing · 1 bulan",
        "price": 9000,
        "stock": 15
      },
      {
        "id": "alightmotion-2",
        "group": "Sharing",
        "label": "Sharing · 3 bulan",
        "price": 15000,
        "stock": 12
      },
      {
        "id": "alightmotion-3",
        "group": "Sharing",
        "label": "Sharing · 6 bulan",
        "price": 20000,
        "stock": 10
      },
      {
        "id": "alightmotion-4",
        "group": "Sharing (Gar 6 Bln)",
        "label": "Sharing (Gar 6 Bln) · 1 tahun",
        "price": 30000,
        "stock": 10
      },
      {
        "id": "alightmotion-5",
        "group": "Private",
        "label": "Private · 1 bulan",
        "price": 15000,
        "stock": 8
      },
      {
        "id": "alightmotion-6",
        "group": "Private",
        "label": "Private · 3 bulan",
        "price": 25000,
        "stock": 6
      },
      {
        "id": "alightmotion-7",
        "group": "Private",
        "label": "Private · 6 bulan",
        "price": 37000,
        "stock": 6
      },
      {
        "id": "alightmotion-8",
        "group": "Private (Gar 6 Bln)",
        "label": "Private (Gar 6 Bln) · 1 tahun",
        "price": 50000,
        "stock": 5
      }
    ]
  },
  {
    "id": "camscanner",
    "name": "CamScanner Premium",
    "category": "Belajar",
    "sold": 49,
    "bestSeller": false,
    "iconText": "CS",
    "gradient": "linear-gradient(135deg, #134E4A 0%, #2DD4BF 100%)",
    "description": "Scan dokumen jernih tanpa watermark, OCR teks akurat, convert ke Word/PDF & tanda tangan digital.",
    "noteHint": "Support Android & iOS",
    "terms": [
      "Akun sharing dari store, dilarang mengubah password atau mengikat nomor pribadi."
    ],
    "packages": [
      {
        "id": "camscanner-1",
        "group": "Sharing",
        "label": "Sharing · 30 hari",
        "price": 20000,
        "stock": 10
      },
      {
        "id": "camscanner-2",
        "group": "Sharing",
        "label": "Sharing · 180 hari",
        "price": 22000,
        "stock": 10
      },
      {
        "id": "camscanner-3",
        "group": "Sharing",
        "label": "Sharing · 360 hari",
        "price": 25000,
        "stock": 10
      }
    ]
  },
  {
    "id": "coursera",
    "name": "Coursera Plus / Premium",
    "category": "Belajar",
    "sold": 47,
    "bestSeller": false,
    "iconText": "Co",
    "gradient": "linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)",
    "description": "Akses ribuan kursus & sertifikat profesional universitas/perusahaan global selama 1 tahun.",
    "noteHint": "Wajib tulis nama lengkap & email untuk akun Private",
    "terms": [
      "Akun Private 1 Tahun (sesuai ketentuan produk: non-garansi setelah aktivasi berhasil)."
    ],
    "packages": [
      {
        "id": "coursera-1",
        "group": "Coursera Premium Private (No Garansi)",
        "label": "Coursera Premium Private (No Garansi) · 1 tahun",
        "price": 108000,
        "stock": 25
      }
    ]
  },
  {
    "id": "perplexity",
    "name": "Perplexity AI Pro",
    "category": "AI & Kerja",
    "sold": 46,
    "bestSeller": false,
    "iconText": "Px",
    "gradient": "linear-gradient(135deg, #0F172A 0%, #0EA5E9 100%)",
    "description": "Mesin riset AI dengan sitasi sumber akurat, upload file tanpa batas, dan model AI terdepan.",
    "noteHint": "Tersedia Sharing & Private",
    "terms": [
      "Akun dari store (Sharing / Private sesuai pilihan).",
      "Garansi aktif sesuai durasi paket."
    ],
    "packages": [
      {
        "id": "perplexity-1",
        "group": "Sharing",
        "label": "Sharing · 30 hari",
        "price": 42000,
        "stock": 2
      },
      {
        "id": "perplexity-2",
        "group": "Private",
        "label": "Private · 30 hari",
        "price": 200000,
        "stock": 2
      }
    ]
  },
  {
    "id": "ms365",
    "name": "Microsoft 365",
    "category": "AI & Kerja",
    "sold": 45,
    "bestSeller": false,
    "iconText": "365",
    "gradient": "linear-gradient(135deg, #9A3412 0%, #F97316 100%)",
    "description": "Akses resmi Word, Excel, PowerPoint, Outlook + OneDrive Cloud Storage via Invite atau Head.",
    "noteHint": "Wajib tulis email Microsoft aktif",
    "terms": [
      "Aktivasi via invite ke email akun Microsoft pribadi (atau akun Head sesuai paket)."
    ],
    "packages": [
      {
        "id": "ms365-1",
        "group": "Head MS 365",
        "label": "Head MS 365 · 30 hari",
        "price": 27000,
        "stock": 2
      },
      {
        "id": "ms365-2",
        "group": "Invite MS 365",
        "label": "Invite MS 365 · 30 hari",
        "price": 23000,
        "stock": 2
      },
      {
        "id": "ms365-3",
        "group": "Invite MS 365",
        "label": "Invite MS 365 · 60 hari",
        "price": 29000,
        "stock": 2
      },
      {
        "id": "ms365-4",
        "group": "Invite MS 365",
        "label": "Invite MS 365 · 90 hari",
        "price": 35000,
        "stock": 2
      }
    ]
  },
  {
    "id": "goodnotes",
    "name": "Goodnotes 6",
    "category": "Belajar",
    "sold": 43,
    "bestSeller": false,
    "iconText": "GN",
    "gradient": "linear-gradient(135deg, #0C4A6E 0%, #38BDF8 100%)",
    "description": "Catatan tulisan tangan digital & anotasi PDF terbaik untuk iPad, iPhone, maupun Android/Windows.",
    "noteHint": "Tulis tipe perangkat (iPad / Android / Windows)",
    "terms": [
      "Ikuti panduan login dari admin dan jangan login iCloud pribadi di luar instruksi."
    ],
    "packages": [
      {
        "id": "goodnotes-1",
        "group": "Lifetime",
        "label": "Lifetime · 360 hari",
        "price": 25000,
        "stock": 8
      }
    ]
  },
  {
    "id": "crunchyroll",
    "name": "Crunchyroll Mega Fan",
    "category": "Streaming",
    "sold": 41,
    "bestSeller": false,
    "iconText": "CR",
    "gradient": "linear-gradient(135deg, #9A3412 0%, #FB923C 100%)",
    "description": "Streaming anime simulcast Jepang terlengkap kualitas Full HD tanpa iklan.",
    "noteHint": "Akun sharing siap pakai",
    "terms": [
      "Akun sharing dari store, gunakan pada 1 perangkat agar sesi tetap stabil."
    ],
    "packages": [
      {
        "id": "crunchyroll-1",
        "group": "Sharing",
        "label": "Sharing · 30 hari",
        "price": 20000,
        "stock": 4
      },
      {
        "id": "crunchyroll-2",
        "group": "Sharing",
        "label": "Sharing · 90 hari",
        "price": 22000,
        "stock": 4
      },
      {
        "id": "crunchyroll-3",
        "group": "Sharing",
        "label": "Sharing · 360 hari",
        "price": 25000,
        "stock": 4
      }
    ]
  },
  {
    "id": "viki",
    "name": "Rakuten Viki Pass",
    "category": "Streaming",
    "sold": 39,
    "bestSeller": false,
    "iconText": "VK",
    "gradient": "linear-gradient(135deg, #1E3A8A 0%, #38BDF8 100%)",
    "description": "Streaming K-Drama, C-Drama, & film Asia eksklusif bebas iklan dengan subtitle komunitas akurat.",
    "noteHint": "Tersedia Sharing & Private",
    "terms": [
      "Akun dari store dengan garansi sesuai durasi paket."
    ],
    "packages": [
      {
        "id": "viki-1",
        "group": "Sharing",
        "label": "Sharing · 30 hari",
        "price": 25000,
        "stock": 7
      },
      {
        "id": "viki-2",
        "group": "Private",
        "label": "Private · 30 hari",
        "price": 50000,
        "stock": 2
      }
    ]
  },
  {
    "id": "figma",
    "name": "Figma Professional",
    "category": "Editing",
    "sold": 38,
    "bestSeller": false,
    "iconText": "Fg",
    "gradient": "linear-gradient(135deg, #4C1D95 0%, #8B5CF6 100%)",
    "description": "Unlimited project files, team libraries, Dev Mode, dan fitur kolaborasi UI/UX selama 2 tahun.",
    "noteHint": "Wajib tulis email akun Figma",
    "terms": [
      "Paket Private aktif 2 tahun pada akun Figma."
    ],
    "packages": [
      {
        "id": "figma-1",
        "group": "Figma Pro Private",
        "label": "Figma Pro Private · 2 tahun",
        "price": 116000,
        "stock": 2
      }
    ]
  },
  {
    "id": "wink",
    "name": "Wink Plus VIP",
    "category": "Editing",
    "sold": 36,
    "bestSeller": false,
    "iconText": "WK",
    "gradient": "linear-gradient(135deg, #831843 0%, #F43F5E 100%)",
    "description": "HD Video Retouching, AI Video Enhancer, dan perbaikan kualitas video potret otomatis di iOS & Android.",
    "noteHint": "Support iOS & Android",
    "terms": [
      "Support iOS maupun Android sesuai paket Sharing / Private yang dipilih."
    ],
    "packages": [
      {
        "id": "wink-1",
        "group": "Private Wink Plus (iOS & Android)",
        "label": "Private Wink Plus (iOS & Android) · 7 hari",
        "price": 18000,
        "stock": 2
      },
      {
        "id": "wink-2",
        "group": "Private Wink Plus (iOS & Android)",
        "label": "Private Wink Plus (iOS & Android) · 30 hari",
        "price": 84000,
        "stock": 2
      },
      {
        "id": "wink-3",
        "group": "Sharing Wink Plus (iOS & Android)",
        "label": "Sharing Wink Plus (iOS & Android) · 7 hari",
        "price": 15000,
        "stock": 2
      },
      {
        "id": "wink-4",
        "group": "Sharing Wink Plus (iOS & Android)",
        "label": "Sharing Wink Plus (iOS & Android) · 30 hari",
        "price": 32000,
        "stock": 2
      }
    ]
  },
  {
    "id": "loklok",
    "name": "Loklok VIP",
    "category": "Streaming",
    "sold": 34,
    "bestSeller": false,
    "iconText": "LK",
    "gradient": "linear-gradient(135deg, #78350F 0%, #F59E0B 100%)",
    "description": "Nonton film, anime, dan drama Asia lengkap tanpa iklan (tersedia paket Mobile & Support TV).",
    "noteHint": "Pilih paket Standard jika ingin dipakai di TV",
    "terms": [
      "Paket Basic khusus HP/Tablet; untuk Smart TV wajib pilih paket Standard (Support TV)."
    ],
    "packages": [
      {
        "id": "loklok-1",
        "group": "Sharing (4U) Basic",
        "label": "Sharing (4U) Basic · 30 hari",
        "price": 32000,
        "stock": 2
      },
      {
        "id": "loklok-2",
        "group": "Sharing (4U) Standard",
        "label": "Sharing (4U) Standard · 30 hari",
        "price": 37000,
        "stock": 2
      },
      {
        "id": "loklok-3",
        "group": "Private Basic",
        "label": "Private Basic · 30 hari",
        "price": 75000,
        "stock": 2
      },
      {
        "id": "loklok-4",
        "group": "Private Standard (Support TV)",
        "label": "Private Standard (Support TV) · 30 hari",
        "price": 95000,
        "stock": 2
      }
    ]
  },
  {
    "id": "quillbot",
    "name": "QuillBot Premium",
    "category": "Belajar",
    "sold": 32,
    "bestSeller": false,
    "iconText": "QB",
    "gradient": "linear-gradient(135deg, #14532D 0%, #10B981 100%)",
    "description": "Paraphraser tanpa batas kata, Summarizer, Grammar Checker, dan AI Detector untuk penulisan akademik.",
    "noteHint": "Tersedia Sharing & Private",
    "terms": [
      "Akun disediakan oleh store, garansi sesuai durasi paket."
    ],
    "packages": [
      {
        "id": "quillbot-1",
        "group": "Sharing",
        "label": "Sharing · 30 hari",
        "price": 22000,
        "stock": 2
      },
      {
        "id": "quillbot-2",
        "group": "Private",
        "label": "Private · 30 hari",
        "price": 60000,
        "stock": 2
      }
    ]
  }
];

window.STORE_REVIEWS = [
  {
    name: "Nadia R.",
    product: "Netflix Premium 4K · 1P1U",
    rating: 5,
    date: "2 jam lalu",
    comment: "Proses super cepat banget, belum 3 menit setelah kirim bukti QRIS akun langsung dikirim dan lancar jaya 4K!",
    reply: "Terima kasih Kak Nadia! Selamat menonton ya, kalau ada kendala tinggal chat admin."
  },
  {
    name: "Raka Pratama",
    product: "Claude AI Pro · Sharing 1 Bulan",
    rating: 5,
    date: "5 jam lalu",
    comment: "Sudah langganan bulan ke-3 di sini. Tampilan webnya clean, harga jelas, dan adminnya responsif banget.",
    reply: "Makasih banyak repeat order-nya Kak Raka! Semoga makin produktif kerjanya."
  },
  {
    name: "Salsa M.",
    product: "CapCut Pro · Private 1 Bulan",
    rating: 5,
    date: "Kemarin",
    comment: "Enak banget checkout-nya tinggal pilih paket lalu scan QRIS. CapCut Pro langsung aktif tanpa ribet.",
    reply: "Yeay senang dengarnya! Terima kasih sudah belanja di STASY STORE Kak Salsa."
  },
  {
    name: "Dimas Aji",
    product: "Canva Pro · Invite 1 Tahun",
    rating: 5,
    date: "2 hari lalu",
    comment: "Invite masuk ke email pribadi dalam hitungan menit. Semua desain lama aman dan fitur Pro kebuka semua.",
    reply: "Mantap Kak Dimas! Terima kasih atas kepercayaannya."
  },
  {
    name: "Putri Ayuningtyas",
    product: "YouTube Premium · Famplan",
    rating: 5,
    date: "3 hari lalu",
    comment: "Paling murah tapi pelayanannya tetap ramah dan rapi. Kemarin sempat nanya cara terima invite langsung dibantu.",
    reply: "Dengan senang hati Kak Putri! Jangan sungkan hubungi kami kapan saja."
  },
  {
    name: "Bima K.",
    product: "ChatGPT Plus · Team Invite",
    rating: 5,
    date: "4 hari lalu",
    comment: "Paket Team Invite enak banget karena history chat pribadi tetap aman di email sendiri. Recommended!",
    reply: "Betul banget Kak Bima, privasi chat tetap terjaga. Terima kasih review-nya!"
  },
  {
    name: "Larasati W.",
    product: "Spotify Premium · Indplan",
    rating: 5,
    date: "5 hari lalu",
    comment: "Nggak ada drama ke-kick, garansi jelas, dan sudah perpanjang beberapa kali selalu aman.",
    reply: "Terima kasih sudah jadi pelanggan setia Kak Larasati!"
  },
  {
    name: "Fajar Nugroho",
    product: "Vidio Diamond EPL · All Device",
    rating: 5,
    date: "6 hari lalu",
    comment: "Beli pas 10 menit sebelum kick-off Liga Inggris, untung admin gercep banget jadi nggak ketinggalan nonton!",
    reply: "Siap Kak Fajar, yang penting nggak ketinggalan gol pertamanya ya!"
  }
];

window.STORE_TUTORIALS = [
  {
    id: "t1",
    category: "Streaming",
    title: "Cara Mengatasi 'Perangkat Tidak Termasuk Rumah Tangga' di Netflix",
    summary: "Panduan singkat memilih kode sementara (Traveling Code) saat muncul notifikasi Household.",
    steps: [
      "Klik tombol 'Saya Sedang Bepergian' (I'm Traveling) atau 'Tonton Sementara' pada layar Netflix.",
      "Pilih opsi 'Kirim Email' untuk meminta kode verifikasi sementara.",
      "Hubungi Admin Garansi via WhatsApp dengan menyebutkan email akun Netflix yang kamu gunakan.",
      "Masukkan kode 4 digit yang dikirim admin, dan Netflix siap ditonton kembali."
    ]
  },
  {
    id: "t2",
    category: "Editing",
    title: "Cara Terima Invite Canva Pro di Email Pribadi",
    summary: "Langkah mengaktifkan tim Pro agar semua fitur dan template langsung terbuka.",
    steps: [
      "Buka inbox email (cek juga folder Promosi / Spam) yang kamu daftarkan saat order.",
      "Cari email dari Canva bertuliskan undangan bergabung ke tim, lalu klik 'Gabung ke Tim'.",
      "Login ke akun Canva kamu, lalu di pojok kiri atas pastikan workspace sudah berpindah ke Tim Pro.",
      "Selesai! Semua elemen Pro dan penghapus background langsung aktif."
    ]
  },
  {
    id: "t3",
    category: "Musik",
    title: "Panduan Login Spotify Famplan Tanpa Gagal Alamat",
    summary: "Pastikan alamat yang dimasukkan saat konfirmasi invite sesuai instruksi admin.",
    steps: [
      "Klik link undangan Family yang dikirim admin melalui browser (Chrome/Safari).",
      "Login menggunakan akun Spotify pribadi milikmu.",
      "Salin persis alamat rumah yang diberikan admin lalu tempel pada kolom verifikasi alamat.",
      "Setelah konfirmasi berhasil, tutup aplikasi Spotify lalu buka ulang."
    ]
  },
  {
    id: "t4",
    category: "AI & Kerja",
    title: "Aturan Pemakaian Akun Sharing (ChatGPT / Claude / Grammarly)",
    summary: "Biar akun tetap awet, lancar, dan garansi aktif selama masa berlangganan.",
    steps: [
      "Dilarang mengubah email, password, nama profil, atau pengaturan keamanan akun sharing.",
      "Gunakan maksimal pada 1 perangkat yang sama agar tidak memicu verifikasi berulang.",
      "Hapus atau arsipkan riwayat chat penting secara berkala jika bersifat rahasia, atau upgrade ke paket Private/Invite.",
      "Jika muncul kendala login atau limit, langsung chat Admin Garansi untuk dibantu."
    ]
  },
  {
    id: "t5",
    category: "Pembayaran",
    title: "Cara Bayar Cepat via QRIS & Konfirmasi Order",
    summary: "Langkah order dari katalog sampai akun diterima.",
    steps: [
      "Pilih produk & paket durasi yang diinginkan, lalu masukkan ke Keranjang atau klik Beli Sekarang.",
      "Pilih metode pembayaran QRIS, lalu scan kode QR menggunakan e-wallet (GoPay/OVO/DANA/ShopeePay) atau m-Banking.",
      "Pastikan nominal transfer sesuai total order.",
      "Klik tombol 'Konfirmasi via WhatsApp' lalu lampirkan screenshot bukti bayar — admin langsung memproses ordermu."
    ]
  }
];

window.STORE_LEADERBOARD = {
  Harian: [
    { rank: 1, name: "ra***a@gmail.com", orders: 6, spend: 342000, badge: "Top Buyer" },
    { rank: 2, name: "di***s.putra", orders: 5, spend: 265000, badge: "Reseller" },
    { rank: 3, name: "na***a.r", orders: 4, spend: 198000, badge: "VIP" },
    { rank: 4, name: "fa***r99", orders: 3, spend: 145000, badge: "Member" },
    { rank: 5, name: "sa***a.m", orders: 3, spend: 129000, badge: "Member" },
    { rank: 6, name: "bi***k", orders: 2, spend: 112000, badge: "Member" },
    { rank: 7, name: "pu***i.a", orders: 2, spend: 96000, badge: "Member" }
  ],
  Mingguan: [
    { rank: 1, name: "di***s.putra", orders: 24, spend: 1480000, badge: "Reseller" },
    { rank: 2, name: "ke***n.digital", orders: 19, spend: 1190000, badge: "Reseller" },
    { rank: 3, name: "ra***a@gmail.com", orders: 14, spend: 845000, badge: "VIP" },
    { rank: 4, name: "al***a.store", orders: 12, spend: 720000, badge: "Reseller" },
    { rank: 5, name: "na***a.r", orders: 9, spend: 465000, badge: "VIP" },
    { rank: 6, name: "yo***a.w", orders: 8, spend: 398000, badge: "Member" },
    { rank: 7, name: "ri***o.k", orders: 7, spend: 350000, badge: "Member" }
  ],
  Bulanan: [
    { rank: 1, name: "di***s.putra", orders: 86, spend: 5320000, badge: "Top Reseller" },
    { rank: 2, name: "ke***n.digital", orders: 72, spend: 4410000, badge: "Reseller" },
    { rank: 3, name: "al***a.store", orders: 59, spend: 3680000, badge: "Reseller" },
    { rank: 4, name: "ra***a@gmail.com", orders: 34, spend: 1920000, badge: "VIP" },
    { rank: 5, name: "me***a.id", orders: 28, spend: 1540000, badge: "VIP" },
    { rank: 6, name: "na***a.r", orders: 21, spend: 1180000, badge: "VIP" },
    { rank: 7, name: "ha***n.dev", orders: 18, spend: 970000, badge: "Member" }
  ],
  Tahunan: [
    { rank: 1, name: "di***s.putra", orders: 412, spend: 24800000, badge: "Legend" },
    { rank: 2, name: "ke***n.digital", orders: 368, spend: 21500000, badge: "Legend" },
    { rank: 3, name: "al***a.store", orders: 295, spend: 17400000, badge: "Master" },
    { rank: 4, name: "me***a.id", orders: 184, spend: 10900000, badge: "VIP" },
    { rank: 5, name: "ra***a@gmail.com", orders: 142, spend: 8450000, badge: "VIP" },
    { rank: 6, name: "ha***n.dev", orders: 119, spend: 6820000, badge: "VIP" },
    { rank: 7, name: "na***a.r", orders: 97, spend: 5410000, badge: "VIP" }
  ]
};

window.STORE_SCHEDULE = {
  updatedAt: "Diperbarui 8 Desember 2026",
  films: [
    {
      title: "Tantara",
      date: "Tayang 11 Des 2026",
      platform: "Netflix",
      genre: "K-Drama · Song Hye-kyo & Gong Yoo",
      poster: "assets/schedule/tantara.jpg",
      productId: "netflix"
    },
    {
      title: "Emily in Paris: Season 6",
      date: "Desember 2026",
      platform: "Netflix",
      genre: "Rom-Com · Drama",
      poster: "assets/schedule/emily_in_paris.jpg",
      productId: "netflix"
    },
    {
      title: "Made in Korea",
      date: "Trending di Disney+",
      platform: "Disney+ Hotstar",
      genre: "K-Drama · Thriller · Hyun Bin",
      poster: "assets/schedule/made_in_korea.jpg",
      productId: "disney"
    },
    {
      title: "Blade Runner 2099",
      date: "Rilis Baru · Prime Original",
      platform: "Prime Video",
      genre: "Sci-Fi · Cyberpunk",
      poster: "assets/schedule/blade_runner.jpg",
      productId: "prime"
    },
    {
      title: "The Rings of Power (S3)",
      date: "Segera di Prime Video",
      platform: "Prime Video",
      genre: "Fantasi · Epik",
      poster: "assets/schedule/rings_of_power.jpg",
      productId: "prime"
    },
    {
      title: "The Last of Us",
      date: "Serial Populer Max",
      platform: "Max (HBO)",
      genre: "Action · Drama · Survival",
      poster: "assets/schedule/the_last_of_us.jpg",
      productId: "hbomax"
    },
    {
      title: "Study Group",
      date: "Populer di Viu",
      platform: "Viu",
      genre: "K-Drama · Action Sekolah",
      poster: "assets/schedule/study_group.jpg",
      productId: "viu"
    },
    {
      title: "Good Partner",
      date: "Rekomendasi Viu",
      platform: "Viu",
      genre: "K-Drama · Hukum",
      poster: "assets/schedule/good_partner.jpg",
      productId: "viu"
    }
  ],
  sports: [
    {
      home: "Barcelona",
      homeLogo: "assets/clubs/barcelona.png",
      away: "Manchester City",
      awayLogo: "assets/clubs/mancity.png",
      league: "UCL · Matchday 6",
      time: "Rabu, 9 Des 2026 · 03.00 WIB",
      tag: "Big Match",
      platform: "Vidio",
      productId: "vidio"
    },
    {
      home: "Arsenal",
      homeLogo: "assets/clubs/arsenal.png",
      away: "Real Madrid",
      awayLogo: "assets/clubs/realmadrid.png",
      league: "UCL · Matchday 6",
      time: "Kamis, 10 Des 2026 · 03.00 WIB",
      tag: "Big Match",
      platform: "Vidio",
      productId: "vidio"
    },
    {
      home: "Manchester United",
      homeLogo: "assets/clubs/manutd.png",
      away: "RB Leipzig",
      awayLogo: "assets/clubs/leipzig.png",
      league: "UCL · Matchday 6",
      time: "Rabu, 9 Des 2026 · 03.00 WIB",
      tag: "Live",
      platform: "Vidio",
      productId: "vidio"
    },
    {
      home: "Aston Villa",
      homeLogo: "assets/clubs/astonvilla.png",
      away: "Paris Saint-Germain",
      awayLogo: "assets/clubs/psg.png",
      league: "UCL · Matchday 6",
      time: "Rabu, 9 Des 2026 · 03.00 WIB",
      tag: "Live",
      platform: "Vidio",
      productId: "vidio"
    },
    {
      home: "Borussia Dortmund",
      homeLogo: "assets/clubs/dortmund.png",
      away: "Inter Milan",
      awayLogo: "assets/clubs/inter.png",
      league: "UCL · Matchday 6",
      time: "Kamis, 10 Des 2026 · 03.00 WIB",
      tag: "Big Match",
      platform: "Vidio",
      productId: "vidio"
    },
    {
      home: "Liverpool",
      homeLogo: "assets/clubs/liverpool.png",
      away: "FC Porto",
      awayLogo: "assets/clubs/porto.png",
      league: "UCL · Matchday 6",
      time: "Kamis, 10 Des 2026 · 03.00 WIB",
      tag: "Live",
      platform: "Vidio",
      productId: "vidio"
    }
  ]
};

window.STORE_BUNDLES = [
  {
    id: "bundle-nonton-marathon",
    badge: "Hemat Rp9.000",
    title: "Paket Marathon Drakor & Film",
    subtitle: "Netflix 1P2U (30 Hari) + Viu Antilimit (30 Hari)",
    apps: ["netflix", "viu"],
    originalPrice: 56000,
    price: 47000,
    accent: "linear-gradient(135deg, rgba(229, 9, 20, 0.25), rgba(245, 158, 11, 0.22))"
  },
  {
    id: "bundle-ai-pro",
    badge: "Hemat Rp9.000",
    title: "Paket Produktif AI",
    subtitle: "Claude AI Pro 5U (7 Hari) + ChatGPT Plus Sharing (7 Hari)",
    apps: ["claude", "chatgpt"],
    originalPrice: 81000,
    price: 72000,
    accent: "linear-gradient(135deg, rgba(217, 119, 87, 0.25), rgba(16, 163, 127, 0.25))"
  },
  {
    id: "bundle-kreator",
    badge: "Best Value",
    title: "Paket Kreator Konten",
    subtitle: "CapCut Pro Sharing 2U (30 Hari) + Canva Pro (1 Bulan)",
    apps: ["capcut", "canva"],
    originalPrice: 36000,
    price: 31000,
    accent: "linear-gradient(135deg, rgba(56, 189, 248, 0.24), rgba(139, 92, 246, 0.24))"
  }
];
