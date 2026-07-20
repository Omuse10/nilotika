import { useEffect, useRef, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  CheckCircle,
  Shield,
  Copy,
  Package,
  Shirt,
  Ruler,
  Droplets,
  Layers,
  Barcode,
  User,
  WashingMachine,
  Thermometer,
  Wind,
  Leaf,
  ArrowRight,
  AlertCircle,
  Clock,
  Calendar,
  Share2,
  X,
  Sparkles,
  Award,
  Globe,
  Heart,
  ShoppingBag,
  Instagram,
  Twitter,
  Youtube,
  Music2,
  Quote,
} from 'lucide-react';
import { getProductById, getRelatedProducts } from '../data/products';

const SHARE_LINKS = ['Shop', 'Collections', 'Digital Passport', 'Our Story', 'Journal', 'Contact'];
const WHY_NILOTIKA = ['Contemporary Design', 'Thoughtful Craftsmanship', 'Made to Last', 'Distinctive Identity'];
const SOCIALS = [
  { icon: Instagram, label: 'Instagram' },
  { icon: Music2, label: 'TikTok' },
  { icon: Twitter, label: 'X' },
  { icon: Youtube, label: 'YouTube' },
];

function getCareIcon(type: string) {
  switch (type) {
    case 'wash': return WashingMachine;
    case 'bleach': return Droplets;
    case 'dry': return Wind;
    case 'iron': return Thermometer;
    case 'dryclean': return Sparkles;
    case 'print': return Shirt;
    default: return Leaf;
  }
}

function getMaterialIcon(name: string) {
  switch (name) {
    case 'quality': return Award;
    case 'breathable': return Wind;
    case 'durable': return Shield;
    case 'soft': return Heart;
    default: return CheckCircle;
  }
}

