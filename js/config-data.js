/**
 * KONFIGURASI TOKO & DATA KATALOG
 * Ubah nama toko, nomor WhatsApp, gambar QRIS, daftar produk, testimoni, dll. cukup di file ini!
 */

window.STORE_CONFIG = {
  storeName: "STASY STORE",
  storeTagline: "Akun Premium & Produk Digital Bergaransi",
  storeSubtitle: "Proses cepat, harga transparan, garansi penuh, pembayaran via QRIS & e-wallet.",
  copyrightYear: "2026",
  whatsappNumber: "6285155013099", // WA Bisnis STASY STORE (085155013099)
  qrisImageUrl: "assets/qris.jpg", // Gambar QRIS asli GoPay Merchant
  qrisMerchantName: "QR STASY STORE",
  qrisNmid: "ID1024310559504",
  // Konfigurasi Supabase (Gratis Rp0) — isi Project URL & Anon/Publishable Key dari Supabase Settings -> API
  supabaseUrl: "https://ljkhhfzpezkcijihznmy.supabase.co",
  supabaseAnonKey: "sb_publishable_29vq-WBlyJ0hhHOYHInGrw_fyNnIHgL",
  adminEmail: "nvtzaaa05435@gmail.com",
  defaultMusicEmbed: "https://open.spotify.com/embed/playlist/37i9dQZF1DX4WYpdgoIcn6?utm_source=generator&theme=0",
  marqueeItems: [
    "Best seller: Netflix 4K, CapCut Pro, ChatGPT Plus & Claude AI",
    "Proses cepat 1–5 menit · Detail akun langsung dikirim via WhatsApp",
    "Pembayaran mudah via QRIS (GoPay, OVO, DANA, ShopeePay, m-Banking)",
    "Admin aktif setiap hari 08.00 – 23.00 WIB · Garansi penuh sesuai durasi"
  ],
  stats: [
    { value: "24+", label: "Produk Digital" },
    { value: "3.400+", label: "Order Sukses" },
    { value: "4.9/5", label: "Rating Pembeli" },
    { value: "100%", label: "Bergaransi" }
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
      role: "Kendala & Penggantian Akun",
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
      title: "Restock Netflix 4K & CapCut Pro",
      desc: "Stok paket 1P1U & Private sudah tersedia kembali. Yuk checkout sebelum kehabisan!",
      time: "15 menit lalu",
      unread: true
    },
    {
      id: "n2",
      title: "Promo Bundling AI Tools",
      desc: "ChatGPT Plus + Claude Pro tersedia paket bulanan dengan harga spesial.",
      time: "2 jam lalu",
      unread: true
    },
    {
      id: "n3",
      title: "Pembayaran QRIS Aktif 24 Jam",
      desc: "Scan QRIS mendukung semua e-wallet & mobile banking tanpa biaya tambahan.",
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

/**
 * Daftar Produk Katalog
 * iconKey: digunakan untuk render badge ikon SVG minimalis pada kartu produk
 * gradient: warna latar tile produk yang clean & modern
 */
window.STORE_PRODUCTS = [
  {
    id: "netflix",
    name: "Netflix Premium 4K",
    category: "Streaming",
    sold: 412,
    bestSeller: true,
    iconText: "N",
    brandColor: "#E50914",
    gradient: "linear-gradient(135deg, #18181B 0%, #3F0A0D 100%)",
    description: "Streaming film & serial kualitas Ultra HD 4K HDR tanpa iklan. Akun resmi dari admin, garansi penuh selama masa aktif.",
    noteHint: "Tulis tipe perangkat (HP / TV / Laptop)",
    packages: [
      { id: "nf-1p2u-1m", group: "Sharing", label: "1P2U · 1 Bulan", price: 19000, stock: 18 },
      { id: "nf-1p1u-7d", group: "1P1U", label: "1P1U · 7 Hari", price: 12000, stock: 9 },
      { id: "nf-1p1u-1m", group: "1P1U", label: "1P1U · 1 Bulan", price: 32000, stock: 14 },
      { id: "nf-semi-1m", group: "Semi Private", label: "Semi Private · 1 Bulan", price: 45000, stock: 6 },
      { id: "nf-priv-1m", group: "Private", label: "Private Account · 1 Bulan", price: 145000, stock: 3 }
    ]
  },
  {
    id: "capcut",
    name: "CapCut Pro",
    category: "Editing",
    sold: 328,
    bestSeller: true,
    iconText: "CC",
    brandColor: "#0F172A",
    gradient: "linear-gradient(135deg, #0F172A 0%, #334155 100%)",
    description: "Buka semua efek Pro, auto-caption tanpa batas, export 4K 60fps tanpa watermark. Support iOS, Android, PC & Mac.",
    noteHint: "Opsional: perangkat yang digunakan",
    packages: [
      { id: "cc-sh-7d", group: "Sharing", label: "Sharing · 7 Hari", price: 7000, stock: 22 },
      { id: "cc-sh-1m", group: "Sharing", label: "Sharing · 1 Bulan", price: 18000, stock: 15 },
      { id: "cc-pr-1m", group: "Private", label: "Private · 1 Bulan", price: 49000, stock: 7 },
      { id: "cc-pr-1y", group: "Private", label: "Private · 1 Tahun", price: 295000, stock: 0 }
    ]
  },
  {
    id: "claude",
    name: "Claude AI Pro",
    category: "AI & Kerja",
    sold: 245,
    bestSeller: true,
    iconText: "AI",
    brandColor: "#D97757",
    gradient: "linear-gradient(135deg, #432818 0%, #B85D3B 100%)",
    description: "Akses model Claude terbaru untuk coding, penulisan panjang, riset dokumen, dan analisis data dengan limit lebih tinggi.",
    noteHint: "Opsional: email pribadi (untuk paket Private)",
    packages: [
      { id: "cl-sh-7d", group: "Sharing", label: "Sharing · 7 Hari", price: 22000, stock: 10 },
      { id: "cl-sh-1m", group: "Sharing", label: "Sharing · 1 Bulan", price: 65000, stock: 8 },
      { id: "cl-pr-1m", group: "Private", label: "Private · 1 Bulan", price: 325000, stock: 4 }
    ]
  },
  {
    id: "chatgpt",
    name: "ChatGPT Plus",
    category: "AI & Kerja",
    sold: 219,
    bestSeller: false,
    iconText: "GPT",
    brandColor: "#10A37F",
    gradient: "linear-gradient(135deg, #064E3B 0%, #10A37F 100%)",
    description: "Akses cepat model GPT terbaru, analisis file, generate gambar, dan browsing web real-time untuk produktivitas harian.",
    noteHint: "Opsional: catatan order",
    packages: [
      { id: "gpt-sh-7d", group: "Sharing", label: "Sharing · 7 Hari", price: 18000, stock: 16 },
      { id: "gpt-sh-1m", group: "Sharing", label: "Sharing · 1 Bulan", price: 52000, stock: 11 },
      { id: "gpt-team-1m", group: "Invite Email", label: "Team Invite · 1 Bulan", price: 95000, stock: 5 },
      { id: "gpt-pr-1m", group: "Private", label: "Private · 1 Bulan", price: 315000, stock: 2 }
    ]
  },
  {
    id: "canva",
    name: "Canva Pro",
    category: "Editing",
    sold: 194,
    bestSeller: false,
    iconText: "Cv",
    brandColor: "#00C4CC",
    gradient: "linear-gradient(135deg, #2563EB 0%, #06B6D4 100%)",
    description: "Akses jutaan template premium, hapus background 1-klik, Magic Resize, dan Brand Kit langsung ke email Canva milikmu.",
    noteHint: "Wajib isi email akun Canva kamu",
    packages: [
      { id: "cv-1m", group: "Invite Email", label: "Invite · 1 Bulan", price: 5000, stock: 50 },
      { id: "cv-3m", group: "Invite Email", label: "Invite · 3 Bulan", price: 12000, stock: 35 },
      { id: "cv-1y", group: "Invite Email", label: "Invite · 1 Tahun", price: 29000, stock: 20 }
    ]
  },
  {
    id: "spotify",
    name: "Spotify Premium",
    category: "Musik",
    sold: 176,
    bestSeller: false,
    iconText: "SP",
    brandColor: "#1DB954",
    gradient: "linear-gradient(135deg, #052E16 0%, #16A34A 100%)",
    description: "Dengarkan musik & podcast tanpa iklan, kualitas audio tinggi, skip sepuasnya, dan download offline.",
    noteHint: "Tulis email Spotify (untuk Famplan)",
    packages: [
      { id: "sp-fam-1m", group: "Famplan", label: "Famplan · 1 Bulan", price: 17000, stock: 14 },
      { id: "sp-ind-1m", group: "Individual", label: "Indplan · 1 Bulan", price: 29000, stock: 9 },
      { id: "sp-ind-3m", group: "Individual", label: "Indplan · 3 Bulan", price: 78000, stock: 4 }
    ]
  },
  {
    id: "youtube",
    name: "YouTube Premium",
    category: "Streaming",
    sold: 162,
    bestSeller: false,
    iconText: "YT",
    brandColor: "#FF0000",
    gradient: "linear-gradient(135deg, #7F1D1D 0%, #DC2626 100%)",
    description: "Nonton YouTube tanpa iklan, background play, download video, sudah termasuk akses penuh YouTube Music Premium.",
    noteHint: "Wajib tulis email Gmail aktif",
    packages: [
      { id: "yt-fam-1m", group: "Famplan", label: "Invite Family · 1 Bulan", price: 9000, stock: 25 },
      { id: "yt-ind-1m", group: "Individual", label: "Individual · 1 Bulan", price: 22000, stock: 11 },
      { id: "yt-ind-3m", group: "Individual", label: "Individual · 3 Bulan", price: 59000, stock: 5 }
    ]
  },
  {
    id: "disney",
    name: "Disney+ Hotstar",
    category: "Streaming",
    sold: 131,
    bestSeller: false,
    iconText: "D+",
    brandColor: "#1D4ED8",
    gradient: "linear-gradient(135deg, #0F172A 0%, #1D4ED8 100%)",
    description: "Tonton Marvel, Pixar, Star Wars, drama Korea eksklusif, dan film box office dengan subtitle Indonesia.",
    noteHint: "Login via OTP dari admin",
    packages: [
      { id: "ds-sh-1m", group: "Sharing", label: "Sharing 6U · 1 Bulan", price: 24000, stock: 10 },
      { id: "ds-semi-1m", group: "Semi Private", label: "Sharing 3U · 1 Bulan", price: 39000, stock: 6 },
      { id: "ds-pr-1m", group: "Private", label: "Private · 1 Bulan", price: 115000, stock: 2 }
    ]
  },
  {
    id: "applemusic",
    name: "Apple Music",
    category: "Musik",
    sold: 98,
    bestSeller: false,
    iconText: "AM",
    brandColor: "#FA243C",
    gradient: "linear-gradient(135deg, #9F1239 0%, #FB7185 100%)",
    description: "Audio Lossless & Spatial Audio Dolby Atmos dengan lirik sinkron real-time. Support iPhone, Android, dan Mac.",
    noteHint: "Tulis Apple ID (untuk Invite Family)",
    packages: [
      { id: "am-fam-1m", group: "Invite Family", label: "Family · 1 Bulan", price: 14000, stock: 12 },
      { id: "am-fam-3m", group: "Invite Family", label: "Family · 3 Bulan", price: 38000, stock: 6 }
    ]
  },
  {
    id: "gemini",
    name: "Gemini AI Pro",
    category: "AI & Kerja",
    sold: 94,
    bestSeller: false,
    iconText: "Gm",
    brandColor: "#4F46E5",
    gradient: "linear-gradient(135deg, #312E81 0%, #6366F1 100%)",
    description: "Akses Gemini Advanced + penyimpanan Google One 2TB untuk riset, produktivitas Google Docs, dan analisis multimodal.",
    noteHint: "Tulis email Gmail aktif",
    packages: [
      { id: "gm-1m", group: "Invite", label: "Pro · 1 Bulan", price: 39000, stock: 0 },
      { id: "gm-pr-1m", group: "Private", label: "Private · 1 Bulan", price: 115000, stock: 0 }
    ]
  },
  {
    id: "prime",
    name: "Prime Video",
    category: "Streaming",
    sold: 87,
    bestSeller: false,
    iconText: "PV",
    brandColor: "#00A8E1",
    gradient: "linear-gradient(135deg, #0C4A6E 0%, #0284C7 100%)",
    description: "Streaming Amazon Originals populer, film lokal & internasional dengan kualitas Full HD hingga 4K.",
    noteHint: "Opsional: perangkat yang digunakan",
    packages: [
      { id: "pv-sh-1m", group: "Sharing", label: "Sharing · 1 Bulan", price: 11000, stock: 18 },
      { id: "pv-pr-1m", group: "Private", label: "Private · 1 Bulan", price: 28000, stock: 8 }
    ]
  },
  {
    id: "vidio",
    name: "Vidio Platinum & Diamond",
    category: "Streaming",
    sold: 82,
    bestSeller: false,
    iconText: "VD",
    brandColor: "#E11D48",
    gradient: "linear-gradient(135deg, #881337 0%, #F43F5E 100%)",
    description: "Nonton Liga Inggris (EPL), UCL, BRI Liga 1, dan Vidio Original Series tanpa iklan.",
    noteHint: "Pilih HP Only atau All Device",
    packages: [
      { id: "vd-plat-1m", group: "Platinum", label: "Platinum All Device · 1 Bulan", price: 26000, stock: 12 },
      { id: "vd-dia-hp", group: "Diamond EPL", label: "Diamond Mobile · 1 Bulan", price: 48000, stock: 9 },
      { id: "vd-dia-all", group: "Diamond EPL", label: "Diamond All Device · 1 Bulan", price: 89000, stock: 5 }
    ]
  },
  {
    id: "hbomax",
    name: "Max (HBO)",
    category: "Streaming",
    sold: 76,
    bestSeller: false,
    iconText: "MAX",
    brandColor: "#1E40AF",
    gradient: "linear-gradient(135deg, #172554 0%, #2563EB 100%)",
    description: "Rumahnya serial HBO Originals, film Warner Bros, Harry Potter, dan DC Universe kualitas tajam.",
    noteHint: "Opsional: perangkat",
    packages: [
      { id: "max-sh-1m", group: "Sharing", label: "Standard Sharing · 1 Bulan", price: 22000, stock: 10 },
      { id: "max-ult-1m", group: "Ultimate 4K", label: "Ultimate 4K · 1 Bulan", price: 34000, stock: 7 }
    ]
  },
  {
    id: "viu",
    name: "Viu Premium",
    category: "Streaming",
    sold: 74,
    bestSeller: false,
    iconText: "VIU",
    brandColor: "#F59E0B",
    gradient: "linear-gradient(135deg, #78350F 0%, #F59E0B 100%)",
    description: "Koleksi drama Korea, variety show, dan drama Asia lengkap tanpa iklan + download episode.",
    noteHint: "Akun siap pakai dari admin",
    packages: [
      { id: "viu-1m", group: "Private", label: "Private · 1 Bulan", price: 10000, stock: 24 },
      { id: "viu-3m", group: "Private", label: "Private · 3 Bulan", price: 22000, stock: 15 },
      { id: "viu-1y", group: "Private", label: "Private · 1 Tahun", price: 45000, stock: 8 }
    ]
  },
  {
    id: "duolingo",
    name: "Duolingo Super",
    category: "Belajar",
    sold: 69,
    bestSeller: false,
    iconText: "DUO",
    brandColor: "#58CC02",
    gradient: "linear-gradient(135deg, #14532D 0%, #22C55E 100%)",
    description: "Belajar bahasa asing dengan nyawa tak terbatas, tanpa iklan, dan latihan review kesalahan pribadi.",
    noteHint: "Wajib tulis username/email Duolingo",
    packages: [
      { id: "duo-1m", group: "Invite Family", label: "Super · 1 Bulan", price: 15000, stock: 16 },
      { id: "duo-3m", group: "Invite Family", label: "Super · 3 Bulan", price: 39000, stock: 9 },
      { id: "duo-1y", group: "Invite Family", label: "Super · 1 Tahun", price: 119000, stock: 4 }
    ]
  },
  {
    id: "grammarly",
    name: "Grammarly Premium",
    category: "Belajar",
    sold: 63,
    bestSeller: false,
    iconText: "Gr",
    brandColor: "#15C39A",
    gradient: "linear-gradient(135deg, #065F46 0%, #10B981 100%)",
    description: "Cek grammar bahasa Inggris, saran gaya penulisan akademis/bisnis, dan cek plagiarisme otomatis.",
    noteHint: "Cocok untuk skripsi, jurnal & kerja",
    packages: [
      { id: "gr-sh-1m", group: "Sharing", label: "Sharing · 1 Bulan", price: 18000, stock: 14 },
      { id: "gr-sh-3m", group: "Sharing", label: "Sharing · 3 Bulan", price: 45000, stock: 8 },
      { id: "gr-pr-1m", group: "Private", label: "Private · 1 Bulan", price: 85000, stock: 3 }
    ]
  },
  {
    id: "perplexity",
    name: "Perplexity AI Pro",
    category: "AI & Kerja",
    sold: 58,
    bestSeller: false,
    iconText: "Px",
    brandColor: "#0EA5E9",
    gradient: "linear-gradient(135deg, #0F172A 0%, #0EA5E9 100%)",
    description: "Mesin riset AI dengan sitasi sumber akurat, upload PDF tanpa batas, dan pilihan model AI terdepan.",
    noteHint: "Tersedia sharing & private",
    packages: [
      { id: "px-sh-1m", group: "Sharing", label: "Sharing · 1 Bulan", price: 32000, stock: 11 },
      { id: "px-pr-1y", group: "Private", label: "Private · 1 Tahun", price: 195000, stock: 5 }
    ]
  },
  {
    id: "figma",
    name: "Figma Professional",
    category: "Editing",
    sold: 51,
    bestSeller: false,
    iconText: "Fg",
    brandColor: "#7C3AED",
    gradient: "linear-gradient(135deg, #4C1D95 0%, #8B5CF6 100%)",
    description: "Unlimited project files, team libraries, Dev Mode, dan fitur kolaborasi penuh untuk UI/UX designer.",
    noteHint: "Wajib tulis email akun Figma",
    packages: [
      { id: "fg-edu-1y", group: "Upgrade Akun", label: "Pro Plan · 1 Tahun", price: 65000, stock: 9 },
      { id: "fg-edu-2y", group: "Upgrade Akun", label: "Pro Plan · 2 Tahun", price: 110000, stock: 4 }
    ]
  },
  {
    id: "ms365",
    name: "Microsoft 365",
    category: "AI & Kerja",
    sold: 47,
    bestSeller: false,
    iconText: "365",
    brandColor: "#EA580C",
    gradient: "linear-gradient(135deg, #9A3412 0%, #F97316 100%)",
    description: "Lisensi Word, Excel, PowerPoint, Outlook original + 1TB OneDrive Cloud Storage untuk Windows, Mac, dan HP.",
    noteHint: "Tulis email Microsoft aktif",
    packages: [
      { id: "ms-1m", group: "Invite Family", label: "Invite · 1 Bulan", price: 15000, stock: 12 },
      { id: "ms-1y", group: "Invite Family", label: "Invite · 1 Tahun", price: 115000, stock: 6 }
    ]
  },
  {
    id: "wetv",
    name: "WeTV VIP",
    category: "Streaming",
    sold: 44,
    bestSeller: false,
    iconText: "We",
    brandColor: "#2563EB",
    gradient: "linear-gradient(135deg, #1E3A8A 0%, #3B82F6 100%)",
    description: "Nonton drama China, anime, dan serial lokal VIP lebih cepat tanpa iklan dengan kualitas 1080p.",
    noteHint: "Akun dari admin",
    packages: [
      { id: "wt-sh-1m", group: "Sharing", label: "Sharing · 1 Bulan", price: 12000, stock: 14 },
      { id: "wt-pr-1m", group: "Private", label: "Private · 1 Bulan", price: 29000, stock: 6 }
    ]
  },
  {
    id: "zoom",
    name: "Zoom Pro Meeting",
    category: "AI & Kerja",
    sold: 39,
    bestSeller: false,
    iconText: "ZM",
    brandColor: "#2D8CFF",
    gradient: "linear-gradient(135deg, #1D4ED8 0%, #38BDF8 100%)",
    description: "Meeting hingga 100 peserta tanpa batas 40 menit, fitur cloud recording, dan breakout rooms.",
    noteHint: "Tulis tanggal pemakaian untuk paket harian",
    packages: [
      { id: "zm-1d", group: "Sewa Harian", label: "100 Peserta · 1 Hari", price: 15000, stock: 0 },
      { id: "zm-1m", group: "Bulanan", label: "100 Peserta · 1 Bulan", price: 110000, stock: 0 }
    ]
  },
  {
    id: "ilovepdf",
    name: "iLovePDF Premium",
    category: "Belajar",
    sold: 36,
    bestSeller: false,
    iconText: "PDF",
    brandColor: "#DC2626",
    gradient: "linear-gradient(135deg, #7F1D1D 0%, #EF4444 100%)",
    description: "Gabung, kompres, convert, OCR, dan tanda tangan PDF tanpa batas ukuran file & bebas iklan.",
    noteHint: "Cocok untuk mahasiswa & perkantoran",
    packages: [
      { id: "pdf-1m", group: "Sharing", label: "Sharing · 1 Bulan", price: 12000, stock: 16 },
      { id: "pdf-1y", group: "Sharing", label: "Sharing · 1 Tahun", price: 69000, stock: 7 }
    ]
  },
  {
    id: "picsart",
    name: "PicsArt Gold",
    category: "Editing",
    sold: 33,
    bestSeller: false,
    iconText: "PA",
    brandColor: "#C026D3",
    gradient: "linear-gradient(135deg, #701A75 0%, #D946EF 100%)",
    description: "Edit foto & kolase kreatif dengan semua stiker Gold, filter AI, font premium, dan remove object.",
    noteHint: "Support Android & iOS",
    packages: [
      { id: "pa-1m", group: "Sharing", label: "Sharing · 1 Bulan", price: 11000, stock: 15 },
      { id: "pa-pr-1m", group: "Private", label: "Private · 1 Bulan", price: 24000, stock: 6 }
    ]
  },
  {
    id: "crunchyroll",
    name: "Crunchyroll Mega Fan",
    category: "Streaming",
    sold: 29,
    bestSeller: false,
    iconText: "CR",
    brandColor: "#F97316",
    gradient: "linear-gradient(135deg, #9A3412 0%, #FB923C 100%)",
    description: "Streaming anime simulcast terbaru langsung setelah tayang di Jepang, kualitas HD tanpa iklan.",
    noteHint: "Akun siap login",
    packages: [
      { id: "cr-1m", group: "Sharing", label: "Sharing · 1 Bulan", price: 15000, stock: 10 },
      { id: "cr-pr-1m", group: "Private", label: "Private · 1 Bulan", price: 42000, stock: 0 }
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
    id: "bundle-nonton-musik",
    badge: "Hemat Rp10.000",
    title: "Paket Nonton + Musik",
    subtitle: "Netflix 4K (1P1U) + Spotify Famplan · 1 Bulan",
    apps: ["netflix", "spotify"],
    originalPrice: 49000,
    price: 39000,
    accent: "linear-gradient(135deg, rgba(229, 9, 20, 0.25), rgba(29, 185, 84, 0.22))"
  },
  {
    id: "bundle-ai-pro",
    badge: "Hemat Rp18.000",
    title: "Paket Produktif AI",
    subtitle: "ChatGPT Plus + Claude AI Pro (Sharing) · 1 Bulan",
    apps: ["chatgpt", "claude"],
    originalPrice: 117000,
    price: 99000,
    accent: "linear-gradient(135deg, rgba(16, 163, 127, 0.25), rgba(217, 119, 87, 0.25))"
  },
  {
    id: "bundle-kreator",
    badge: "Best Value",
    title: "Paket Kreator Konten",
    subtitle: "CapCut Pro (Sharing) + Canva Pro (Invite) · 1 Bulan",
    apps: ["capcut", "canva"],
    originalPrice: 23000,
    price: 19000,
    accent: "linear-gradient(135deg, rgba(56, 189, 248, 0.24), rgba(139, 92, 246, 0.24))"
  }
];
