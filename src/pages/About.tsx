import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle } from 'lucide-react';

export default function About() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    window.scrollTo(0, 0);
    setLoaded(true);
  }, []);

  return (
    <div className="min-h-screen bg-noir-900 pt-20 lg:pt-24">
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/products/command-pants.jpg" alt="Nilotika" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-noir-950/85" />
        </div>
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-10 text-center">
          <p className={`text-[10px] uppercase tracking-widest text-crimson-500 mb-6 transition-all duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}>About Nilotika</p>
          <h1 className={`font-serif text-6xl lg:text-8xl font-light text-cream-200 leading-tight mb-8 transition-all duration-700 delay-75 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Wear Your<br />Identity.
          </h1>
          <p className={`text-sm text-cream-200/50 max-w-xl mx-auto leading-relaxed transition-all duration-700 delay-150 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
            Nilotika is a contemporary fashion and design house exploring the relationship between identity, culture, creativity, and modern expression.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 px-6 lg:px-10 max-w-[1400px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="aspect-[4/5] overflow-hidden">
            <img src="/images/products/denim-set.jpg" alt="Craft" className="w-full h-full object-cover" />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-widest text-crimson-600 mb-4 line-accent">Our Story</p>
            <h2 className="font-serif text-4xl lg:text-5xl font-light text-cream-200 mb-6 leading-tight">
              Born from heritage,<br />shaped for now.
            </h2>
            <p className="text-sm text-cream-200/50 leading-relaxed mb-5">
              Nilotika draws its name and spirit from the Nile — a river that has carried culture, identity, and craft across generations. We translate that lineage into contemporary fashion: pieces that honour origin while existing fully in the present.
            </p>
            <p className="text-sm text-cream-200/50 leading-relaxed mb-8">
              Every garment is a statement of intent. We work with premium materials, considered cuts, and a deep respect for the people and traditions behind each piece.
            </p>
            <Link to="/collections" className="inline-flex items-center gap-3 text-[11px] uppercase tracking-widest text-crimson-500 hover:text-crimson-400 border-b border-crimson-600/30 hover:border-crimson-600/60 pb-1 transition-all group">
              Discover Our Story <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-6 lg:px-10 bg-noir-800 border-y border-cream-200/5">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="font-serif text-4xl lg:text-5xl font-light text-cream-200 mb-14 text-center">What We Believe</h2>
          <div className="grid sm:grid-cols-3 gap-10">
            {[
              { title: 'Identity', body: 'Fashion as a way to express who you are and where you come from — without compromise.' },
              { title: 'Craftsmanship', body: 'Considered construction, premium materials, and respect for the hands behind every piece.' },
              { title: 'Consciousness', body: 'Responsible sourcing, reduced waste, and design made to outlast trends.' },
            ].map((value, i) => (
              <div key={value.title} className="text-center" style={{ animation: `fadeUp 0.6s ease ${i * 100}ms both` }}>
                <CheckCircle size={22} className="text-crimson-600 mx-auto mb-5" />
                <h3 className="font-serif text-2xl text-cream-200 mb-3">{value.title}</h3>
                <p className="text-sm text-cream-200/40 leading-relaxed max-w-xs mx-auto">{value.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
