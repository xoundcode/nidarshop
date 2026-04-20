import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
  Zap, Shield, Tag, ChevronRight, Star, Instagram,
  Twitter, MessageCircle, Menu, X, ArrowRight,
  Gamepad2, Sword, Trophy, Diamond, Crown, Users,
  CheckCircle, Clock, Headphones, ShoppingCart,
  Sparkles, TrendingUp, Gift, ExternalLink
} from "lucide-react";

// ─── DATA ───────────────────────────────────────────────────────────────────
const NAV_LINKS = [
  { label: "Beranda", href: "#hero" },
  { label: "Produk", href: "#products" },
  { label: "Keunggulan", href: "#features" },
  { label: "Cara Order", href: "#how-to" },
];

const ROBLOX_PRODUCTS = [
  {
    id: 1,
    title: "Robux",
    desc: "Isi Robux akun kamu dengan harga termurah. Proses otomatis, instan & aman.",
    icon: "/images/logo-robux.png",
    badge: "TERLARIS",
    badgeColor: "from-yellow-400 to-orange-400",
    tags: ["400 Robux", "800 Robux", "1700 Robux", "4500 Robux"],
    accentColor: "#FF6B35",
    href: "https://www.itemku.com/dagangan/roblox-100-robux-nidarshop/2312928",
  },
  {
    id: 2,
    title: "Limited Item",
    desc: "Koleksi item Limited & Godly langka untuk tampil keren di Roblox.",
    icon: "/images/logo-limited.png",
    badge: "LIMITED",
    badgeColor: "from-green-400 to-teal-400",
    tags: ["Godly", "Ancient", "Legendary", "Unique"],
    accentColor: "#55f76b",
    comingSoon: true,
  },
  {
    id: 3,
    title: "Joki Blox Fruits",
    desc: "Joki level, race, & fruit awakening oleh player berpengalaman.",
    icon: "/images/logo-joki.png",
    badge: "POPULER",
    badgeColor: "from-blue-400 to-teal-400",
    tags: ["Race V4", "Awakening", "Max Level", "Raid"],
    accentColor: "#105fb9",
    comingSoon: true,
  },
];

const ML_PRODUCTS = [
  {
    id: 4,
    title: "Akun Mobile Legends",
    desc: "Akun ML dengan berbagai hero, skin, & rank. Siap pakai, aman & bergaransi.",
    icon: "/images/logo-akun.png",
    badge: "GARANSI",
    badgeColor: "from-purple-400 to-indigo-400",
    tags: ["Akun Epic", "Akun Legend", "Akun Mythic", "Akun Mythical Glory"],
    accentColor: "#e20ee9",
    href: "https://www.itemku.com/dagangan/mobile-legends-akun-siap-ranked-level-8-nidarshop/3653425",
  },
  {
    id: 5,
    title: "Diamond",
    desc: "Top up Diamond ML dengan harga termurah. Proses cepat, aman & bergaransi.",
    icon: "/images/dm-ml.png",
    badge: "GARANSI",
    badgeColor: "from-blue-400 to-sky-300",
    tags: ["Epic", "Legend", "Mythic", "Mythical Glory"],
    accentColor: "#0b69f5",
    comingSoon: true,
  },
];

const OTHER_GAMES = [
  {
    id: 6,
    title: "Free Fire",
    desc: "Top Up Diamond FF & Joki rank Arena dengan aman.",
    icon: "/images/logo-epep.png",
    badge: "SEGERA",
    badgeColor: "from-red-400 to-orange-400",
    accentColor: "#ef9f44",
    comingSoon: true,
  },
  {
    id: 7,
    title: "Genshin Impact",
    desc: "Genesis Crystal, Primogems, & layanan resin farming.",
    icon: "images/logo-genshin.png",
    badge: "SEGERA",
    badgeColor: "from-sky-400 to-indigo-400",
    accentColor: "#6366F1",
    comingSoon: true,
  },
  {
    id: 8,
    title: "Valorant",
    desc: "VP top up & boosting rank Iron hingga Radiant.",
    icon: "images/logo-valo.png",
    badge: "SEGERA",
    badgeColor: "from-pink-400 to-rose-400",
    accentColor: "#EC4899",
    comingSoon: true,
  },
];

