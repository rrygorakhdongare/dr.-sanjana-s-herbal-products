
import React from 'react';
import { motion } from 'framer-motion';
import { Sprout, TestTube2, Factory, PackageCheck, Zap, ArrowRight, ShieldCheck, AlertTriangle } from 'lucide-react';
import { HERBS, TESTIMONIALS } from '../constants';

const Science: React.FC = () => {
  const steps = [
    { title: 'Plant Selection', icon: <Sprout size={32} />, desc: 'Only peak-season organic herbs are harvested for maximum nutrient density.' },
    { title: 'Cold Extraction', icon: <TestTube2 size={32} />, desc: 'Advanced cold-press technology preserves delicate bio-active compounds.' },
    { title: 'Clinical Formulation', icon: <Factory size={32} />, desc: 'Dr. Sanjana balances the extracts for stability and dermatological safety.' },
    { title: 'Quality Assurance', icon: <PackageCheck size={32} />, desc: 'Each batch is lab-tested for purity and potency before packaging.' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-32 pb-32"
    >
      {/* Process Header */}
      <section className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold brand-font mb-6">Herbal Science</h1>
        <p className="text-slate-500 max-w-2xl mx-auto">
          We combine millennia-old knowledge with contemporary laboratory practices to unlock the true potential of nature.
        </p>
      </section>

      {/* Horizontal 3D Flow */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative">
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#6B8E23]/20 to-transparent -translate-y-12"></div>
          
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative z-10 flex flex-col items-center text-center group"
            >
              <div className="w-24 h-24 bg-white rounded-3xl shadow-xl flex items-center justify-center text-[#6B8E23] mb-8 group-hover:bg-[#6B8E23] group-hover:text-white transition-all transform group-hover:rotate-6">
                {step.icon}
              </div>
              <h3 className="text-2xl font-bold brand-font mb-4 text-slate-800">{step.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{step.desc}</p>
              {idx < steps.length - 1 && (
                <div className="md:hidden flex justify-center py-8 text-[#6B8E23]/30">
                  <ArrowRight size={32} rotate={90} className="rotate-90" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Ingredients Library */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-20">
            <h2 className="text-4xl font-bold brand-font mb-4">Mother Nature's Pharmacopeia</h2>
            <p className="text-slate-500">The secret behind our efficacy lies in the premium ingredients we source.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {HERBS.map((herb, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.02 }}
                className="glass rounded-[3rem] p-8 border border-slate-100 flex items-center gap-6 group"
              >
                <div className="w-24 h-24 rounded-full overflow-hidden flex-shrink-0 shadow-lg border-4 border-white">
                  <img src={herb.image} alt={herb.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                </div>
                <div>
                  <h4 className="text-xl font-bold brand-font text-slate-800 mb-1">{herb.name}</h4>
                  <p className="text-[#6B8E23] text-xs font-bold uppercase tracking-widest mb-2">{herb.description}</p>
                  <p className="text-slate-500 text-sm line-clamp-2">{herb.benefits}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="max-w-7xl mx-auto px-6">
         <div className="grid grid-cols-1 lg:grid-cols-2 rounded-[3rem] overflow-hidden shadow-2xl">
            {/* Natural Side */}
            <div className="p-16 bg-[#6B8E23] text-white flex flex-col justify-center">
               <div className="flex items-center gap-4 mb-8">
                  <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center"><ShieldCheck size={32} /></div>
                  <h3 className="text-4xl font-bold brand-font">Our Herbal Path</h3>
               </div>
               <ul className="space-y-6">
                  {['Biocompatible nutrients', 'Gentle long-term results', 'Free from side effects', 'Nourishes from within'].map((item, i) => (
                    <li key={i} className="flex items-center gap-4 text-lg">
                       <Zap size={20} className="text-green-300" /> {item}
                    </li>
                  ))}
               </ul>
            </div>
            
            {/* Chemical Side */}
            <div className="p-16 bg-slate-100 text-slate-600 flex flex-col justify-center">
               <div className="flex items-center gap-4 mb-8">
                  <div className="w-16 h-16 bg-slate-200 rounded-2xl flex items-center justify-center"><AlertTriangle size={32} className="text-orange-500" /></div>
                  <h3 className="text-4xl font-bold brand-font text-slate-800">Chemical Products</h3>
               </div>
               <ul className="space-y-6">
                  {['Synthetic fragrances', 'Aggressive sulphates', 'Temporary fixes', 'Potential toxicity build-up'].map((item, i) => (
                    <li key={i} className="flex items-center gap-4 text-lg">
                       <div className="w-2 h-2 bg-slate-400 rounded-full"></div> {item}
                    </li>
                  ))}
               </ul>
            </div>
         </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold brand-font text-center mb-20">Voices of Recovery</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           {TESTIMONIALS.map((t, idx) => (
             <motion.div
               key={idx}
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               className="p-10 glass rounded-[2.5rem] border border-white/40 shadow-sm relative"
             >
                <div className="flex gap-1 text-yellow-500 mb-6">
                   {[...Array(5)].map((_, i) => <Zap key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-xl italic text-slate-600 mb-8 leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-4">
                   <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full border-2 border-[#6B8E23]" />
                   <div>
                      <h5 className="font-bold text-slate-800">{t.name}</h5>
                      <p className="text-xs text-slate-400 uppercase font-bold tracking-widest">{t.role}</p>
                   </div>
                </div>
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-[#6B8E23]/10 rounded-full blur-xl"></div>
             </motion.div>
           ))}
        </div>
      </section>
    </motion.div>
  );
};

export default Science;
