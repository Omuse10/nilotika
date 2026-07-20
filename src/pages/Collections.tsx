import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { collections } from '../data/collections';

export default function Collections() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    window.scrollTo(0, 0);
    setLoaded(true);
  }, []);

  return (
    <div className="min-h-screen bg-noir-900 pt-20 lg:pt-24">
      <div className="px-6 lg:px-10 py-12 lg:py-16 max-w-[1400px] mx-auto">
        <p className={`text-[10px] uppercase tracking-widest text-crimson-600 mb-4 transition-all duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}>Collections</p>
        <h1 className={`font-serif text-5xl lg:text-7xl font-light text-cream-200 mb-4 transition-all duration-700 delay-75 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          Explore Collections
        </h1>
        <p className={`text-sm text-cream-200/40 max-w-md transition-all duration-700 delay-150 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
          {collections.length} collections — each a conversation between heritage and the present.
        </p>
      </div>

      <div className="px-6 lg:px-10 max-w-[1400px] mx-auto pb-20 space-y-3">
        {collections.map((c, i) => (
          <Link
            key={c.slug}
            to={`/collections/${c.slug}`}
            className="group block relative h-[400px] lg:h-[500px] overflow-hidden"
            style={{ animation: `fadeUp 0.7s ease ${i * 120}ms both` }}
          >
            <img
              src={c.coverImage}
              alt={c.name}
              className="collection-card-img w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-noir-950/80 via-noir-950/30 to-transparent" />
            <div className="absolute inset-0 flex items-center px-8 lg:px-14">
              <div className="max-w-lg">
                <p className="text-[10px] uppercase tracking-widest text-crimson-500 mb-3">{c.season} {c.year} · {c.productCount} pieces</p>
                <h2 className="font-serif text-4xl lg:text-5xl font-light text-cream-200 mb-3">{c.name}</h2>
                <p className="text-sm text-cream-200/50 italic font-serif mb-6">{c.tagline}</p>
                <p className="text-sm text-cream-200/40 max-w-md mb-8 leading-relaxed line-clamp-2">{c.description}</p>
                <span className="inline-flex items-center gap-3 text-[11px] uppercase tracking-widest text-cream-200/60 group-hover:text-cream-200 transition-colors border-b border-cream-200/20 group-hover:border-cream-200/40 pb-1">
                  Explore Collection <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