const FEATURES = [
  {
    icon: Zap,
    title: "Proses Kilat",
    desc: "Transaksi diproses dalam hitungan menit. Tidak perlu menunggu lama.",
    color: "#F59E0B",
    glow: "shadow-yellow-500/20",
  },
  {
    icon: Shield,
    title: "100% Aman",
    desc: "Terdaftar resmi di Itemku. Transaksi terlindungi & bergaransi.",
    color: "#10B981",
    glow: "shadow-green-500/20",
  },
  {
    icon: Tag,
    title: "Harga Termurah",
    desc: "Harga kompetitif tanpa biaya tersembunyi. Lebih hemat, lebih untung.",
    color: "#3B82F6",
    glow: "shadow-blue-500/20",
  },
  {
    icon: Headphones,
    title: "Support 24/7",
    desc: "CS siap membantu kapan saja via WhatsApp & DM Instagram.",
    color: "#A855F7",
    glow: "shadow-purple-500/20",
  },
];

const HOW_TO_STEPS = [
  {
    step: "01",
    title: "Pilih Produk",
    desc: "Kunjungi toko NidarShop di Itemku dan pilih layanan yang kamu butuhkan.",
    icon: ShoppingCart,
    color: "#3B82F6",
  },
  {
    step: "02",
    title: "Isi Data",
    desc: "Masukkan ID Game, server, dan detail pesanan sesuai form yang tersedia.",
    icon: Users,
    color: "#A855F7",
  },
  {
    step: "03",
    title: "Bayar",
    desc: "Pilih metode pembayaran favoritmu. Tersedia transfer bank, e-wallet & QRIS.",
    icon: Diamond,
    color: "#10B981",
  },
  {
    step: "04",
    title: "Selesai!",
    desc: "Pesanan diproses otomatis. Item/diamond langsung masuk ke akunmu.",
    icon: CheckCircle,
    color: "#F59E0B",
  },
];

