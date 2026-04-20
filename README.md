# NidarShop Landing Page

Landing page profesional toko nidarshop di Itemku.

## Stack
- **React 18** + **Vite 5**
- **Tailwind CSS 3** (utility-first styling)
- **Framer Motion** (animasi premium)
- **Lucide React** (icons)
- **Plus Jakarta Sans** (Google Fonts)

## Struktur File
```
nidarshop/
NIDARSHOP/
├── node_modules/
├── public/                 
│   └── images/             
│       ├── dm-ml.png     
│       └── logo-akun.png
│       ├──logo-epep.png     
│       └── logo-genshin.png
│       ├── logo-joki.png     
│       └── logo-limited.png
│       ├──logo-ml.png     
│       └── logo-roblox.png
│       ├── logo-robux.png     
│       └── logo-time.png
│       ├──logo-valo.png     
│       └── nidarshop.png
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── style.css
├── index.html
└── ...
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
