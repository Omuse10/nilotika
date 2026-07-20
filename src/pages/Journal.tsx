import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const ARTICLES = [
  {
    title: 'Behind the Collection',
    category: 'Design',
    date: 'June 2026',
    excerpt: 'A closer look at the creative process that shaped Heritage 2026.',
    img: '/images/products/denim-set.jpg',
    featured: true,
  },
  {
    title: 'The Art of Contemporary African Design',
    category: 'Culture',
    date: 'May 2026',
    excerpt: 'How a new generation is redefining African fashion for the world.',
    img: '/images/products/command-pants.jpg',
  },
  {
    title: 'Meet the Designer',
    category: 'People',
    date: 'May 2026',
    excerpt: 'A conversation with the creative lead at Nilotika Atelier.',
    img: '/images/products/denim-set.jpg',
  },
  {
    title: 'The Making of a Nilotika Piece',
    category: 'Craft',
    date: 'April 2026',
    excerpt: 'From sketch to finished garment — inside the atelier.',
    img: '/images/products/command-pants.jpg',
  },
  {
    title: 'Style & Identity',
    category: 'Style',
    date: 'March 2026',
    excerpt: 'What it means to wear who you are.',
    img: '/images/products/command-pants.jpg',
  },
];

export default function Journal() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    window.scrollTo(0, 0);
    setLoaded(true);
  }, []);

  const featured = ARTICLES[0];
  const rest = ARTICLES.slice(1);

  return (
    <div className="min-h-screen bg-noir-900 pt-20 lg:pt-24">
      <div className="px-6 lg:px-10 py-12 lg:py-16 max-w-[1400px] mx-auto">
        <p className={`text-[10px] uppercase tracking-widest text-crimson-600 mb-4 transition-all duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}>The Journal</p>
        <h1 className={`font-serif text-5xl lg:text-7xl font-light text-cream-200 mb-4 transition-all duration-700 delay-75 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          Stories
        </h1>
        <p className={`text-sm text-cream-200/40 max-w-md transition-all duration-700 delay-150 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
          Notes on craft, culture, identity, and the making of Nilotika.
        </p>
      </div>

      {/* Featured */}
      <div className="px-6 lg:px-10 max-w-[1400px] mx-auto mb-12">
        <Link to="/journal" className="group block relative h-[400px] lg:h-[500px] overflow-hidden">
          <img src={featured.img} alt={featured.title} className="collection-card-img w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-noir-950/90 via-noir-950/50 to-transparent" />
          <div className="absolute inset-0 flex items-center px-8 lg:px-14">
            <div className="max-w-lg">
              <p className="text-[10px] uppercase tracking-widest text-crimson-500 mb-3">{featured.category} · {featured.date}</p>
              <h2 className="font-serif text-4xl lg:text-5xl font-light text-cream-200 mb-4 group-hover:text-white transition-colors">{featured.title}</h2>
              <p className="text-sm text-cream-200/50 mb-6 max-w-md">{featured.excerpt}</p>
              <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-cream-200/60 group-hover:text-cream-200 transition-colors border-b border-cream-200/20 group-hover:border-cream-200/40 pb-1">
                Read Article <ChevronRight size={13} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </div>
        </Link>
      </div>

      {/* Grid */}
      <div className="px-6 lg:px-10 max-w-[1400px] mx-auto pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {rest.map((article, i) => (
            <Link
              key={article.title}
              to="/journal"
              className="group"
              style={{ animation: `fadeUp 0.6s ease ${i * 80}ms both` }}
            >
              <div className="aspect-[4/3] overflow-hidden mb-5 product-image-wrapper">
                <img src={article.img} alt={article.title} className="w-full h-full object-cover" />
              </div>
              <p className="text-[10px] uppercase tracking-widest text-crimson-500 mb-2">{article.category} · {article.date}</p>
              <h3 className="font-serif text-xl text-cream-200/90 group-hover:text-cream-200 transition-colors leading-snug mb-2">
                {article.title}
              </h3>
              <p className="text-xs text-cream-200/40 leading-relaxed">{article.excerpt}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
