"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plane, Fish, Globe, Laptop, X } from 'lucide-react'; 
import { useLanguage } from '@/context/LanguageContext'; // সঠিক পাথ দিন
import { translations } from '@/localeData'; // সঠিক পাথ দিন

export default function Hero() {
  const [selectedVertical, setSelectedVertical] = useState(null);
  const { lang } = useLanguage();

  const t = translations[lang]?.Hero || translations['en'].Hero;

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // ল্যাঙ্গুয়েজ অনুযায়ী ডাইনামিক ডাটা ম্যাপিং
  const verticals = [
    { 
      name: t.travels.name, 
      icon: <Plane className="text-[#d4af37]" size={18} />,
      modalIcon: <Plane className="text-[#d4af37]" size={32} />,
      details: (
        <ul className="space-y-2 text-slate-300 text-sm md:text-base list-disc list-inside">
          <li>{t.travels.li1}</li>
          <li>{t.travels.li2}</li>
          <li>{t.travels.li3}</li>
          <li>{t.travels.li4}</li>
        </ul>
      )
    },
    { 
      name: t.agro.name, 
      icon: <Fish className="text-[#d4af37]" size={18} />,
      modalIcon: <Fish className="text-[#d4af37]" size={32} />,
      details: (
        <div className="space-y-3 text-slate-300 text-sm md:text-base">
          <p><strong className="text-[#d4af37]">{t.agro.title1}</strong> {t.agro.desc1}</p>
          <p><strong className="text-[#d4af37]">{t.agro.title2}</strong> {t.agro.desc2}</p>
          <p><strong className="text-[#d4af37]">{t.agro.title3}</strong> {t.agro.desc3}</p>
        </div>
      )
    },
    { 
      name: t.trading.name, 
      icon: <Globe className="text-[#d4af37]" size={18} />,
      modalIcon: <Globe className="text-[#d4af37]" size={32} />,
      details: (
        <div className="space-y-3 text-slate-300 text-sm md:text-base">
          <p><strong className="text-[#d4af37]">{t.trading.title1}</strong> {t.trading.desc1}</p>
          <p><strong className="text-[#d4af37]">{t.trading.title2}</strong> {t.trading.desc2}</p>
          <p><strong className="text-[#d4af37]">{t.trading.title3}</strong> {t.trading.desc3}</p>
        </div>
      )
    },
    { 
      name: t.it.name, 
      icon: <Laptop className="text-[#d4af37]" size={18} />,
      modalIcon: <Laptop className="text-[#d4af37]" size={32} />,
      details: (
        <div className="space-y-3 text-slate-300 text-sm md:text-base">
          <p><strong className="text-[#d4af37]">{t.it.title1}</strong> {t.it.desc1}</p>
          <p><strong className="text-[#d4af37]">{t.it.title2}</strong> {t.it.desc2}</p>
        </div>
      )
    }
  ];

  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-44 md:pb-36 overflow-hidden flex items-center min-h-screen bg-[#0f172a]">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-900/10 rounded-full filter blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#d4af37]/5 rounded-full filter blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Headline & Descriptions */}
          <div className="lg:col-span-7 text-left space-y-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 bg-slate-800/60 border border-slate-700 rounded-full px-4 py-1.5"
            >
              <span className="w-2 h-2 bg-[#d4af37] rounded-full animate-pulse"></span>
              <span className="text-xs font-medium text-slate-300 uppercase tracking-wider">
                {t.badge}
              </span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight"
            >
              {t.headline_normal} <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#d4af37]">{t.headline_gradient}</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg text-slate-300 max-w-2xl leading-relaxed"
            >
              {t.paragraph}
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center gap-4 pt-4"
            >
              <button 
                onClick={() => scrollToSection('services')} 
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#d4af37] to-[#b89424] text-[#0f172a] rounded-lg font-bold text-lg shadow-xl hover:shadow-[#d4af37]/20 hover:scale-[1.02] transition-all text-center"
              >
                {t.btn_explore}
              </button>
              <button 
                onClick={() => scrollToSection('contact')} 
                className="w-full sm:w-auto px-8 py-4 bg-slate-800/80 hover:bg-slate-700 border border-slate-700 rounded-lg font-semibold text-lg text-white transition-all text-center"
              >
                {t.btn_connect}
              </button>
            </motion.div>
          </div>

          {/* Right Side: Corporate Charter Box */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
            className="lg:col-span-5 bg-[#1e293b]/60 border border-slate-800 p-8 rounded-2xl shadow-2xl relative group hover:border-[#d4af37]/30 transition-all duration-500 backdrop-blur-sm"
          >
            <div className="absolute top-0 left-10 right-10 h-[1px] bg-gradient-to-r from-transparent via-[#d4af37]/40 to-transparent"></div>
            
            <h3 className="text-[#d4af37] text-xs font-bold uppercase tracking-widest mb-2">{t.right_title}</h3>
            <p className="text-white text-lg font-semibold mb-6 leading-snug">
              {t.right_subtitle}
            </p>

            <div className="space-y-3.5">
              {verticals.map((vertical, index) => (
                <motion.div 
                  key={index}
                  whileHover={{ x: 6, backgroundColor: "rgba(30, 41, 59, 0.9)" }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedVertical(vertical)}
                  className="flex items-center space-x-4 bg-slate-900/50 border border-slate-800/80 py-3.5 px-4 rounded-xl transition-all cursor-pointer"
                >
                  <div className="p-2 bg-slate-800 rounded-lg shrink-0 border border-slate-700/50">
                    {vertical.icon}
                  </div>
                  <div className="flex justify-between items-center w-full">
                    <span className="text-slate-200 font-medium tracking-wide sm:text-base text-sm">
                      {vertical.name}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>

      
      <AnimatePresence>
        {selectedVertical && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedVertical(null)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
            />

            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="bg-[#1e293b] border border-slate-700/80 rounded-2xl p-6 md:p-8 max-w-lg w-full relative shadow-2xl z-10 max-h-[85vh] overflow-y-auto custom-scrollbar"
            >
              <div className="flex items-center space-x-4 mb-5 border-b border-slate-700/50 pb-4">
                <div className="p-3 bg-slate-900 rounded-xl border border-slate-700">
                  {selectedVertical.modalIcon}
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#d4af37]">{t.badge_modal}</span>
                  <h4 className="text-xl md:text-2xl font-bold text-white leading-tight">{selectedVertical.name}</h4>
                </div>
              </div>

              {/* Dynamic Details Area */}
              <div className="mb-6">
                {selectedVertical.details}
              </div>

              <div className="flex justify-end border-t border-slate-700/50 pt-4">
                <button 
                  onClick={() => setSelectedVertical(null)}
                  className="px-5 py-2 bg-slate-800 text-sm font-semibold text-white rounded-lg hover:bg-slate-700 transition-all border border-slate-700"
                >
                  {t.btn_close}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}