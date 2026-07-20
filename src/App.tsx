import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Collections from './pages/Collections';
import CollectionDetail from './pages/CollectionDetail';
import ProductDetail from './pages/ProductDetail';
import Passport from './pages/Passport';
import About from './pages/About';
import Journal from './pages/Journal';
import Contact from './pages/Contact';

function LoadingScreen({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 1400);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div className="fixed inset-0 z-[100] bg-noir-950 flex items-center justify-center animate-fade-in">
      <div className="flex flex-col items-center gap-6">
        <img
          src="/nilotika_logo.jpg"
          alt="Nilotika"
          className="h-12 w-auto object-contain"
          style={{ animation: 'slowZoom 1.4s ease-in-out' }}
        />
        <div className="w-32 h-px bg-cream-200/10 overflow-hidden">
          <div className="h-full bg-crimson-600" style={{ animation: 'marquee 1.4s ease forwards', width: '100%' }} />
        </div>
      </div>
    </div>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Layout() {
  const { pathname } = useLocation();
  const isPassport = pathname.startsWith('/passport');

  return (
    <div className="min-h-screen flex flex-col bg-noir-900 grain">
      {!isPassport && <Navbar />}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:slug" element={<ProductDetail />} />
          <Route path="/collections" element={<Collections />} />
          <Route path="/collections/:slug" element={<CollectionDetail />} />
          <Route path="/passport/:productId" element={<Passport />} />
          <Route path="/about" element={<About />} />
          <Route path="/journal" element={<Journal />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      {!isPassport && <Footer />}
    </div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <BrowserRouter>
      {loading && <LoadingScreen onDone={() => setLoading(false)} />}
      <ScrollToTop />
      <Layout />
    </BrowserRouter>
  );
}
