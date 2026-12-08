# APLIKITA — Digital Subscription & Premium Apps Storefront

Web storefront modern minimalis untuk produk digital & akun premium (Netflix, CapCut, Claude AI, ChatGPT, Canva, Spotify, Vidio, dll.) dengan checkout **QRIS Statis** & **WhatsApp Business**.

## Cara Ubah Data Toko
Cukup edit 1 file: `js/config-data.js`:
- **Nama toko, nomor WA Bisnis, QRIS**: ubah di `window.STORE_CONFIG`
- **Daftar produk, paket, harga & stok**: ubah di `window.STORE_PRODUCTS`
- **Jadwal tayang Film/Serial & Bola**: ubah di `window.STORE_SCHEDULE`
- **Testimoni, Tutorial, Leaderboard**: ubah di bagian bawah file yang sama

## Hosting Gratis 24/7 (GitHub Pages)
1. Buka repository ini di GitHub → **Settings** → **Pages**.
2. Pada **Build and deployment → Source**, pilih **Deploy from a branch**.
3. Pilih branch `main` dan folder `/ (root)` lalu klik **Save**.
4. Dalam ±1 menit, website langsung online 24/7 di `https://<username>.github.io/<nama-repo>/`.