// ─── COMPONENTS ─────────────────────────────────────────────────────────────

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#080C14]/90 backdrop-blur-xl border-b border-white/5 shadow-2xl shadow-black/50"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2.5 group">
            <div className="relative w-9 h-9">
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 blur-sm opacity-70 group-hover:opacity-100 transition-opacity" />
              <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
                <img src="/images/nidarshop.png" alt="Logo" className="w-full h-full object-cover" />
              </div>
            </div>
            <span className="font-black text-xl tracking-tight bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent">
              Nidar<span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">Shop</span>
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-white/60 hover:text-white rounded-lg hover:bg-white/5 transition-all duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://www.itemku.com/t/nidarshop?from=productdetail"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white text-sm font-semibold hover:from-blue-500 hover:to-violet-500 transition-all duration-300 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40"
            >
              <ShoppingCart className="w-4 h-4" />
              Beli Sekarang
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-all"
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#080C14]/95 backdrop-blur-xl border-t border-white/5"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="px-4 py-3 text-sm font-medium text-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-all"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="https://itemku.com"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white text-sm font-semibold"
              >
                <ShoppingCart className="w-4 h-4" />
                Beli Sekarang di Itemku
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="hero" ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[#080C14]" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djZoNnYtNmgtNnptNiA2djZoNnYtNmgtNnptLTEyIDBoNnY2aC02di02em0tNiAwaDZ2NmgtNnYtNnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-40" />

      {/* Glowing Orbs */}
      <motion.div style={{ y }} className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-violet-600/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl" />
      </motion.div>

      <motion.div style={{ opacity }} className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 backdrop-blur-sm text-blue-300 text-sm font-medium mb-6"
        >
          <Sparkles className="w-4 h-4" />
          Terpercaya di Itemku sejak 2023
          <Sparkles className="w-4 h-4" />
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight mb-6"
        >
          <span className="text-white">Top Up & Joki</span>
          <br />
          <span className="bg-gradient-to-r from-blue-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
            Game Terpercaya
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-white/50 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Layanan top up & boosting game terbaik — Roblox, Mobile Legends, dan banyak lagi.
          Proses instan, harga terjangkau, 100% aman & bergaransi.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#products"
            className="group w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 text-white font-bold text-base hover:from-blue-500 hover:to-violet-500 transition-all duration-300 shadow-2xl shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-[1.02]"
          >
            <Gamepad2 className="w-5 h-5" />
            Lihat Semua Produk
            <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </a>
          <a
            href="https://www.itemku.com/t/nidarshop?from=productdetail"
            target="_blank"
            rel="noopener noreferrer"
            className="group w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm text-white font-semibold text-base hover:bg-white/10 hover:border-white/20 transition-all duration-300"
          >
            <ExternalLink className="w-4 h-4" />
            Kunjungi Toko Kami
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-16 grid grid-cols-3 gap-4 sm:gap-8 max-w-lg mx-auto"
        >
          {[
            { value: "5+", label: "Transaksi" },
            { value: "5.0★", label: "Rating Itemku" },
            { value: "24/7", label: "Support" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-white/40 text-xs sm:text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/30 text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-0.5 h-8 bg-gradient-to-b from-white/30 to-transparent rounded-full"
        />
      </motion.div>
    </section>
  );
}

function ProductCard({ product, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6, transition: { duration: 0.3 } }}
      className="group relative rounded-2xl border border-white/[0.07] bg-white/[0.03] backdrop-blur-sm overflow-hidden cursor-pointer"
    >
      {/* Hover glow border */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ boxShadow: `inset 0 0 0 1px ${product.accentColor}40` }}
      />

      {/* Top glow */}
      <div
        className="absolute -top-12 left-1/2 -translate-x-1/2 w-32 h-32 rounded-full blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500"
        style={{ background: product.accentColor }}
      />

      <div className="relative p-6">
        {/* Badge */}
        <div className="flex items-start justify-between mb-5">
          <div className="w-10 h-10 flex-shrink-0">
      <img 
          src={product.icon} 
          alt={product.title} 
          className="w-full h-full object-contain drop-shadow-lg" 
          />
          </div>
          <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold text-white bg-gradient-to-r ${product.badgeColor}`}>
            {product.badge}
          </span>
        </div>

        <h3 className="text-white font-bold text-lg mb-2">{product.title}</h3>
        <p className="text-white/45 text-sm leading-relaxed mb-5">{product.desc}</p>

        {/* Tags */}
        {product.tags && (
          <div className="flex flex-wrap gap-2 mb-5">
            {product.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-lg text-[11px] font-medium border border-white/10 text-white/50 bg-white/5"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* CTA */}
        {!product.comingSoon ? (
          <a
            href={product.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group/btn flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-semibold transition-all duration-300"
            style={{
              background: `${product.accentColor}15`,
              border: `1px solid ${product.accentColor}30`,
              color: product.accentColor,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = `${product.accentColor}25`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = `${product.accentColor}15`;
            }}
          >
            Pesan Sekarang
            <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
          </a>
        ) : (
          <div className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-semibold border border-white/10 text-white/30">
            <Clock className="w-3.5 h-3.5" />
            Segera Hadir
          </div>
        )}
      </div>
    </motion.div>
  );
}

function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-3 mb-3">
      <div className="h-px flex-1 max-w-8 bg-white/20" />
      <span className="text-blue-400 text-xs font-bold tracking-widest uppercase">{children}</span>
      <div className="h-px flex-1 bg-white/20" />
    </div>
  );
}

function ProductsSection() {
  return (
    <section id="products" className="py-24 sm:py-32 relative">
      <div className="absolute inset-0 bg-[#080C14]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <SectionLabel>Katalog Produk</SectionLabel>
          <h2 className="text-3xl sm:text-5xl font-black text-white mt-2 mb-4">
            Semua yang Kamu{" "}
            <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
              Butuhkan
            </span>
          </h2>
          <p className="text-white/40 text-base sm:text-lg max-w-xl mx-auto">
            Layanan top up & boosting untuk berbagai game populer dengan jaminan keamanan & kecepatan.
          </p>
        </motion.div>

        {/* Roblox */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="w-10 h-10 rounded-xl overflow-hidden bg-white/5 flex items-center justify-center p-1">
              <img src="/images/logo-roblox.png" alt="Roblox" className="w-full h-full object-contain" />
            </div>
            <div>
              <h3 className="text-white font-black text-xl">Roblox</h3>
              <p className="text-white/40 text-sm">Robux, Items & Joki</p>
            </div>
            <div className="ml-auto h-px flex-1 max-w-xs bg-gradient-to-r from-red-500/30 to-transparent" />
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ROBLOX_PRODUCTS.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </div>

        {/* Mobile Legends */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="w-10 h-10 rounded-xl overflow-hidden bg-white/5 flex items-center justify-center p-1">
              <img src="/images/logo-ml.png" alt="Mobile Legends" className="w-full h-full object-contain" />
            </div>
            <div>
              <h3 className="text-white font-black text-xl">Mobile Legends</h3>
              <p className="text-white/40 text-sm">Diamond & Joki Rank</p>
            </div>
            <div className="ml-auto h-px flex-1 max-w-xs bg-gradient-to-r from-blue-500/30 to-transparent" />
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {ML_PRODUCTS.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </div>

        {/* Other Games */}
        <div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="w-10 h-10 rounded-xl overflow-hidden bg-white/5 flex items-center justify-center p-1">
              <img src="/images/logo-time.png" alt="Other Games" className="w-full h-full object-contain" />
            </div>
            <div>
              <h3 className="text-white font-black text-xl">Game Lainnya</h3>
              <p className="text-white/40 text-sm">Segera tersedia</p>
            </div>
            <div className="ml-auto h-px flex-1 max-w-xs bg-gradient-to-r from-violet-500/30 to-transparent" />
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {OTHER_GAMES.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section id="features" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-[#060A12]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[400px] bg-blue-600/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <SectionLabel>Keunggulan Kami</SectionLabel>
          <h2 className="text-3xl sm:text-5xl font-black text-white mt-2 mb-4">
            Kenapa Pilih{" "}
            <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
              NidarShop?
            </span>
          </h2>
          <p className="text-white/40 text-base sm:text-lg max-w-xl mx-auto">
            Ribuan gamer telah mempercayai NidarShop untuk semua kebutuhan top up dan boosting mereka.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -5, transition: { duration: 0.3 } }}
                className="relative p-6 rounded-2xl border border-white/[0.07] bg-white/[0.03] text-center group overflow-hidden"
              >
                {/* Hover bg */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-2xl"
                  style={{ background: feature.color }}
                />

                <div
                  className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-5 mx-auto transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `${feature.color}15`, boxShadow: `0 0 30px ${feature.color}20` }}
                >
                  <Icon className="w-6 h-6" style={{ color: feature.color }} />
                </div>
                <h3 className="text-white font-bold text-base mb-2">{feature.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Testimonial mini */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 p-6 sm:p-8 rounded-2xl border border-white/[0.07] bg-white/[0.03] text-center"
        >
          <div className="flex justify-center gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
            ))}
          </div>
          <p className="text-white/70 text-base sm:text-lg font-medium italic max-w-xl mx-auto mb-4">
            "Udah langganan di NidarShop dari tahun lalu, proses top up Robux cepet banget, gak sampe 5 menit langsung masuk. Recommended banget!"
          </p>
          <div className="text-white/30 text-sm">— @M***R · ⭐ 5.0 di Itemku</div>
        </motion.div>
      </div>
    </section>
  );
}

function HowToSection() {
  return (
    <section id="how-to" className="py-24 sm:py-32 relative">
      <div className="absolute inset-0 bg-[#080C14]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <SectionLabel>Cara Order</SectionLabel>
          <h2 className="text-3xl sm:text-5xl font-black text-white mt-2 mb-4">
            Mudah &{" "}
            <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
              Cepat
            </span>
          </h2>
          <p className="text-white/40 text-base sm:text-lg max-w-xl mx-auto">
            Ikuti 4 langkah sederhana ini dan item/diamond kamu akan langsung masuk dalam hitungan menit.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          {HOW_TO_STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="relative p-6 rounded-2xl border border-white/[0.07] bg-white/[0.03] text-center group"
              >
                {/* Step number */}
                <div className="relative inline-flex items-center justify-center mb-5">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center"
                    style={{ background: `${step.color}12`, border: `1px solid ${step.color}25` }}
                  >
                    <Icon className="w-7 h-7" style={{ color: step.color }} />
                  </div>
                  <div
                    className="absolute -top-2 -right-2 w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-black text-white"
                    style={{ background: step.color }}
                  >
                    {i + 1}
                  </div>
                </div>

                <h3 className="text-white font-bold text-base mb-2">{step.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{step.desc}</p>

                {i < HOW_TO_STEPS.length - 1 && (
                  <div className="lg:hidden flex justify-center mt-4">
                    <ChevronRight className="w-4 h-4 text-white/20 rotate-90" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <a
            href="https://www.itemku.com/t/nidarshop?from=productdetail"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 text-white font-bold text-base hover:from-blue-500 hover:to-violet-500 transition-all duration-300 shadow-2xl shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02]"
          >
            <ShoppingCart className="w-5 h-5" />
            Mulai Order Sekarang
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative border-t border-white/[0.07] bg-[#060A12]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="relative w-9 h-9 rounded-xl overflow-hidden flex items-center justify-center bg-white/5">
                <img src="/images/nidarshop.png" alt="Logo" className="w-full h-full object-cover" />
              </div>
              <span className="font-black text-xl text-white">
                Nidar<span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">Shop</span>
              </span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-5">
              Layanan Top Up & Joki Game terpercaya. Cepat, aman, dan termurah untuk semua gamer Indonesia.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: Instagram, href: "#", label: "Instagram" },
                { icon: Twitter, href: "#", label: "Twitter" },
                { icon: MessageCircle, href: "https://wa.me/6285122932007", label: "WhatsApp" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:border-white/20 hover:bg-white/10 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-bold text-sm mb-5">Layanan</h4>
            <ul className="space-y-3">
              {["Robux Roblox", "Limited Items", "Joki Blox Fruits", "Top Up Diamond ML", "Joki Rank ML"].map((item) => (
                <li key={item}>
                  <a href="https://itemku.com" target="_blank" rel="noopener noreferrer" className="text-white/40 text-sm hover:text-white/70 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-sm mb-5">Kontak & Support</h4>
            <ul className="space-y-3 text-sm text-white/40">
              <li className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                WhatsApp: <a href="https://wa.me/6285122932007" className="hover:text-white/70 transition-colors">+62 851-2293-2007</a>
              </li>
              <li className="flex items-center gap-2">
                <Instagram className="w-4 h-4 text-pink-400 flex-shrink-0" />
                Instagram: <a href="#" className="hover:text-white/70 transition-colors">@nidarshop</a>
              </li>
              <li className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-blue-400 flex-shrink-0" />
                Itemku: <a href="https://www.itemku.com/t/nidarshop?from=productdetail" target="_blank" rel="noopener noreferrer" className="hover:text-white/70 transition-colors">nidarshop</a>
              </li>
            </ul>
            <div className="mt-6 p-3.5 rounded-xl border border-green-500/20 bg-green-500/5">
              <div className="flex items-center gap-2 text-green-400 text-sm font-medium mb-1">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                Online & Aktif
              </div>
              <p className="text-white/30 text-xs">Siap melayani pesanan Anda sekarang</p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/[0.07] flex flex-col sm:flex-row items-center justify-between gap-4 text-white/25 text-xs">
          <p>© 2024 NidarShop. Semua hak dilindungi.</p>
          <p className="flex items-center gap-1.5">
            <Gift className="w-3.5 h-3.5" />
            Terdaftar resmi di Itemku Marketplace
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="min-h-screen bg-[#080C14] font-sans antialiased">
      <Navbar />
      <HeroSection />
      <ProductsSection />
      <FeaturesSection />
      <HowToSection />
      <Footer />
    </div>
  );
}
