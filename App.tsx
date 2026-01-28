
import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Leaf, ShoppingBag, Info, ShieldCheck, Mail, Phone, Instagram, Menu, X, ArrowRight } from 'lucide-react';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import Science from './pages/Science';
import Contact from './pages/Contact';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/', icon: <Leaf size={18} /> },
    { name: 'About', path: '/about', icon: <Info size={18} /> },
    { name: 'Products', path: '/products', icon: <ShoppingBag size={18} /> },
    { name: 'Science', path: '/science', icon: <ShieldCheck size={18} /> },
    { name: 'Contact', path: '/contact', icon: <Mail size={18} /> },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/20">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-[#6B8E23] rounded-full flex items-center justify-center text-white transition-transform group-hover:rotate-12">
            <Leaf size={24} />
          </div>
          <span className="text-2xl brand-font font-bold text-[#6B8E23]">Dr. Sanjana</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`flex items-center gap-2 text-sm font-semibold tracking-wide transition-colors hover:text-[#6B8E23] ${
                location.pathname === link.path ? 'text-[#6B8E23]' : 'text-slate-600'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/contact"
            className="px-6 py-2 bg-[#6B8E23] text-white rounded-full text-sm font-bold shadow-lg shadow-green-200 hover:bg-[#5a781d] transition-all transform hover:-translate-y-1 active:scale-95"
          >
            Consult Now
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-slate-700">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/90 backdrop-blur-xl border-t overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-4 text-lg font-medium text-slate-700 hover:text-[#6B8E23]"
                >
                  {link.icon} {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="relative bg-[#F5F5DC] pt-24 pb-12 overflow-hidden border-t border-[#6B8E23]/20">
      {/* Background Leaves */}
      <div className="absolute top-0 right-0 opacity-10 pointer-events-none translate-x-1/2 -translate-y-1/2">
        <svg width="400" height="400" viewBox="0 0 100 100" fill="#6B8E23">
          <path d="M50 0 C70 30 100 50 50 100 C0 50 30 30 50 0" />
        </svg>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Leaf size={32} className="text-[#6B8E23]" />
              <span className="text-3xl brand-font font-bold text-[#6B8E23]">Dr. Sanjana</span>
            </div>
            <p className="text-slate-600 max-w-md leading-relaxed mb-8">
              Blending traditional Ayurvedic wisdom with modern clinical research to provide holistic, herbal healthcare for your skin, hair, and overall well-being.
            </p>
            <div className="flex gap-4">
              {[Instagram, Phone, Mail].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center text-[#6B8E23] hover:bg-[#6B8E23] hover:text-white transition-all shadow-sm">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-6 brand-font">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'About Us', 'Products', 'Science', 'Contact'].map((item) => (
                <li key={item}>
                  <Link to={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '')}`} className="text-slate-500 hover:text-[#6B8E23] transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-6 brand-font">Policies</h4>
            <ul className="space-y-3">
              {['Shipping Policy', 'Refund Policy', 'Privacy Policy', 'Terms of Service'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-slate-500 hover:text-[#6B8E23] transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-[#6B8E23]/10 flex flex-col md:row justify-between items-center gap-4 text-slate-400 text-sm">
          <p>© 2024 Dr. Sanjana's Herbal Products. All Rights Reserved.</p>
          <p>Handcrafted with ❤️ for Natural Living</p>
        </div>
      </div>
    </footer>
  );
};

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <Navbar />
      <main className="min-h-screen pt-20">
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/science" element={<Science />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </Router>
  );
};

export default App;
