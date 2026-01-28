
import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Instagram, Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pb-32"
    >
      <section className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold brand-font mb-6">Get in Touch</h1>
        <p className="text-slate-500 max-w-2xl mx-auto">
          Whether you have a specific health concern or want to learn more about our products, we are here to help you naturally.
        </p>
      </section>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Contact Info Tiles */}
        <div className="lg:col-span-1 space-y-6">
          <motion.a
            href="https://wa.me/8007915331"
            target="_blank"
            whileHover={{ y: -5, scale: 1.02 }}
            className="flex items-center gap-6 p-8 bg-white rounded-[2rem] shadow-sm border border-slate-100 group transition-all"
          >
            <div className="w-16 h-16 bg-green-50 text-green-500 rounded-2xl flex items-center justify-center group-hover:bg-green-500 group-hover:text-white transition-all">
              <MessageCircle size={32} />
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-lg">WhatsApp Order</h4>
              <p className="text-sm text-slate-500">Fast & Direct Assistance</p>
            </div>
          </motion.a>

          <motion.a
            href="https://instagram.com"
            target="_blank"
            whileHover={{ y: -5, scale: 1.02 }}
            className="flex items-center gap-6 p-8 bg-white rounded-[2rem] shadow-sm border border-slate-100 group transition-all"
          >
            <div className="w-16 h-16 bg-pink-50 text-pink-500 rounded-2xl flex items-center justify-center group-hover:bg-pink-500 group-hover:text-white transition-all">
              <Instagram size={32} />
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-lg">Instagram DM</h4>
              <p className="text-sm text-slate-500">DM for Consultations</p>
            </div>
          </motion.a>

          <motion.div
            className="p-8 glass rounded-[2rem] space-y-8"
          >
             <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-[#6B8E23]/10 text-[#6B8E23] rounded-full flex items-center justify-center">
                   <Phone size={18} />
                </div>
                <div>
                   <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Phone</p>
                   <a href="tel:8007915331" className="text-lg font-bold text-slate-800 hover:text-[#6B8E23]">8007915331</a>
                </div>
             </div>

             <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-[#6B8E23]/10 text-[#6B8E23] rounded-full flex items-center justify-center">
                   <Mail size={18} />
                </div>
                <div>
                   <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Email</p>
                   <p className="text-lg font-bold text-slate-800">hello@drsanjana.com</p>
                </div>
             </div>

             <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-[#6B8E23]/10 text-[#6B8E23] rounded-full flex items-center justify-center">
                   <MapPin size={18} />
                </div>
                <div>
                   <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Location</p>
                   <p className="text-lg font-bold text-slate-800">Mumbai, Maharashtra</p>
                </div>
             </div>
          </motion.div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2">
           <div className="bg-white p-12 rounded-[3rem] shadow-sm border border-slate-100 h-full">
              <h3 className="text-3xl font-bold brand-font text-slate-800 mb-8">Send an Inquiry</h3>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="text-xs font-bold uppercase tracking-widest text-slate-400 px-4">Full Name</label>
                       <input type="text" placeholder="Dr. John Doe" className="w-full px-8 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#6B8E23]/20" />
                    </div>
                    <div className="space-y-2">
                       <label className="text-xs font-bold uppercase tracking-widest text-slate-400 px-4">Email Address</label>
                       <input type="email" placeholder="john@example.com" className="w-full px-8 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#6B8E23]/20" />
                    </div>
                 </div>
                 <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-400 px-4">Subject</label>
                    <select className="w-full px-8 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#6B8E23]/20">
                       <option>Product Inquiry</option>
                       <option>Medical Consultation</option>
                       <option>Bulk Orders</option>
                       <option>General Feedback</option>
                    </select>
                 </div>
                 <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-400 px-4">Your Message</label>
                    <textarea rows={5} placeholder="How can we help you today?" className="w-full px-8 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#6B8E23]/20 resize-none"></textarea>
                 </div>
                 <button className="w-full py-5 bg-[#6B8E23] text-white rounded-2xl font-bold shadow-xl shadow-green-100 flex items-center justify-center gap-3 hover:scale-[1.01] transition-all">
                    Send Message <Send size={20} />
                 </button>
              </form>
           </div>
        </div>
      </div>

      {/* Map Section */}
      <section className="max-w-7xl mx-auto px-6 mt-32">
         <div className="h-[400px] w-full rounded-[3rem] overflow-hidden glass shadow-2xl relative">
            {/* Placeholder for real map */}
            <div className="absolute inset-0 bg-[#F5F5DC] flex items-center justify-center flex-col text-slate-400">
               <MapPin size={48} className="mb-4 text-[#6B8E23]" />
               <p className="text-lg font-bold brand-font text-slate-800">Visit Our Holistic Center</p>
               <p className="max-w-xs text-center">Mumbai Medical District, Herb Lane 42</p>
               <div className="mt-8 px-6 py-2 glass rounded-full text-xs font-bold tracking-widest uppercase">Embedded Map Display</div>
            </div>
            <img src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover opacity-20 pointer-events-none" alt="Map Background" />
         </div>
      </section>
    </motion.div>
  );
};

export default Contact;
