# NidarShop Landing Page

Landing page profesional untuk toko game NidarShop di Itemku.

## Stack
- **React 18** + **Vite 5**
- **Tailwind CSS 3** (utility-first styling)
- **Framer Motion** (animasi premium)
- **Lucide React** (icons)
- **Plus Jakarta Sans** (Google Fonts)

## Struktur File
```
NidarShop/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx
    ├── index.css
    └── App.jsx          ← Semua komponen & data di sini
```

## Setup & Jalankan

```bash
# 1. Install dependencies
npm install

# 2. Jalankan development server
npm run dev

# 3. Build untuk production
npm run build
```

## Kustomisasi Data Produk

Semua data produk ada di bagian atas `src/App.jsx` dalam bentuk array of objects:

```js
const ROBLOX_PRODUCTS = [ ... ]   // Produk Roblox
const ML_PRODUCTS = [ ... ]       // Mobile Legends
const OTHER_GAMES = [ ... ]       // Game lain (placeholder)
```

Cukup edit nilai di dalam array untuk mengubah nama produk, deskripsi, harga, badge, dll.

## Kustomisasi Link Itemku

Cari semua `href: "https://itemku.com"` di `App.jsx` dan ganti dengan link toko Itemku kamu yang sebenarnya.

## Kustomisasi Kontak

Di komponen `Footer`, cari dan ganti:
- `https://wa.me/62xxx` → nomor WhatsApp kamu
- `@nidarshop` → username Instagram kamu

## Fitur
- ✅ Navbar sticky dengan glassmorphism effect
- ✅ Hero section dengan parallax & animasi
- ✅ Katalog produk: Roblox, ML, Game lain
- ✅ Kartu produk dengan hover effects
- ✅ Seksi keunggulan (4 poin USP)
- ✅ Panduan cara order 4 langkah
- ✅ Footer dengan sosmed links
- ✅ Fully responsive (mobile-first)
- ✅ Dark mode by design
- ✅ Zero backend — semua data hardcoded
