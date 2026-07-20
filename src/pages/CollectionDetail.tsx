import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft } from 'lucide-react';
import { collections } from '../data/collections';
import { products } from '../data/products';

export default function CollectionDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    window.scrollTo(0, 0);
    setLoaded(true);
  }, [slug]);

  const collection = collections.find((c) => c.slug === slug);
  const collectionProducts = products.filter((p) => p.collectionSlug === slug);

  if (!collection) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-noir-900 pt-20 text-center">
        <h1 className="font-serif text-4xl text-cream-200 mb-4">Collection not found</h1>
        <Link to="/collections" className="text-crimson-500 hover:text-crimson-400 text-sm uppercase tracking-widest">
          ← All Collections
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-noir-900 pt-20">
      <section className="relative h-[60vh] min-h-[500px] flex items-end overflow-hidden">
        <img src={collection.coverImage} alt={collection.name} className="absolute inset-0 w-full h-full object-cover animate-slow-zoom" />
        <div className="absolute inset-0 bg-gradient-to-t from-noir-950 via-noir-950/40 to-transparent" />
        <div className="relative z-10 max-w-[1400px] w-full mx-auto px-6 lg:px-10 pb-16">
          <Link to="/collections" className="inline-flex items-center gap-2 text-cream-200/30 hover:text-cream-200/60 text-xs uppercase tracking-widest mb-6 transition-colors">
            <ChevronLeft size={14} /> Collections
          </Link>
          <p className="text-[10px] uppercase tracking-widest text-crimson-500 mb-3">{collection.season} {collection.year}</p>
          <h1 className={`font-serif text-5xl lg:text-7xl font-light text-cream-200 mb-3 transition-all duration-1000 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>{collection.name}</h1>
          <p className="font-serif text-xl italic text-cream-200/50">{collection.tagline}</p>
        </div>
      </section>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-16">
        <p className="text-sm text-cream-200/50 leading-relaxed max-w-2xl mb-14">{collection.description}</p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {collectionProducts.length > 0 ? (
            collectionProducts.map((product, i) => (
              <Link
                key={product.id}
                to={`/passport/${product.passportId}`}
                className="group"
                style={{ animation: `fadeUp 0.6s ease ${i * 100}ms both` }}
              >
                <div className="product-image-wrapper aspect-[3/4] bg-noir-700 mb-4 relative overflow-hidden">
                  <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                  {product.isLimitedEdition && (
                    <span className="absolute top-3 left-3 bg-crimson-600 text-cream-200 text-[9px] uppercase tracking-widest px-2 py-1 font-semibold">
                      Limited
                    </span>
                  )}
                </div>
                <p className="text-[10px] uppercase tracking-widest text-cream-200/30 mb-1">{product.category}</p>
                <h3 className="text-sm font-medium text-cream-200/90 group-hover:text-cream-200 transition-colors mb-1">{product.name}</h3>
                <p className="text-sm text-crimson-500">{product.currency} {product.price.toLocaleString()}</p>
              </Link>
            ))
          ) : (
            <p className="text-cream-200/30 text-sm col-span-full">Pieces coming soon.</p>
          )}
        </div>
      </div>
    </div>
  );
}
