import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Wifi, CheckCircle } from 'lucide-react';
import { products } from '../data/products';
import { collections } from '../data/collections';

function AnimatedSection({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => el.classList.add('visible'), delay);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);
  return <div ref={ref} className={`animate-on-scroll ${className}`}>{children}</div>;
}

const NFC_STEPS = [
  { label: 'TAP', sub: 'Hold your phone to the tag' },
  { label: 'VERIFY', sub: 'Authenticity confirmed instantly' },
  { label: 'DISCOVER', sub: 'Unlock the full product story' },
  { label: 'OWN', sub: 'Your piece, fully revealed' },
];

const JOURNAL_ARTICLES = [
  {
    title: 'Behind the Collection',
    category: 'Design',
    date: 'June 2026',
    img: '/images/products/denim-set.jpg',
  },
  {
    title: 'The Art of Contemporary African Design',
    category: 'Culture',
    date: 'May 2026',
    img: '/images/products/command-pants.jpg',
  },
  {
    title: 'The Making of a Nilotika Piece',
    category: 'Craft',
    date: 'April 2026',
    img: '/images/clients/We_are_absolutely_thrilled_to_shine_a_light_on_our_gorgeous_client,_Cynthia!_✨_@cynthia_ashioya.png',
  },
];

export default function Home() {
  const [activeStep, setActiveStep] = useState(0);
  const [heroLoaded, setHeroLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setHeroLoaded(true), 100);
    const interval = setInterval(() => setActiveStep((s) => (s + 1) % 4), 1800);
    return () => { clearTimeout(t); clearInterval(interval); };
  }, []);

  return (
    <div className="min-h-screen bg-noir-900">
      {/* HERO */}
      <section className="relative h-screen min-h-[700px] flex items-end overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/images/products/command-pants.jpg"
            alt="Nilotika Hero"
            className="w-full h-full object-cover animate-slow-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-noir-950/90 via-noir-950/60 to-noir-950/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-noir-950 via-noir-950/20 to-transparent" />
        </div>

        <div className="relative z-10 max-w-[1400px] w-full mx-auto px-6 lg:px-10 pb-20 lg:pb-28">
          <div className={`transition-all duration-1000 ${heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px bg-crimson-600" />
              <span className="text-[10px] uppercase tracking-widest text-crimson-500 font-semibold">Heritage 2026 Collection</span>
            </div>
            <h1 className="font-serif text-7xl sm:text-8xl lg:text-9xl font-light text-cream-200 leading-none mb-4">
              NILOTIKA
            </h1>
            <p className="font-serif text-xl lg:text-2xl text-cream-200/60 italic mb-3 font-light">
              Designed to Be Remembered.
            </p>
            <p className="text-sm text-cream-200/40 max-w-sm leading-relaxed mb-10">
              Contemporary fashion and design shaped by identity, culture, craftsmanship, and individuality.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/collections"
                className="group flex items-center gap-3 bg-cream-200 text-noir-900 px-8 py-4 text-[11px] uppercase tracking-widest font-semibold hover:bg-white transition-all duration-200"
              >
                Explore Collection
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/about"
                className="flex items-center gap-3 border border-cream-200/20 text-cream-200/70 hover:text-cream-200 hover:border-cream-200/40 px-8 py-4 text-[11px] uppercase tracking-widest font-semibold transition-all duration-200"
              >
                Discover Nilotika
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 right-10 hidden lg:flex flex-col items-center gap-2 text-cream-200/20">
          <div className="h-12 w-px bg-gradient-to-b from-transparent to-cream-200/20" />
          <span className="text-[10px] uppercase tracking-widest rotate-90 origin-center translate-y-5">Scroll</span>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="bg-noir-800 border-y border-cream-200/5 py-3 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {Array(4).fill(['NILOTIKA', '·', 'HERITAGE 2026', '·', 'DESIGNED IN AFRICA', '·', 'WORN GLOBALLY', '·', 'NFC AUTHENTICATED', '·']).flat().map((word, i) => (
            <span key={i} className={`inline-block px-4 text-[10px] uppercase tracking-widest ${word === '·' ? 'text-crimson-600' : 'text-cream-200/20'}`}>
              {word}
            </span>
          ))}
        </div>
      </div>

      {/* FEATURED COLLECTION — Gucci-style full-bleed editorial */}
      <section className="relative">
        <AnimatedSection className="relative h-[80vh] min-h-[500px] overflow-hidden group">
          <img
            src={collections[0].coverImage}
            alt={collections[0].name}
            className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-noir-950/70 via-noir-950/10 to-transparent" />
          <div className="absolute inset-0 flex flex-col items-center justify-end pb-20 text-center">
            <p className="eyebrow text-cream-200/50 mb-4">{collections[0].season} {collections[0].year}</p>
            <h2 className="font-serif text-5xl lg:text-7xl font-light text-cream-200 mb-6 leading-tight">
              {collections[0].name}
            </h2>
            <Link
              to={`/collections/${collections[0].slug}`}
              className="link-underline text-[11px] uppercase tracking-widest2 text-cream-200/70 hover:text-cream-200 font-light"
            >
              Discover the Collection
            </Link>
          </div>
        </AnimatedSection>
      </section>

      {/* TWO-TILE EDITORIAL — Gucci split campaign */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-0">
        {[
          { img: collections[1].coverImage, label: collections[1].name, sub: `${collections[1].season} ${collections[1].year}`, href: `/collections/${collections[1].slug}` },
          { img: collections[2].coverImage, label: collections[2].name, sub: `${collections[2].season} ${collections[2].year}`, href: `/collections/${collections[2].slug}` },
        ].map((tile, i) => (
          <AnimatedSection key={i} delay={i * 150} className="editorial-img relative aspect-[4/5] lg:aspect-[3/4] overflow-hidden group">
            <Link to={tile.href} className="block w-full h-full">
              <img src={tile.img} alt={tile.label} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-noir-950/60 via-transparent to-transparent" />
              <div className="absolute inset-0 flex flex-col items-center justify-end pb-14 text-center">
                <p className="eyebrow text-cream-200/50 mb-3">{tile.sub}</p>
                <h3 className="font-serif text-3xl lg:text-4xl font-light text-cream-200 mb-4">{tile.label}</h3>
                <span className="link-underline text-[10px] uppercase tracking-widest2 text-cream-200/70 hover:text-cream-200">Explore</span>
              </div>
            </Link>
          </AnimatedSection>
        ))}
      </section>

      {/* SHOP THE COLLECTION — cleaner product grid */}
      <section className="py-24 lg:py-32 px-6 lg:px-10">
        <div className="max-w-[1400px] mx-auto">
          <AnimatedSection>
            <div className="text-center mb-16">
              <p className="eyebrow text-crimson-600 mb-4">New Arrivals</p>
              <h2 className="font-serif text-4xl lg:text-5xl font-light text-cream-200">The Latest</h2>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3 gap-y-12 lg:gap-x-6 lg:gap-y-16">
            {products.slice(0, 4).map((product, i) => (
              <AnimatedSection key={product.id} delay={i * 80}>
                <Link to={`/shop`} className="group block product-card">
                  <div className="aspect-[3/4] bg-noir-800 mb-4 relative overflow-hidden editorial-img">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="product-card-img w-full h-full object-cover"
                    />
                    {product.isLimitedEdition && (
                      <span className="absolute top-3 left-3 text-[9px] uppercase tracking-widest2 text-cream-200/60 font-light">
                        Limited Edition
                      </span>
                    )}
                  </div>
                  <div className="text-center">
                    <h3 className="text-sm font-light text-cream-200/90 group-hover:text-cream-200 transition-colors mb-1.5">{product.name}</h3>
                    <p className="text-xs text-cream-200/40 font-light">{product.currency} {product.price.toLocaleString()}</p>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link to="/shop" className="link-underline text-[11px] uppercase tracking-widest2 text-cream-200/60 hover:text-cream-200 font-light">
              View All Pieces
            </Link>
          </div>
        </div>
      </section>

      {/* DIGITAL PASSPORT CTA */}
      <section className="py-28 px-6 lg:px-10">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-crimson-600 mb-4 line-accent">Digital Passport</p>
                <h2 className="font-serif text-5xl lg:text-6xl font-light text-cream-200 leading-tight mb-6">
                  Every Piece<br />Has a Story.
                </h2>
                <p className="text-sm text-cream-200/40 leading-relaxed max-w-md mb-4">
                  Tap your Nilotika piece to discover its identity.
                </p>
                <p className="text-sm text-cream-200/50 leading-relaxed max-w-md mb-10">
                  Every selected Nilotika piece carries a unique digital identity. Tap the NFC tag to access its story, authenticity information, craftsmanship details, and journey.
                </p>
                <Link
                  to="/passport/NLK-0001928"
                  className="group inline-flex items-center gap-3 text-[11px] uppercase tracking-widest text-crimson-500 hover:text-crimson-400 font-semibold transition-colors"
                >
                  Explore Digital Passport <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </AnimatedSection>

            {/* NFC Steps */}
            <AnimatedSection delay={200}>
              <div className="relative">
                <div className="bg-noir-800 border border-cream-200/5 p-10 lg:p-14">
                  <div className="flex items-center gap-3 mb-10">
                    <div className="w-10 h-10 rounded-full border border-crimson-600/30 flex items-center justify-center animate-pulse-dot">
                      <Wifi size={18} className="text-crimson-500" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-cream-200/70">NFC Authentication</p>
                      <p className="text-[10px] text-cream-200/30">Tap & Discover</p>
                    </div>
                  </div>

                  <div className="space-y-1">
                    {NFC_STEPS.map((step, i) => (
                      <div key={step.label} className="flex items-start gap-5">
                        <div className="flex flex-col items-center">
                          <div
                            className={`w-9 h-9 rounded-full border flex items-center justify-center text-xs font-bold transition-all duration-500 ${
                              activeStep === i
                                ? 'border-crimson-600 bg-crimson-600/20 text-crimson-400'
                                : activeStep > i
                                ? 'border-cream-200/20 bg-cream-200/5 text-cream-200/30'
                                : 'border-cream-200/10 text-cream-200/15'
                            }`}
                          >
                            {activeStep > i ? <CheckCircle size={14} /> : String(i + 1).padStart(2, '0')}
                          </div>
                          {i < 3 && <div className={`w-px h-8 mt-1 transition-all duration-500 ${activeStep > i ? 'bg-crimson-600/40' : 'bg-cream-200/5'}`} />}
                        </div>
                        <div className="pt-2">
                          <p className={`text-[11px] uppercase tracking-widest font-semibold mb-0.5 transition-all duration-500 ${activeStep === i ? 'text-cream-200' : 'text-cream-200/30'}`}>
                            {step.label}
                          </p>
                          <p className="text-xs text-cream-200/25">{step.sub}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-10 pt-8 border-t border-cream-200/5">
                    <p className="text-[10px] text-cream-200/25 uppercase tracking-widest mb-1">Try the demo passport</p>
                    <Link to="/passport/NLK-0001928" className="font-mono text-sm text-crimson-500 hover:text-crimson-400 transition-colors">
                      /passport/NLK-0001928 →
                    </Link>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ABOUT BAND */}
      <section className="relative py-36 px-6 lg:px-10 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/clients/We_are_absolutely_thrilled_to_shine_a_light_on_our_gorgeous_client,_Cynthia!_✨_@cynthia_ashioya.png"
            alt="Nilotika identity"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-noir-950/85" />
        </div>
        <div className="relative z-10 max-w-[1400px] mx-auto text-center">
          <AnimatedSection>
            <p className="text-[10px] uppercase tracking-widest text-crimson-500 mb-6">Wear Your Identity</p>
            <h2 className="font-serif text-5xl lg:text-7xl font-light text-cream-200 leading-tight max-w-3xl mx-auto mb-8">
              Designed to endure.<br />Created to inspire.
            </h2>
            <p className="text-sm text-cream-200/40 max-w-xl mx-auto mb-10 leading-relaxed">
              Nilotika is a contemporary fashion and design house exploring the relationship between identity, culture, creativity, and modern expression.
            </p>
            <Link to="/about" className="inline-flex items-center gap-3 text-[11px] uppercase tracking-widest text-cream-200/60 hover:text-cream-200 border-b border-cream-200/20 hover:border-cream-200/50 pb-0.5 transition-all duration-200 group">
              Discover Our Story <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* JOURNAL */}
      <section className="py-24 lg:py-32 px-6 lg:px-10 bg-noir-800 border-t border-cream-200/5">
        <div className="max-w-[1400px] mx-auto">
          <AnimatedSection>
            <div className="text-center mb-16">
              <p className="eyebrow text-crimson-600 mb-4">The Journal</p>
              <h2 className="font-serif text-4xl lg:text-5xl font-light text-cream-200">Stories</h2>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {JOURNAL_ARTICLES.map((article, i) => (
              <AnimatedSection key={article.title} delay={i * 100}>
                <Link to="/journal" className="group block">
                  <div className="aspect-[4/5] overflow-hidden mb-5 editorial-img">
                    <img src={article.img} alt={article.title} className="product-card-img w-full h-full object-cover" />
                  </div>
                  <p className="eyebrow text-cream-200/30 mb-3 text-center">{article.category} · {article.date}</p>
                  <h3 className="font-serif text-xl lg:text-2xl text-cream-200/90 group-hover:text-cream-200 transition-colors leading-snug text-center font-light">
                    {article.title}
                  </h3>
                </Link>
              </AnimatedSection>
            ))}
          </div>

          <div className="text-center mt-14">
            <Link to="/journal" className="link-underline text-[11px] uppercase tracking-widest2 text-cream-200/60 hover:text-cream-200 font-light">
              All Articles
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
