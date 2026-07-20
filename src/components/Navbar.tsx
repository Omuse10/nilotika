import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, ShoppingBag, User, X, Menu, ChevronRight, Heart } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Shop', href: '/shop' },
  { label: 'Collections', href: '/collections' },
  { label: 'About', href: '/about' },
  { label: 'Journal', href: '/journal' },
  { label: 'Contact', href: '/contact' },
  { label: 'Digital Passport', href: '/passport/NLK-0001928' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      {/* Utility bar */}
      <div className={`fixed top-0 left-0 right-0 z-[55] border-b border-cream-200/5 bg-noir-950 transition-all duration-500 ${scrolled ? '-translate-y-full' : 'translate-y-0'}`}>
        <div className="flex items-center justify-center h-9 px-6">
          <p className="text-[10px] uppercase tracking-widest2 text-cream-200/30 font-light">
            Complimentary shipping on all orders · Discover the Heritage 2026 Collection
          </p>
        </div>
      </div>

      {/* Main header */}
      <header
        className={`fixed left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'top-0 bg-noir-950/95 backdrop-blur-xl border-b border-cream-200/5'
            : 'top-9 bg-transparent'
        }`}
      >
        <div className="px-6 lg:px-10 grid grid-cols-3 items-center h-16 lg:h-20">
          {/* Left — menu + desktop nav */}
          <div className="flex items-center gap-8">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden text-cream-200/60 hover:text-cream-200 transition-colors"
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
            <nav className="hidden lg:flex items-center gap-7">
              {NAV_LINKS.slice(0, 3).map(({ label, href }) => (
                <Link
                  key={href}
                  to={href}
                  className={`text-[11px] uppercase tracking-widest2 font-light transition-colors duration-200 ${
                    location.pathname === href
                      ? 'text-cream-200'
                      : 'text-cream-200/45 hover:text-cream-200'
                  }`}
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Center — logo */}
          <div className="flex items-center justify-center">
            <Link to="/" className="shrink-0">
              <img
                src="/nilotika_logo.jpg"
                alt="NILOTIKA"
                className={`h-7 lg:h-9 w-auto object-contain transition-[opacity,filter,transform] duration-500 ${
                  scrolled ? 'opacity-100 mix-blend-normal' : 'opacity-95 mix-blend-screen'
                }`}
              />
            </Link>
          </div>

          {/* Right — nav + icons */}
          <div className="flex items-center justify-end gap-7">
            <nav className="hidden lg:flex items-center gap-7">
              {NAV_LINKS.slice(3).map(({ label, href }) => (
                <Link
                  key={href}
                  to={href}
                  className={`text-[11px] uppercase tracking-widest2 font-light transition-colors duration-200 ${
                    location.pathname === href
                      ? 'text-cream-200'
                      : 'text-cream-200/45 hover:text-cream-200'
                  }`}
                >
                  {label}
                </Link>
              ))}
            </nav>
            <div className="hidden lg:flex items-center gap-5 pl-2 border-l border-cream-200/8">
              <button className="text-cream-200/45 hover:text-cream-200 transition-colors" aria-label="Search">
                <Search size={17} />
              </button>
              <button className="text-cream-200/45 hover:text-cream-200 transition-colors" aria-label="Wishlist">
                <Heart size={17} />
              </button>
            </div>
            <button className="text-cream-200/45 hover:text-cream-200 transition-colors relative" aria-label="Bag">
              <ShoppingBag size={18} />
              <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-crimson-600 rounded-full text-[9px] flex items-center justify-center font-bold">
                0
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-[60] transition-all duration-500 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="absolute inset-0 bg-noir-950/97 backdrop-blur-xl" />
        <div className="relative h-full flex flex-col">
          <div className="flex items-center justify-between px-6 h-16 border-b border-cream-200/5">
            <img
              src="/nilotika_logo.jpg"
              alt="NILOTIKA"
              className="h-7 w-auto mix-blend-normal"
            />
            <button
              onClick={() => setMobileOpen(false)}
              className="text-cream-200/50 hover:text-cream-200 transition-colors"
              aria-label="Close menu"
            >
              <X size={22} />
            </button>
          </div>
          <nav className="flex-1 flex flex-col justify-center px-10 gap-1 overflow-y-auto">
            {NAV_LINKS.map(({ label, href }) => (
              <Link
                key={href}
                to={href}
                className="group flex items-center justify-between py-5 border-b border-cream-200/5 last:border-0"
              >
                <span className="font-serif text-4xl font-light text-cream-200/90 group-hover:text-white transition-colors">
                  {label}
                </span>
                <ChevronRight size={18} className="text-cream-200/20 group-hover:text-crimson-600 transition-colors" />
              </Link>
            ))}
          </nav>
          <div className="px-10 pb-10 flex items-center gap-6">
            <button className="flex items-center gap-2 text-cream-200/40 text-xs uppercase tracking-widest2 hover:text-cream-200 transition-colors">
              <Search size={14} /> Search
            </button>
            <button className="flex items-center gap-2 text-cream-200/40 text-xs uppercase tracking-widest2 hover:text-cream-200 transition-colors">
              <User size={14} /> Account
            </button>
            <button className="flex items-center gap-2 text-cream-200/40 text-xs uppercase tracking-widest2 hover:text-cream-200 transition-colors">
              <Heart size={14} /> Wishlist
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
