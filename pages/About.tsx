
import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, Award, Users, Heart } from 'lucide-react';

const About: React.FC = () => {
  const timeline = [
    { year: '2010', title: 'Graduation', desc: 'Completed Medical Degree with honors in Herbal Science.', icon: <GraduationCap /> },
    { year: '2013', title: 'Clinical Practice', desc: 'Started Private Practice specializing in Holistic Dermatology.', icon: <Briefcase /> },
    { year: '2018', title: 'Product Launch', desc: 'Formulated the first line of herbal hair care products.', icon: <Award /> },
    { year: 'Present', title: 'Global Reach', desc: 'Helping over 10,000+ patients worldwide with natural healing.', icon: <Users /> },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pb-24"
    >
      {/* Hero Intro */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="relative w-full max-w-md mx-auto aspect-square rounded-full border-[16px] border-[#6B8E23]/10 overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1559839734-2b71f1e3c770?auto=format&fit=crop&q=80&w=500" 
              alt="Dr. Sanjana" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-4 right-1/4 glass px-8 py-4 rounded-2xl shadow-xl flex items-center gap-3">
             <div className="w-12 h-12 bg-[#6B8E23] rounded-full flex items-center justify-center text-white">
               <Heart size={24} />
             </div>
             <div>
               <p className="text-sm font-bold brand-font text-[#6B8E23]">Dr. Sanjana</p>
               <p className="text-xs text-slate-500 uppercase tracking-widest">Skin & Health Specialist</p>
             </div>
          </div>
        </motion.div>

        <div>
          <h1 className="text-5xl font-bold brand-font text-slate-800 mb-8 leading-tight">
            Healing Through <br /> <span className="text-[#6B8E23]">Ancient Science</span>
          </h1>
          <p className="text-lg text-slate-600 mb-6 leading-relaxed">
            With over 12 years of clinical experience, my mission is to bridge the gap between traditional herbal medicine and modern evidence-based practices.
          </p>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed">
            Every product in our store is personally formulated and tested in our labs to ensure maximum efficacy without the side effects of synthetic chemicals.
          </p>
          <div className="grid grid-cols-2 gap-6">
            <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
               <h3 className="text-3xl font-bold text-[#6B8E23] mb-1">10k+</h3>
               <p className="text-sm text-slate-400 font-bold uppercase tracking-widest">Happy Patients</p>
            </div>
            <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
               <h3 className="text-3xl font-bold text-[#6B8E23] mb-1">100%</h3>
               <p className="text-sm text-slate-400 font-bold uppercase tracking-widest">Herbal Ingredients</p>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-bold brand-font mb-4">Our Core Philosophy</h2>
            <div className="w-24 h-1 bg-[#6B8E23] mx-auto mb-6"></div>
            <p className="text-slate-500">We believe that true beauty and health come from within, nourished by what the earth provides.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div whileHover={{ y: -10 }} className="p-12 glass rounded-[2rem] border-2 border-[#6B8E23]/10 relative overflow-hidden group">
              <div className="relative z-10">
                <h3 className="text-3xl font-bold brand-font mb-6">Why Herbal?</h3>
                <p className="text-slate-600 text-lg leading-relaxed">
                  Nature has spent millions of years perfecting compounds that are biocompatible with human cells. Herbal treatments offer a gentle yet powerful alternative to harsh synthetics.
                </p>
              </div>
              <div className="absolute -bottom-10 -right-10 text-[#6B8E23]/5 group-hover:scale-110 transition-transform">
                <Leaf size={200} />
              </div>
            </motion.div>

            <motion.div whileHover={{ y: -10 }} className="p-12 glass rounded-[2rem] border-2 border-[#6B8E23]/10 relative overflow-hidden group">
              <div className="relative z-10">
                <h3 className="text-3xl font-bold brand-font mb-6">Doctor Formulated</h3>
                <p className="text-slate-600 text-lg leading-relaxed">
                  Unlike mass-market products, our formulations are balanced by medical professionals to ensure safety, potency, and correct dosage for specific therapeutic results.
                </p>
              </div>
              <div className="absolute -bottom-10 -right-10 text-[#6B8E23]/5 group-hover:scale-110 transition-transform">
                <ShieldCheck size={200} />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="max-w-5xl mx-auto px-6 py-24">
         <h2 className="text-4xl font-bold brand-font text-center mb-16">The Journey of Excellence</h2>
         <div className="relative">
            {/* Center Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-transparent via-[#6B8E23]/20 to-transparent"></div>
            
            {timeline.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`flex items-center mb-20 last:mb-0 ${idx % 2 === 0 ? 'flex-row-reverse' : ''}`}
              >
                <div className="w-1/2 px-8">
                   <div className={`p-8 glass rounded-3xl shadow-sm border border-[#6B8E23]/10 ${idx % 2 === 0 ? 'text-right' : 'text-left'}`}>
                      <span className="text-[#6B8E23] font-bold text-xl mb-2 block">{item.year}</span>
                      <h3 className="text-2xl font-bold brand-font mb-4 text-slate-800">{item.title}</h3>
                      <p className="text-slate-500 leading-relaxed">{item.desc}</p>
                   </div>
                </div>
                <div className="relative z-10 w-12 h-12 bg-[#6B8E23] text-white rounded-full flex items-center justify-center shadow-lg shadow-green-200">
                  {item.icon}
                </div>
                <div className="w-1/2"></div>
              </motion.div>
            ))}
         </div>
      </section>
    </motion.div>
  );
};

import { ShieldCheck, Leaf } from 'lucide-react';
export default About;