export default function Passport() {
  const { productId } = useParams<{ productId: string }>();
  const [activeImage, setActiveImage] = useState(0);
  const [copied, setCopied] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [stickyVisible, setStickyVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const footerRef = useRef<HTMLDivElement>(null);
  const galleryScrollRef = useRef<HTMLDivElement>(null);

  const product = productId ? getProductById(productId) : null;
  const related = product ? getRelatedProducts(product.relatedProductIds) : [];

  useEffect(() => {
    window.scrollTo(0, 0);
    const t = setTimeout(() => setLoaded(true), 60);
    return () => clearTimeout(t);
  }, [productId]);

  useEffect(() => {
    setActiveImage(0);
  }, [productId]);

  useEffect(() => {
    document.body.style.overflow = menuOpen || galleryOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen, galleryOpen]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      const footer = footerRef.current;
      if (!footer) return;
      const rect = footer.getBoundingClientRect();
      setStickyVisible(rect.top > window.innerHeight);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCopy = () => {
    if (product) {
      navigator.clipboard.writeText(product.passportId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleShare = async () => {
    if (navigator.share && product) {
      try {
        await navigator.share({
          title: `${product.name} — Nilotika Digital Passport`,
          text: `Verified authentic Nilotika piece. ${product.passportId}`,
          url: window.location.href,
        });
      } catch {}
    }
  };

  const scrollToGallerySlide = (i: number) => {
    setActiveImage(i);
    const track = galleryScrollRef.current;
    if (track) {
      track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' });
    }
  };

  // ── NOT VERIFIED ──
  if (!product) {
    return (
      <div className="min-h-screen bg-noir-950 flex flex-col items-center justify-center text-center px-6">
        <div className="max-w-md animate-fade-in">
          <div className="w-16 h-16 rounded-full border border-crimson-700/30 bg-crimson-900/20 flex items-center justify-center mx-auto mb-8">
            <AlertCircle size={28} className="text-crimson-500" />
          </div>
          <p className="text-[10px] uppercase tracking-widest text-crimson-500 font-semibold mb-4">Verification Failed</p>
          <h1 className="font-serif text-5xl font-light text-cream-200 mb-5 leading-tight">Product Not Verified</h1>
          <p className="text-sm text-cream-200/45 leading-relaxed mb-2">
            We could not verify this product in the official Nilotika digital registry.
          </p>
          <p className="font-mono text-xs text-cream-200/20 mb-10 mt-4">ID: {productId}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/" className="inline-flex items-center justify-center gap-2 bg-cream-200 text-noir-900 px-7 py-3.5 text-[11px] uppercase tracking-widest font-semibold hover:bg-white transition-all duration-200">
              Return to Nilotika <ArrowRight size={13} />
            </Link>
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 border border-cream-200/15 text-cream-200/60 hover:text-cream-200 hover:border-cream-200/30 px-7 py-3.5 text-[11px] uppercase tracking-widest transition-all duration-200">
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const SPECS = [
    { icon: Package, label: 'Collection', value: product.collection },
    { icon: Shirt, label: 'Category', value: product.category },
    { icon: Ruler, label: 'Size', value: product.size },
    { icon: Droplets, label: 'Color', value: product.color },
    { icon: Layers, label: 'Fit', value: product.fit },
    { icon: Barcode, label: 'SKU', value: product.sku },
    { icon: User, label: 'Designer', value: product.designer },
  ];

  return (
    <div className={`min-h-screen bg-noir-950 transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
      {/* ───────────────── MINIMAL HEADER ───────────────── */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-noir-950/90 backdrop-blur-xl border-b border-cream-200/5' : 'bg-transparent border-b border-transparent'}`}>
        <div className="flex items-center justify-between px-5 py-3.5 h-14">
          <Link to="/" className="shrink-0">
            <img src="/nilotika_logo.jpg" alt="NILOTIKA" className="h-7 w-auto object-contain" style={{ mixBlendMode: 'screen' }} />
          </Link>
          <div className="flex items-center gap-5">
            <button className="hidden sm:flex items-center gap-1.5 text-cream-200/40 hover:text-cream-200 transition-colors text-[11px] uppercase tracking-widest">
              <Globe size={13} /> EN
            </button>
            <button onClick={handleShare} className="text-cream-200/40 hover:text-cream-200 transition-colors">
              <Share2 size={16} />
            </button>
            <button onClick={() => setMenuOpen(true)} className="text-cream-200/40 hover:text-cream-200 transition-colors">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* ───────────────── 1. HERO ───────────────── */}
      <section className="relative min-h-[88vh] lg:min-h-screen flex items-end overflow-hidden pt-14">
        <img
          src={product.images[0]}
          alt={product.name}
          className="hero-img-cover animate-slow-zoom"
        />
        <div className="absolute inset-0 passport-hero-overlay" />

        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 pb-12 lg:pb-24">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-emerald-950/50 border border-emerald-700/30 text-emerald-400 px-3 py-1.5 rounded-full text-[10px] font-semibold uppercase tracking-wider mb-6 backdrop-blur-sm">
              <CheckCircle size={11} /> Verified Authentic
            </div>

            <h1 className="font-serif text-[42px] leading-[1.05] sm:text-6xl lg:text-7xl font-light text-cream-200 mb-3 tracking-tight">
              {product.name}
            </h1>

            <p className="text-[10px] uppercase tracking-widest text-crimson-500 font-semibold mb-5">
              Nilotika / {product.collection}
            </p>

            <p className="text-sm sm:text-base text-cream-200/55 max-w-md leading-relaxed mb-8">
              {product.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                to={`/collections/${product.collectionSlug}`}
                className="group flex items-center justify-center gap-3 bg-cream-200 text-noir-900 px-7 py-4 text-[11px] uppercase tracking-widest font-semibold hover:bg-white transition-all duration-200 min-w-[200px] sm:min-w-0"
              >
                Explore Collection
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/"
                className="flex items-center justify-center gap-3 border border-cream-200/20 text-cream-200/70 hover:text-cream-200 hover:border-cream-200/40 px-7 py-4 text-[11px] uppercase tracking-widest font-semibold transition-all duration-200 min-w-[200px] sm:min-w-0"
              >
                Visit Nilotika
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────── 2. DIGITAL PASSPORT CARD ───────────────── */}
      <section className="px-3 sm:px-5 lg:px-12 -mt-6 relative z-20">
        <div className="max-w-[1100px] mx-auto bg-white rounded-2xl passport-card overflow-hidden">
          <div className="grid md:grid-cols-[0.85fr_1.15fr]">
            {/* Left — seal + signature */}
            <div className="p-7 lg:p-10 border-b md:border-b-0 md:border-r border-gray-100 flex flex-col bg-gradient-to-br from-gray-50/60 to-white">
              <div className="flex items-start gap-4 mb-8">
                <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0">
                  <CheckCircle size={26} className="text-emerald-600" />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-widest font-bold text-emerald-700 mb-1.5">Authentic Product</p>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    This piece has been officially registered and verified by Nilotika.
                  </p>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-6 mb-6">
                <img src="/nilotika_logo.jpg" alt="Nilotika" className="h-9 w-auto mb-2" style={{ mixBlendMode: 'multiply' }} />
                <p className="text-[11px] text-gray-400 mb-1">Nilotika Official</p>
                <div className="mt-3">
                  <p className="font-serif italic text-2xl text-gray-300 leading-none select-none" style={{ fontFamily: 'Cormorant Garamond, Georgia, serif' }}>
                    Nilotika
                  </p>
                  <p className="text-[9px] uppercase tracking-widest text-gray-300 mt-1">Digital Authentication Mark</p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-gray-300 mt-auto">
                <Shield size={13} className="text-emerald-500" />
                <p className="text-[10px] text-gray-400">Secured by Nilotika Digital Registry</p>
              </div>
            </div>

            {/* Right — passport data */}
            <div className="p-7 lg:p-10">
              <div className="flex items-center gap-2 mb-7">
                <Shield size={14} className="text-crimson-600" />
                <p className="text-[11px] uppercase tracking-widest font-bold text-gray-400">Digital Passport</p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-6">
                <div>
                  <p className="text-[9px] uppercase tracking-widest text-gray-400 font-semibold mb-1.5">Passport ID</p>
                  <div className="flex items-center gap-1.5">
                    <p className="text-sm font-semibold text-gray-800 font-mono">{product.passportId}</p>
                    <button onClick={handleCopy} className="text-gray-300 hover:text-crimson-600 transition-colors">
                      <Copy size={12} />
                    </button>
                  </div>
                  {copied && <p className="text-[10px] text-emerald-600 mt-0.5 animate-fade-in">Copied!</p>}
                </div>

                <div>
                  <p className="text-[9px] uppercase tracking-widest text-gray-400 font-semibold mb-1.5">Status</p>
                  <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 text-[11px] font-semibold px-2.5 py-1 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse-dot" /> Active
                  </span>
                </div>

                <div>
                  <p className="text-[9px] uppercase tracking-widest text-gray-400 font-semibold mb-1.5">Registered On</p>
                  <div className="flex items-center gap-1.5">
                    <Calendar size={11} className="text-gray-400" />
                    <p className="text-xs font-semibold text-gray-700">{product.registeredDate}</p>
                  </div>
                </div>

                <div>
                  <p className="text-[9px] uppercase tracking-widest text-gray-400 font-semibold mb-1.5">Verified By</p>
                  <p className="text-xs font-semibold text-gray-700">Nilotika Official</p>
                </div>

                <div>
                  <p className="text-[9px] uppercase tracking-widest text-gray-400 font-semibold mb-1.5">Last Scanned</p>
                  <div className="flex items-center gap-1.5">
                    <Clock size={11} className="text-gray-400" />
                    <p className="text-xs font-semibold text-gray-700">Today</p>
                  </div>
                </div>

                {product.isLimitedEdition && (
                  <div>
                    <p className="text-[9px] uppercase tracking-widest text-gray-400 font-semibold mb-1.5">Edition</p>
                    <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-700 text-[10px] font-semibold px-2 py-1 rounded-full">
                      <Sparkles size={10} /> Limited
                    </span>
                  </div>
                )}
              </div>

              <p className="mt-7 pt-5 border-t border-gray-100 text-[10px] text-gray-400 leading-relaxed flex items-start gap-2">
                <Shield size={11} className="text-crimson-500 shrink-0 mt-0.5" />
                This Digital Passport is unique to this piece and cannot be copied or transferred.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────── 3. PRODUCT DETAILS + GALLERY ───────────────── */}
      <section className="px-3 sm:px-5 lg:px-12 mt-3">
        <div className="max-w-[1100px] mx-auto bg-white rounded-2xl passport-card overflow-hidden">
          <div className="grid md:grid-cols-2">
            {/* Left — specs */}
            <div className="p-7 lg:p-10 border-b md:border-b-0 md:border-r border-gray-100">
              <p className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold mb-7">Product Information</p>
              <div className="space-y-5">
                {SPECS.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-4">
                    <Icon size={15} className="text-gray-300 mt-0.5 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-[9px] uppercase tracking-widest text-gray-400 font-semibold mb-0.5">{label}</p>
                      <p className="text-sm font-semibold text-gray-800 truncate">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — gallery */}
            <div className="bg-gray-50">
              {/* Mobile swipeable */}
              <div className="md:hidden">
                <div
                  ref={galleryScrollRef}
                  className="gallery-track aspect-[4/5]"
                  onScroll={(e) => {
                    const i = Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth);
                    if (i !== activeImage) setActiveImage(i);
                  }}
                >
                  {product.images.map((img, i) => (
                    <div key={i} className="gallery-slide relative">
                      <img src={img} alt={`${product.name} ${i + 1}`} className="w-full h-full object-cover" />
                      <button
                        onClick={() => setGalleryOpen(true)}
                        className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/80 backdrop-blur flex items-center justify-center text-gray-700"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2 px-3 py-3 bg-gray-50 overflow-x-auto h-scroll">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => scrollToGallerySlide(i)}
                      className={`relative shrink-0 w-14 h-14 rounded-lg overflow-hidden border-2 transition-all ${
                        i === activeImage ? 'border-noir-900 opacity-100' : 'border-transparent opacity-50 hover:opacity-80'
                      }`}
                      aria-label={`View image ${i + 1}`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Desktop — dominant image + stacked thumbnails */}
              <div className="hidden md:flex gap-2 p-3 h-full">
                <button
                  onClick={() => setGalleryOpen(true)}
                  className="flex-1 relative overflow-hidden rounded-lg group"
                >
                  <img src={product.images[activeImage]} alt={product.name} className="w-full h-full object-cover img-zoom" />
                  <div className="absolute inset-0 bg-noir-900/0 group-hover:bg-noir-900/10 transition-colors" />
                </button>
                <div className="flex flex-col gap-2 w-24 shrink-0">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(i)}
                      className={`relative rounded-lg overflow-hidden flex-1 border-2 transition-all ${
                        i === activeImage ? 'border-noir-900' : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────── 4. FOUR INFO CARDS ───────────────── */}
      <section className="px-3 sm:px-5 lg:px-12 mt-3">
        <div className="max-w-[1100px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* About This Piece */}
          <div className="bg-white rounded-2xl passport-card overflow-hidden flex flex-col">
            <div className="aspect-[16/10] overflow-hidden">
              <img src={product.images[1] || product.images[0]} alt="Story" className="w-full h-full object-cover" loading="lazy" />
            </div>
            <div className="p-6 lg:p-7 flex-1 flex flex-col">
              <p className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold mb-4">About This Piece</p>
              <Quote size={20} className="text-crimson-600/30 mb-3" />
              <p className="font-serif text-sm lg:text-[15px] italic text-gray-600 leading-relaxed">
                {product.story}
              </p>
              <div className="flex flex-wrap gap-1.5 mt-auto pt-5">
                {product.tags.map((tag) => (
                  <span key={tag} className="text-[9px] uppercase tracking-wider text-gray-400 border border-gray-200 rounded-full px-2.5 py-1">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Materials */}
          <div className="bg-white rounded-2xl passport-card p-6 lg:p-7 flex flex-col">
            <p className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold mb-5">Materials</p>
            <div className="space-y-2 mb-6">
              <p className="text-sm font-semibold text-gray-800">{product.material}</p>
              <p className="text-xs text-gray-400">{product.weight}</p>
              <p className="text-xs text-gray-400">Premium Construction</p>
              <p className="text-xs text-gray-400">Designed for Longevity</p>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-auto">
              {product.materialFeatures.map((f) => {
                const Icon = getMaterialIcon(f.icon);
                return (
                  <div key={f.label} className="flex flex-col items-center gap-2 p-3 bg-gray-50 rounded-xl text-center">
                    <Icon size={16} className="text-crimson-600" />
                    <span className="text-[10px] text-gray-500 leading-tight">{f.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Care Guide */}
          <div className="bg-white rounded-2xl passport-card p-6 lg:p-7 flex flex-col">
            <p className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold mb-5">Care Guide</p>
            <div className="space-y-3">
              {product.careInstructions.map((c) => {
                const Icon = getCareIcon(c.type);
                return (
                  <div key={c.text} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center shrink-0">
                      <Icon size={14} className="text-gray-400" />
                    </div>
                    <span className="text-xs text-gray-600 leading-tight">{c.text}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sustainability */}
          <div className="bg-gradient-to-b from-[#0c1a0c] to-noir-950 rounded-2xl passport-card p-6 lg:p-7 relative overflow-hidden flex flex-col">
            <div className="absolute -bottom-4 -right-4 opacity-5 pointer-events-none">
              <Leaf size={120} className="text-emerald-400" />
            </div>
            <div className="flex items-center gap-2 mb-4 relative">
              <Leaf size={13} className="text-emerald-500" />
              <p className="text-[10px] uppercase tracking-widest text-emerald-500 font-semibold">Sustainability</p>
            </div>
            <p className="font-serif text-lg text-cream-200 italic mb-3 relative">Designed with Purpose.</p>
            <p className="text-[11px] text-cream-200/50 leading-relaxed mb-5 relative">
              We believe exceptional design should be thoughtful, intentional, and made to last.
            </p>
            <ul className="space-y-2.5 mb-6 relative">
              {['Responsible Materials', 'Thoughtful Production', 'Long-Lasting Design', 'Reduced Waste'].map((item) => (
                <li key={item} className="flex items-center gap-2 text-[11px] text-cream-200/60">
                  <CheckCircle size={11} className="text-emerald-600 shrink-0" /> {item}
                </li>
              ))}
            </ul>
            <button className="flex items-center gap-1.5 text-[11px] text-emerald-500 hover:text-emerald-400 font-semibold transition-colors mt-auto relative">
              Learn More <ArrowRight size={12} />
            </button>
          </div>
        </div>
      </section>

      {/* ───────────────── 5. EXPLORE THIS COLLECTION ───────────────── */}
      {related.length > 0 && (
        <section className="mt-12 lg:mt-16">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 flex items-end justify-between mb-6">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-crimson-600 font-semibold mb-2 line-accent">Explore</p>
              <h2 className="font-serif text-3xl lg:text-4xl font-light text-cream-200">This Collection</h2>
            </div>
            <Link to={`/collections/${product.collectionSlug}`} className="flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-cream-200/40 hover:text-cream-200 transition-colors shrink-0">
              View All Collection <ArrowRight size={12} />
            </Link>
          </div>

          <div className="h-scroll flex gap-3 sm:gap-5 px-5 sm:px-8 lg:px-12 pb-4">
            {related.map((p) => (
              <Link
                key={p.id}
                to={`/passport/${p.passportId}`}
                className="h-scroll-item w-[68vw] sm:w-[280px] lg:w-[260px] group"
              >
                <div className="aspect-[3/4] overflow-hidden bg-noir-800 rounded-xl mb-3 img-zoom-wrap">
                  <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover img-zoom" loading="lazy" />
                </div>
                <p className="text-[10px] uppercase tracking-widest text-cream-200/30 mb-1">{p.category}</p>
                <h3 className="text-sm font-medium text-cream-200/90 group-hover:text-cream-200 transition-colors mb-1">{p.name}</h3>
                <p className="text-sm text-crimson-500 font-medium">{p.currency} {p.price.toLocaleString()}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ───────────────── 6. NILOTIKA BRAND STORY ───────────────── */}
      <section className="bg-black border-t border-cream-200/5 mt-14 py-16 lg:py-20 px-5 sm:px-8 lg:px-12">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Column 1 — logo + description */}
          <div>
            <img src="/nilotika_logo.jpg" alt="NILOTIKA" className="h-20 w-auto mb-6 object-contain" style={{ mixBlendMode: 'screen' }} />
            <p className="text-sm text-cream-200/45 leading-relaxed max-w-xs mb-6">
              Nilotika is a contemporary fashion and design house exploring identity, culture, creativity, and modern expression.
            </p>
            <Link to="/about" className="inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-cream-200/60 hover:text-cream-200 border-b border-cream-200/20 hover:border-cream-200/40 pb-1 transition-all group">
              Learn More About Nilotika <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Column 2 — Why Nilotika */}
          <div>
            <p className="text-[10px] uppercase tracking-widest text-cream-200/30 mb-6">Why Nilotika</p>
            <ul className="space-y-4">
              {WHY_NILOTIKA.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-crimson-600 shrink-0" />
                  <span className="text-sm text-cream-200/60 font-light">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Stay Connected */}
          <div>
            <p className="text-[10px] uppercase tracking-widest text-cream-200/30 mb-6">Stay Connected</p>
            <div className="flex gap-3 mb-8">
              {SOCIALS.map(({ icon: Icon, label }) => (
                <button
                  key={label}
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-cream-200/10 hover:border-crimson-600 flex items-center justify-center text-cream-200/40 hover:text-cream-200 transition-all"
                >
                  <Icon size={15} />
                </button>
              ))}
            </div>
            <div className="space-y-3">
              <button className="flex items-center gap-2 text-xs text-cream-200/50 hover:text-cream-200 transition-colors">
                <ArrowRight size={11} /> Official Website
              </button>
              <button className="flex items-center gap-2 text-xs text-cream-200/50 hover:text-cream-200 transition-colors block">
                <ArrowRight size={11} /> Find a Store
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────── FOOTER ───────────────── */}
      <footer ref={footerRef} className="bg-noir-950 border-t border-cream-200/5 pt-14 pb-10 px-5 sm:px-8 lg:px-12">
        <div className="max-w-[1400px] mx-auto flex flex-col items-center text-center">
          <img src="/nilotika_logo.jpg" alt="NILOTIKA" className="h-9 w-auto mb-5" style={{ mixBlendMode: 'screen' }} />
          <p className="text-[10px] text-cream-200/25">© 2026 Nilotika. All rights reserved.</p>
        </div>
      </footer>

      {/* ───────────────── 8. BOTTOM DIGITAL PASSPORT BAR ───────────────── */}
      <div className="bg-noir-900 border-t border-cream-200/5 px-5 sm:px-8 lg:px-12 py-5">
        <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
            <div className="flex items-center gap-2 justify-center">
              <CheckCircle size={14} className="text-emerald-500" />
              <span className="text-[11px] uppercase tracking-widest text-cream-200/60 font-semibold">Digital Passport secured by Nilotika</span>
            </div>
            <p className="text-[11px] text-cream-200/30 sm:ml-3 sm:pl-3 sm:border-l sm:border-cream-200/10">
              The digital standard for product identity and authenticity.
            </p>
          </div>
          <button className="flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-cream-200/40 hover:text-cream-200 transition-colors shrink-0">
            Learn More About Digital Passport <ArrowRight size={12} />
          </button>
        </div>
      </div>

      {/* ───────────────── STICKY BOTTOM BAR ───────────────── */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-40 lg:hidden sticky-bar ${
          stickyVisible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0 pointer-events-none'
        }`}
      >
        <div className="bg-noir-950/95 backdrop-blur-xl border-t border-cream-200/8 px-4 py-3 flex gap-2.5">
          <Link
            to="/shop"
            className="flex-1 flex items-center justify-center gap-2 bg-cream-200 text-noir-900 py-3.5 text-[11px] uppercase tracking-widest font-semibold"
          >
            <ShoppingBag size={14} /> Shop This Piece
          </Link>
          <Link
            to={`/collections/${product.collectionSlug}`}
            className="flex-1 flex items-center justify-center gap-2 border border-cream-200/15 text-cream-200/70 py-3.5 text-[11px] uppercase tracking-widest font-semibold"
          >
            Explore Collection
          </Link>
        </div>
      </div>

      {/* ───────────────── FULLSCREEN GALLERY ───────────────── */}
      {galleryOpen && (
        <div className="fixed inset-0 z-[80] bg-noir-950/95 backdrop-blur-xl animate-fade-in">
          <div className="flex items-center justify-between px-5 h-14 border-b border-cream-200/5">
            <p className="text-xs text-cream-200/40 font-mono">{activeImage + 1} / {product.images.length}</p>
            <button onClick={() => setGalleryOpen(false)} className="text-cream-200/60 hover:text-cream-200 transition-colors">
              <X size={22} />
            </button>
          </div>
          <div className="flex items-center justify-center h-[calc(100%-56px)] px-4">
            <img src={product.images[activeImage]} alt="" className="max-w-full max-h-full object-contain" />
          </div>
          <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2 px-4">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImage(i)}
                className={`w-14 h-14 rounded-lg overflow-hidden border-2 transition-all ${i === activeImage ? 'border-cream-200' : 'border-transparent opacity-50'}`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ───────────────── MOBILE MENU ───────────────── */}
      <div className={`fixed inset-0 z-[70] transition-all duration-500 ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-noir-950/97 backdrop-blur-xl" />
        <div className="relative h-full flex flex-col">
          <div className="flex items-center justify-between px-5 h-14 border-b border-cream-200/5">
            <img src="/nilotika_logo.jpg" alt="NILOTIKA" className="h-7 w-auto" style={{ mixBlendMode: 'screen' }} />
            <button onClick={() => setMenuOpen(false)} className="text-cream-200/60 hover:text-cream-200 transition-colors">
              <X size={22} />
            </button>
          </div>
          <nav className="flex-1 flex flex-col justify-center px-8 gap-1">
            {SHARE_LINKS.map((label) => {
              const href = label === 'Digital Passport' ? '/passport/NLK-0001928'
                : label === 'Our Story' ? '/about'
                : `/${label.toLowerCase()}`;
              return (
                <Link
                  key={label}
                  to={href}
                  onClick={() => setMenuOpen(false)}
                  className="group flex items-center justify-between py-5 border-b border-cream-200/5"
                >
                  <span className="font-serif text-3xl font-light text-cream-200/90 group-hover:text-white transition-colors">{label}</span>
                  <ArrowRight size={16} className="text-cream-200/20 group-hover:text-crimson-500 transition-colors" />
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
}
