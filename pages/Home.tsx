
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Shield, Leaf, Beaker, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';

const Home: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-32"
    >
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden px-6">
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF9F6] to-[#F5F5DC] z-0"></div>
        
        {/* Parallax Elements */}
        <motion.div 
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 left-10 text-[#6B8E23]/10"
        >
          <Leaf size={120} />
        </motion.div>
        <motion.div 
          animate={{ y: [0, 30, 0], rotate: [0, -10, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-20 right-10 text-[#6B8E23]/10"
        >
          <Leaf size={180} />
        </motion.div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-8xl font-bold brand-font text-slate-800 leading-tight mb-6">
              Herbal Care by <br />
              <span className="text-[#6B8E23] relative">
                Dr. Sanjana
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" fill="none" stroke="#6B8E23" strokeWidth="2" />
                </svg>
              </span>
            </h1>
            <p className="text-xl text-slate-600 mb-10 max-w-lg leading-relaxed">
              Experience the healing power of nature. Doctor-formulated products for 
              <span className="font-bold text-slate-800"> Skin • Hair • Health</span>, crafted with clinical precision.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/products" className="px-8 py-4 bg-[#6B8E23] text-white rounded-full font-bold shadow-xl shadow-green-200 hover:scale-105 transition-transform flex items-center gap-2">
                Shop Herbal Products <ShoppingBag size={20} />
              </Link>
              <a href="https://wa.me/8007915331" target="_blank" className="px-8 py-4 glass border-[#6B8E23] text-[#6B8E23] rounded-full font-bold hover:bg-[#6B8E23]/5 transition-colors flex items-center gap-2">
                Order via WhatsApp <MessageCircle size={20} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            {/* 3D-ish Scene Container */}
            <div className="relative w-full aspect-square flex items-center justify-center">
              <div className="absolute inset-0 bg-[#6B8E23]/5 rounded-full blur-3xl"></div>
              <motion.div
                animate={{ rotateY: [0, 10, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity }}
                className="relative z-20"
              >
                <img 
                  src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=600" 
                  alt="Herbal Flask" 
                  className="rounded-3xl shadow-2xl border-4 border-white rotate-6 transform hover:rotate-0 transition-transform duration-500"
                />
              </motion.div>
              <div className="absolute -bottom-4 -left-4 glass p-6 rounded-2xl shadow-xl z-30">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Pure Extracts</span>
                </div>
                <p className="text-lg font-bold brand-font">100% Organic Formulations</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="bg-white py-16 shadow-inner">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Doctor Approved', icon: <Star className="text-yellow-500" />, sub: 'Clinical Excellence' },
              { label: '100% Herbal', icon: <Leaf className="text-green-500" />, sub: 'Zero Additives' },
              { label: 'No Chemicals', icon: <Beaker className="text-purple-500" />, sub: 'Sulphate & Paraben Free' },
              { label: 'Trusted Quality', icon: <Shield className="text-blue-500" />, sub: 'Ayurvedic Standards' },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                className="flex flex-col items-center text-center p-6 glass rounded-2xl shadow-sm border border-slate-100"
              >
                <div className="mb-4 p-3 bg-slate-50 rounded-xl">{item.icon}</div>
                <h3 className="font-bold text-slate-800">{item.label}</h3>
                <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider">{item.sub}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Carousel */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold brand-font mb-4">Patient Favorites</h2>
            <p className="text-slate-500">Our most requested and effective herbal solutions.</p>
          </div>
          <Link to="/products" className="group flex items-center gap-2 text-[#6B8E23] font-bold">
            View All Products <ArrowRight size={18} className="transition-transform group-hover:translate-x-2" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRODUCTS.slice(0, 3).map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative h-[450px] overflow-hidden rounded-3xl"
            >
              <img src={product.image} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={product.name} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <span className="text-xs font-bold uppercase tracking-widest text-green-400 mb-2 block">{product.category}</span>
                <h3 className="text-2xl font-bold brand-font mb-2">{product.name}</h3>
                <p className="text-sm text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mb-4">{product.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold">{product.price}</span>
                  <Link to="/products" className="bg-white text-black p-3 rounded-full hover:bg-[#6B8E23] hover:text-white transition-colors">
                    <ShoppingBag size={20} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="px-6">
        <motion.div 
          whileInView={{ scale: [0.95, 1] }}
          className="max-w-7xl mx-auto rounded-[3rem] bg-[#6B8E23] p-12 md:p-24 text-center text-white relative overflow-hidden shadow-2xl shadow-green-900/20"
        >
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-bold brand-font mb-8">Start Your Natural Healing Journey Today</h2>
            <p className="text-lg text-green-100 mb-10">
              Why settle for chemical treatments when nature has the perfect remedy? Let's formulate your path to health together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="px-10 py-5 bg-white text-[#6B8E23] rounded-full font-bold shadow-xl hover:bg-green-50 transition-colors">
                Book Consultation
              </Link>
              <Link to="/products" className="px-10 py-5 border-2 border-white/30 rounded-full font-bold hover:bg-white/10 transition-colors">
                Browse Shop
              </Link>
            </div>
          </div>
          {/* Decorative Circles */}
          <div className="absolute -top-12 -left-12 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-12 -right-12 w-96 h-96 bg-black/10 rounded-full blur-3xl"></div>
        </motion.div>
      </section>
    </motion.div>
  );
};

import { ShoppingBag } from 'lucide-react';
export default Home;
