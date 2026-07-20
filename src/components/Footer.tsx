import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Instagram, Youtube, ExternalLink, MapPin } from 'lucide-react';

const XIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const TikTokIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.85a8.16 8.16 0 0 0 4.77 1.52V6.92a4.85 4.85 0 0 1-1-.23z" />
  </svg>
);

const SHOP_LINKS = ['New Arrivals', 'Clothing', 'Accessories', 'Limited Edition', 'Sale'];
const INFO_LINKS = ['About Nilotika', 'Journal', 'Contact', 'FAQ', 'Shipping & Returns', 'Privacy Policy'];

export default function Footer() {
  const [email, setEmail] = useState('');

  return (
    <footer className="bg-noir-950 border-t border-cream-200/5">
      {/* Main */}
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 pt-20 pb-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="lg:col-span-1">
          <img src="/nilotika_logo.jpg" alt="NILOTIKA" className="h-10 w-auto mb-6" />
          <p className="text-sm text-cream-200/40 leading-relaxed max-w-xs">
            A contemporary African fashion and design house exploring the relationship between identity, culture, creativity, and modern expression.
          </p>
          <div className="flex items-center gap-3 mt-8">
            {[
              { Icon: Instagram, label: 'Instagram' },
              { Icon: TikTokIcon, label: 'TikTok' },
              { Icon: XIcon, label: 'X' },
              { Icon: Youtube, label: 'YouTube' },
            ].map(({ Icon, label }) => (
              <button
                key={label}
                aria-label={label}
                className="w-9 h-9 rounded-full border border-cream-200/10 hover:border-crimson-600 hover:bg-crimson-600/10 flex items-center justify-center text-cream-200/40 hover:text-cream-200 transition-all duration-200"
              >
                <Icon />
              </button>
            ))}
          </div>
        </div>

        {/* Shop */}
        <div>
          <p className="text-[10px] uppercase tracking-widest font-semibold text-cream-200/30 mb-5">Shop</p>
          <ul className="space-y-3">
            {SHOP_LINKS.map((l) => (
              <li key={l}>
                <Link to="/shop" className="text-sm text-cream-200/50 hover:text-cream-200 transition-colors">
                  {l}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Info */}
        <div>
          <p className="text-[10px] uppercase tracking-widest font-semibold text-cream-200/30 mb-5">Information</p>
          <ul className="space-y-3">
            {INFO_LINKS.map((l) => (
              <li key={l}>
                <Link to="/" className="text-sm text-cream-200/50 hover:text-cream-200 transition-colors">
                  {l}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 space-y-2">
            <button className="flex items-center gap-2 text-xs text-cream-200/40 hover:text-cream-200 transition-colors">
              <ExternalLink size={12} /> Official Website
            </button>
            <button className="flex items-center gap-2 text-xs text-cream-200/40 hover:text-cream-200 transition-colors">
              <MapPin size={12} /> Find a Store
            </button>
          </div>
        </div>

        {/* Newsletter */}
        <div>
          <p className="text-[10px] uppercase tracking-widest font-semibold text-cream-200/30 mb-2">Stay Connected</p>
          <p className="text-sm text-cream-200/50 mb-5 leading-relaxed">
            Be the first to discover new collections, stories, and limited releases.
          </p>
          <div className="flex border border-cream-200/10 hover:border-cream-200/20 focus-within:border-crimson-600/50 transition-colors rounded-none overflow-hidden">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-transparent px-4 py-3 text-sm text-cream-200 placeholder-cream-200/25 min-w-0"
            />
            <button className="shrink-0 px-4 text-cream-200/40 hover:text-crimson-500 hover:bg-crimson-600/10 transition-all duration-200">
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-cream-200/5 px-6 lg:px-10 py-5">
        <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-cream-200/20">
          <span>© 2026 Nilotika. All rights reserved.</span>
          <span className="hidden sm:block">Contemporary African Fashion & Design</span>
          <span>Digital Passports powered by Nilotika NFC</span>
        </div>
      </div>
    </footer>
  );
}
