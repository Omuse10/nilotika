import { useState, useMemo, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { products } from '../data/products';

type Filter = 'All' | 'New Arrivals' | 'Clothing' | 'Accessories' | 'Limited Edition';
type Sort = 'Featured' | 'Newest' | 'Price Low to High' | 'Price High to Low';

const FILTERS: Filter[] = ['All', 'New Arrivals', 'Clothing', 'Accessories', 'Limited Edition'];
const SORTS: Sort[] = ['Featured', 'Newest', 'Price Low to High', 'Price High to Low'];

export default function Shop() {
  const [filter, setFilter] = useState<Filter>('All');
  const [sort, setSort] = useState<Sort>('Featured');
  const [loaded, setLoaded] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoaded(true);
  }, []);

  const filtered = useMemo(() => {
    let list = [...products];
    if (filter === 'New Arrivals') list = list.filter((p) => p.isNewArrival);
    else if (filter === 'Clothing') list = list.filter((p) => p.category === 'Clothing');
    else if (filter === 'Accessories') list = list.filter((p) => p.category === 'Accessories');
    else if (filter === 'Limited Edition') list = list.filter((p) => p.isLimitedEdition);

    if (sort === 'Newest') list = list.filter((p) => p.isNewArrival).concat(list.filter((p) => !p.isNewArrival));
    else if (sort === 'Price Low to High') list.sort((a, b) => a.price - b.price);
    else if (sort === 'Price High to Low') list.sort((a, b) => b.price - a.price);

    return list;
  }, [filter, sort]);

  return (
    <div className="min-h-screen bg-noir-900 pt-20 lg:pt-24" ref={ref}>
      {/* Header */}
      <div className="px-6 lg:px-10 py-12 lg:py-16 max-w-[1400px] mx-auto">
        <p className={`text-[10px] uppercase tracking-widest text-crimson-600 mb-4 transition-all duration-700 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>Shop</p>
        <h1 className={`font-serif text-5xl lg:text-7xl font-light text-cream-200 mb-4 transition-all duration-700 delay-75 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          The Collection
        </h1>
        <p className={`text-sm text-cream-200/40 max-w-md transition-all duration-700 delay-150 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
          {filtered.length} pieces — crafted with intention, designed to be remembered.
        </p>
      </div>

      {/* Controls */}
      <div className="px-6 lg:px-10 max-w-[1400px] mx-auto sticky top-16 lg:top-20 z-30 bg-noir-900/80 backdrop-blur-md py-4 border-y border-cream-200/5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`text-[11px] uppercase tracking-widest px-4 py-2 transition-all duration-200 ${
                  filter === f
                    ? 'bg-cream-200 text-noir-900 font-semibold'
                    : 'text-cream-200/40 hover:text-cream-200'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-cream-200/40">
            <span className="hidden sm:inline">Sort:</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="bg-transparent border border-cream-200/10 text-cream-200/60 px-3 py-2 text-[11px] uppercase tracking-widest cursor-pointer hover:border-cream-200/30 transition-colors focus:outline-none focus:border-crimson-600/50"
            >
              {SORTS.map((s) => (
                <option key={s} value={s} className="bg-noir-900 text-cream-200">{s}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="px-6 lg:px-10 py-12 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {filtered.map((product, i) => (
            <div
              key={product.id}
              className="group"
              style={{
                animation: `fadeUp 0.6s ease ${i * 80}ms both`,
              }}
            >
              <Link to={`/passport/${product.passportId}`} className="block">
                <div className="product-image-wrapper aspect-[3/4] bg-noir-700 mb-4 relative overflow-hidden">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  {product.images[1] && (
                    <img
                      src={product.images[1]}
                      alt={product.name}
                      className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    />
                  )}
                  {product.isLimitedEdition && (
                    <span className="absolute top-3 left-3 bg-crimson-600 text-cream-200 text-[9px] uppercase tracking-widest px-2 py-1 font-semibold z-10">
                      Limited
                    </span>
                  )}
                  {product.isNewArrival && (
                    <span className="absolute top-3 right-3 bg-cream-200 text-noir-900 text-[9px] uppercase tracking-widest px-2 py-1 font-semibold z-10">
                      New
                    </span>
                  )}
                  <div className="absolute inset-0 bg-noir-950/0 group-hover:bg-noir-950/20 transition-colors duration-300 flex items-end justify-center pb-6 opacity-0 group-hover:opacity-100">
                    <span className="border border-cream-200/60 text-cream-200 text-[10px] uppercase tracking-widest px-5 py-2.5 bg-noir-950/60 backdrop-blur-sm">
                      Quick View
                    </span>
                  </div>
                </div>
                <p className="text-[10px] uppercase tracking-widest text-cream-200/30 mb-1">{product.category}</p>
                <h3 className="text-sm font-medium text-cream-200/90 group-hover:text-cream-200 transition-colors mb-1">{product.name}</h3>
                <div className="flex items-center gap-2">
                  <p className="text-sm text-crimson-500 font-medium">{product.currency} {product.price.toLocaleString()}</p>
                </div>
                <div className="flex items-center gap-1.5 mt-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-noir-950 border border-cream-200/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-cream-200 border border-cream-200/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-crimson-600 border border-cream-200/20" />
                </div>
              </Link>
              <button className="mt-3 w-full flex items-center justify-center gap-2 border border-cream-200/10 hover:border-cream-200/30 hover:bg-cream-200/5 text-cream-200/40 hover:text-cream-200 text-[10px] uppercase tracking-widest py-2.5 transition-all duration-200">
                Add to Bag <ArrowRight size={11} />
              </button>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-cream-200/30 text-sm">No pieces match this filter.</p>
          </div>
        )}
      </div>
    </div>
  );
}
