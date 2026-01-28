
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Info, X, CheckCircle2, FlaskConical, Sparkles } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { Product } from '../types';

const Products: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Skin Care' | 'Hair Care' | 'Health Support'>('All');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filteredProducts = PRODUCTS.filter(p => filter === 'All' || p.category === filter);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pb-32 px-6"
    >
      <header className="max-w-7xl mx-auto py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold brand-font mb-6">Herbal Apothecary</h1>
        <p className="text-slate-500 max-w-2xl mx-auto mb-12">
          Pure, potent, and proven. Browse our collection of doctor-formulated remedies designed for your natural well-being.
        </p>

        {/* Filter Bar */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {['All', 'Skin Care', 'Hair Care', 'Health Support'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat as any)}
              className={`px-8 py-3 rounded-full font-bold text-sm transition-all ${
                filter === cat 
                ? 'bg-[#6B8E23] text-white shadow-xl shadow-green-100 scale-105' 
                : 'glass text-slate-600 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((product) => (
            <motion.div
              layout
              key={product.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              whileHover={{ y: -10 }}
              className="group bg-white rounded-[2.5rem] p-4 shadow-sm border border-slate-100 flex flex-col h-full"
            >
              <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden mb-6">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 glass p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                  <ShoppingBag size={20} className="text-[#6B8E23]" />
                </div>
              </div>
              
              <div className="px-4 pb-6 flex-grow flex flex-col">
                <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#6B8E23] mb-2 block">{product.category}</span>
                <h3 className="text-xl font-bold brand-font text-slate-800 mb-2 group-hover:text-[#6B8E23] transition-colors">{product.name}</h3>
                <p className="text-sm text-slate-500 mb-6 line-clamp-2">{product.description}</p>
                
                <div className="mt-auto flex items-center justify-between">
                  <span className="text-2xl font-bold text-slate-800">{product.price}</span>
                  <button 
                    onClick={() => setSelectedProduct(product)}
                    className="flex items-center gap-2 text-sm font-bold text-[#6B8E23] group/btn"
                  >
                    Details <Info size={16} className="transition-transform group-hover/btn:rotate-12" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Product Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-[3rem] w-full max-w-5xl max-h-[90vh] overflow-y-auto overflow-x-hidden relative shadow-2xl"
            >
              <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-8 right-8 w-12 h-12 glass rounded-full flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-colors z-10"
              >
                <X size={24} />
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="p-8 lg:p-12 bg-slate-50">
                   <div className="relative aspect-square rounded-[2rem] overflow-hidden shadow-xl">
                      <img src={selectedProduct.image} className="w-full h-full object-cover" alt={selectedProduct.name} />
                   </div>
                   <div className="mt-8 grid grid-cols-2 gap-4">
                      <div className="p-6 glass rounded-2xl flex flex-col items-center text-center">
                         <FlaskConical size={32} className="text-[#6B8E23] mb-3" />
                         <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Pure Lab Tested</p>
                      </div>
                      <div className="p-6 glass rounded-2xl flex flex-col items-center text-center">
                         <Sparkles size={32} className="text-[#6B8E23] mb-3" />
                         <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Quick Results</p>
                      </div>
                   </div>
                </div>

                <div className="p-8 lg:p-16">
                  <span className="text-sm font-bold uppercase tracking-widest text-[#6B8E23] mb-4 block">{selectedProduct.category}</span>
                  <h2 className="text-4xl md:text-5xl font-bold brand-font text-slate-800 mb-6">{selectedProduct.name}</h2>
                  <p className="text-lg text-slate-600 mb-8 leading-relaxed">{selectedProduct.description}</p>
                  
                  <div className="space-y-8 mb-10">
                    <div>
                       <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                         <CheckCircle2 size={18} className="text-[#6B8E23]" /> Key Benefits
                       </h4>
                       <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                         {selectedProduct.benefits.map((b, i) => (
                           <li key={i} className="text-sm text-slate-500 flex items-center gap-2">
                             <div className="w-1.5 h-1.5 bg-[#6B8E23] rounded-full"></div> {b}
                           </li>
                         ))}
                       </ul>
                    </div>

                    <div>
                       <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                         <ShoppingBag size={18} className="text-[#6B8E23]" /> How to Use
                       </h4>
                       <p className="text-sm text-slate-500 italic bg-slate-50 p-4 rounded-xl border-l-4 border-[#6B8E23]">
                         "{selectedProduct.usage}"
                       </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-100 pt-8">
                     <div className="text-4xl font-bold text-slate-800">{selectedProduct.price}</div>
                     <a 
                       href={`https://wa.me/8007915331?text=I'm interested in ${selectedProduct.name}`} 
                       className="px-10 py-5 bg-[#6B8E23] text-white rounded-full font-bold shadow-xl shadow-green-100 hover:scale-105 transition-all"
                      >
                       Order on WhatsApp
                     </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Products;
