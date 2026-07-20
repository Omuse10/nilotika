import { useEffect, useState } from 'react';
import { Mail, MapPin, ArrowRight, Instagram } from 'lucide-react';

export default function Contact() {
  const [loaded, setLoaded] = useState(false);
  const [sent, setSent] = useState(false);
  useEffect(() => {
    window.scrollTo(0, 0);
    setLoaded(true);
  }, []);

  return (
    <div className="min-h-screen bg-noir-900 pt-20 lg:pt-24">
      <div className="px-6 lg:px-10 py-12 lg:py-16 max-w-[1400px] mx-auto">
        <p className={`text-[10px] uppercase tracking-widest text-crimson-600 mb-4 transition-all duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}>Contact</p>
        <h1 className={`font-serif text-5xl lg:text-7xl font-light text-cream-200 mb-4 transition-all duration-700 delay-75 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          Say Hello.
        </h1>
        <p className={`text-sm text-cream-200/40 max-w-md transition-all duration-700 delay-150 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
          Questions, collaborations, press — we'd like to hear from you.
        </p>
      </div>

      <div className="px-6 lg:px-10 max-w-[1400px] mx-auto pb-20 grid lg:grid-cols-2 gap-16">
        {/* Form */}
        <div>
          {sent ? (
            <div className="bg-noir-800 border border-emerald-700/20 rounded-2xl p-10 text-center">
              <p className="font-serif text-2xl text-cream-200 mb-3">Message sent.</p>
              <p className="text-sm text-cream-200/40">We'll be in touch shortly.</p>
            </div>
          ) : (
            <form
              onSubmit={(e) => { e.preventDefault(); setSent(true); }}
              className="space-y-6"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-cream-200/30 block mb-2">First Name</label>
                  <input required className="w-full bg-transparent border-b border-cream-200/10 focus:border-crimson-600/50 py-3 text-sm text-cream-200 transition-colors focus:outline-none" />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-cream-200/30 block mb-2">Last Name</label>
                  <input required className="w-full bg-transparent border-b border-cream-200/10 focus:border-crimson-600/50 py-3 text-sm text-cream-200 transition-colors focus:outline-none" />
                </div>
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-widest text-cream-200/30 block mb-2">Email</label>
                <input required type="email" className="w-full bg-transparent border-b border-cream-200/10 focus:border-crimson-600/50 py-3 text-sm text-cream-200 transition-colors focus:outline-none" />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-widest text-cream-200/30 block mb-2">Subject</label>
                <input className="w-full bg-transparent border-b border-cream-200/10 focus:border-crimson-600/50 py-3 text-sm text-cream-200 transition-colors focus:outline-none" />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-widest text-cream-200/30 block mb-2">Message</label>
                <textarea required rows={4} className="w-full bg-transparent border-b border-cream-200/10 focus:border-crimson-600/50 py-3 text-sm text-cream-200 transition-colors focus:outline-none resize-none" />
              </div>
              <button type="submit" className="group flex items-center gap-3 bg-cream-200 text-noir-900 px-8 py-4 text-[11px] uppercase tracking-widest font-semibold hover:bg-white transition-all duration-200">
                Send Message <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          )}
        </div>

        {/* Info */}
        <div className="space-y-10">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-cream-200/30 mb-3">General Enquiries</p>
            <a href="mailto:hello@nilotika.com" className="flex items-center gap-3 text-lg text-cream-200/80 hover:text-cream-200 transition-colors">
              <Mail size={18} className="text-crimson-600" /> hello@nilotika.com
            </a>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-widest text-cream-200/30 mb-3">Atelier</p>
            <p className="flex items-start gap-3 text-sm text-cream-200/60 leading-relaxed">
              <MapPin size={18} className="text-crimson-600 shrink-0 mt-0.5" />
              Nilotika Atelier<br />Nairobi, Kenya<br />East Africa
            </p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-widest text-cream-200/30 mb-3">Follow</p>
            <div className="flex items-center gap-3">
              <button className="w-10 h-10 rounded-full border border-cream-200/10 hover:border-crimson-600 hover:bg-crimson-600/10 flex items-center justify-center text-cream-200/40 hover:text-cream-200 transition-all duration-200">
                <Instagram size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
