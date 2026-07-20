import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, CheckCircle, Shield } from 'lucide-react';
import { products } from '../data/products';

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [loaded, setLoaded] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoaded(true);
  }, [slug]);

  const product = products.find((p) => p.slug === slug);
  const related = product ? products.filter((p) => p.id !== product.id).slice(0, 4) : [];

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-noir-900 pt-20 text-center">
        <h1 className="font-serif text-4xl text-cream-200 mb-4">Product not found</h1>
        <Link to="/shop" className="text-crimson-500 hover:text-crimson-400 text-sm uppercase tracking-widest">
          ← Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-noir-900 pt-20 lg:pt-24">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-8">
        <Link to="/shop" className="inline-flex items-center gap-2 text-cream-200/30 hover:text-cream-200/60 text-xs uppercase tracking-widest mb-8 transition-colors">
          <ChevronLeft size={14} /> Shop
        </Link>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Images */}
          <div>
            <div className="aspect-[3/4] overflow-hidden mb-3 bg-noir-700">
              <img src={product.images[activeImage]} alt={product.name} className="w-full h-full object-cover" />
            </div>
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`aspect-[3/4] overflow-hidden border-2 transition-all ${i === activeImage ? 'border-cream-200' : 'border-transparent opacity-50 hover:opacity-80'}`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            <p className={`text-[10px] uppercase tracking-widest text-crimson-600 mb-3 transition-all duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}>{product.collection}</p>
            <h1 className={`font-serif text-4xl lg:text-5xl font-light text-cream-200 mb-4 transition-all duration-700 delay-75 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              {product.name}
            </h1>
            <p className="text-xl text-crimson-500 mb-6">{product.currency} {product.price.toLocaleString()}</p>
            <p className="text-sm text-cream-200/50 leading-relaxed mb-8">{product.description}</p>

            <div className="space-y-4 mb-8 pb-8 border-b border-cream-200/8">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div><span className="text-cream-200/30 text-xs uppercase tracking-widest block mb-1">Size</span><span className="text-cream-200/80">{product.size}</span></div>
                <div><span className="text-cream-200/30 text-xs uppercase tracking-widest block mb-1">Color</span><span className="text-cream-200/80">{product.color}</span></div>
                <div><span className="text-cream-200/30 text-xs uppercase tracking-widest block mb-1">Material</span><span className="text-cream-200/80">{product.material}</span></div>
                <div><span className="text-cream-200/30 text-xs uppercase tracking-widest block mb-1">Fit</span><span className="text-cream-200/80">{product.fit}</span></div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 mb-8">
              <button className="group flex items-center gap-3 bg-cream-200 text-noir-900 px-8 py-4 text-[11px] uppercase tracking-widest font-semibold hover:bg-white transition-all duration-200">
                Add to Bag <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <Link to={`/passport/${product.passportId}`} className="flex items-center gap-3 border border-cream-200/15 text-cream-200/60 hover:text-cream-200 hover:border-cream-200/30 px-8 py-4 text-[11px] uppercase tracking-widest transition-all duration-200">
                <Shield size={14} /> View Digital Passport
              </Link>
            </div>

            {product.isLimitedEdition && (
              <div className="flex items-center gap-2 text-amber-500/80 text-xs mb-8">
                <CheckCircle size={13} /> Limited Edition piece
              </div>
            )}

            <div>
              <p className="text-[10px] uppercase tracking-widest text-cream-200/30 mb-3">The Story</p>
              <p className="font-serif text-lg italic text-cream-200/70 leading-relaxed">"{product.story}"</p>
            </div>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-20 mt-10 border-t border-cream-200/5">
          <p className="text-[10px] uppercase tracking-widest text-cream-200/30 mb-8">You May Also Like</p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {related.map((p, i) => (
              <Link key={p.id} to={`/shop`} className="group" style={{ animation: `fadeUp 0.6s ease ${i * 80}ms both` }}>
                <div className="product-image-wrapper aspect-[3/4] bg-noir-700 mb-4 overflow-hidden">
                  <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
                </div>
                <p className="text-[10px] uppercase tracking-widest text-cream-200/30 mb-1">{p.category}</p>
                <h3 className="text-sm font-medium text-cream-200/90 group-hover:text-cream-200 transition-colors">{p.name}</h3>
                <p className="text-sm text-crimson-500 mt-1">{p.currency} {p.price.toLocaleString()}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
