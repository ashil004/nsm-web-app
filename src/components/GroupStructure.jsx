"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plane, Fish, HardHat, Cpu, Briefcase, Sun, ArrowRight, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext'; // সঠিক পাথ দিন
import { translations } from '@/localeData'; // সঠিক পাথ দিন

// Swiper React components and modules
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';

// Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

export default function GroupStructure() {
  const { lang } = useLanguage();
  const [activeModalData, setActiveModalData] = useState(null);

  const t = translations[lang]?.GroupStructure || translations['en'].GroupStructure;

  const groupData = [
    {
      title: t.item1.title,
      icon: <Briefcase className="text-[#d4af37]" size={20} />,
      desc: t.item1.desc,
      tags: t.item1.tags
    },
    {
      title: t.item2.title,
      icon: <Plane className="text-[#d4af37]" size={20} />,
      desc: t.item2.desc,
      tags: t.item2.tags
    },
    {
      title: t.item3.title,
      icon: <Fish className="text-[#d4af37]" size={20} />,
      desc: t.item3.desc,
      tags: t.item3.tags
    },
    {
      title: t.item4.title,
      icon: <HardHat className="text-[#d4af37]" size={20} />,
      desc: t.item4.desc,
      tags: t.item4.tags
    },
    {
      title: t.item5.title,
      icon: <Cpu className="text-[#d4af37]" size={20} />,
      desc: t.item5.desc,
      tags: t.item5.tags
    },
    {
      title: t.item6.title,
      icon: <Sun className="text-[#d4af37]" size={20} />,
      desc: t.item6.desc,
      tags: t.item6.tags
    }
  ];

  // ৫০ শব্দ বা নির্দিষ্ট ক্যারেক্টার লিমিটে টেক্সট কেটে দেওয়ার জন্য হেল্পার ফাংশন
  const truncateText = (text, limitWords = 15) => {
    const words = text.split(' ');
    if (words.length > limitWords) {
      return words.slice(0, limitWords).join(' ') + '...';
    }
    return text;
  };

  return (
    <section id="group-structure" className="py-24 bg-[#0f172a] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="text-left max-w-2xl">
            <div className="text-xs font-bold tracking-widest text-[#d4af37] uppercase mb-3 flex items-center gap-2">
              <span className="w-4 h-[1px] bg-[#d4af37]"></span>
              {t.badge} 
            </div>
            <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white tracking-tight leading-tight">
              {t.title}
            </h1>
          </div>
          <p className="text-slate-400 text-base max-w-md leading-relaxed font-normal">
            {t.subtitle}
          </p>
        </div>

        {/* Swiper Slider Wrapper */}
        <div className="ventures-swiper-container">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            autoplay={{ 
              delay: 4500, 
              disableOnInteraction: false,
              pauseOnMouseEnter: true 
            }}
            pagination={{ clickable: true }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 2 }
            }}
            className="pb-14 !overflow-visible"
          >
            {groupData.map((item, index) => (
              <SwiperSlide key={index} className="!flex !h-auto">
                <motion.div 
                  whileHover={{ y: -5, borderColor: "rgba(212, 175, 55, 0.3)" }}
                  className="bg-[#121b2e]/60 border border-slate-800/80 p-8 sm:p-10 rounded-xl flex flex-col justify-between hover:bg-[#152037] transition-all duration-300 group w-full h-full min-h-[300px] cursor-grab active:cursor-grabbing"
                >
                  <div className="flex-grow">
                    <div className="flex items-center justify-between mb-6">
                      <div className="p-2.5 bg-[#0f172a] border border-[#d4af37]/20 group-hover:border-[#d4af37]/40 rounded-lg text-[#d4af37] transition-colors">
                        {item.icon}
                      </div>
                      <span className="text-[10px] font-bold tracking-widest text-slate-500 uppercase">
                        NSM GROUP
                      </span>
                    </div>
                    
                    {/* Venture Title */}
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-[#d4af37] transition-colors">
                      {item.title}
                    </h3>
                    
                    {/* Truncated Description */}
                    <p className="text-slate-400 text-sm sm:text-base leading-relaxed mb-6 font-normal">
                      {truncateText(item.desc, 15)}
                    </p>
                  </div>

                  {/* Details Button */}
                  <button 
                    onClick={() => setActiveModalData(item)}
                    className="flex items-center space-x-2 text-[#d4af37] font-semibold text-sm hover:underline w-fit group-hover:translate-x-1 transition-transform"
                  >
                    <span>{t.btn_details}</span>
                    <ArrowRight size={16} />
                  </button>

                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {/* --- Detailed Modal Structure --- */}
      <AnimatePresence>
        {activeModalData && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModalData(null)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="bg-[#1e293b] border border-slate-700/80 rounded-2xl p-6 md:p-8 max-w-lg w-full relative shadow-2xl z-10 max-h-[85vh] overflow-y-auto custom-scrollbar"
            >
              <button 
                onClick={() => setActiveModalData(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white p-1.5 bg-slate-800 rounded-lg border border-slate-700/50 transition-all"
              >
                <X size={18} />
              </button>

              <div className="flex items-center space-x-4 mb-5 border-b border-slate-700/50 pb-4">
                <div className="p-3 bg-slate-900 rounded-xl border border-slate-700 text-[#d4af37]">
                  {activeModalData.icon}
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#d4af37]">{t.modal_badge}</span>
                  <h4 className="text-xl md:text-2xl font-bold text-white leading-tight">{activeModalData.title}</h4>
                </div>
              </div>

              {/* Full Description */}
              <div className="mb-6">
                <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                  {activeModalData.desc}
                </p>
              </div>

              {/* Hidden Keywords / Tags inside Modal */}
              <div className="flex flex-wrap gap-2 pt-5 border-t border-slate-700/50 w-full mb-6">
                {activeModalData.tags.map((tag, tIndex) => (
                  <span 
                    key={tIndex} 
                    className="text-[10px] font-bold tracking-wider text-[#d4af37]/80 bg-[#d4af37]/5 border border-[#d4af37]/20 px-3 py-1.5 rounded uppercase"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex justify-end">
                <button 
                  onClick={() => setActiveModalData(null)}
                  className="px-5 py-2 bg-slate-800 text-sm font-semibold text-white rounded-lg hover:bg-slate-700 transition-all border border-slate-700"
                >
                  {t.btn_close}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Global Swiper Pagination Theme Overrides */}
      <style jsx global>{`
        .ventures-swiper-container .swiper-pagination-bullet {
          background: #475569 !important;
          opacity: 1;
        }
        .ventures-swiper-container .swiper-pagination-bullet-active {
          background: #d4af37 !important;
          width: 24px !important;
          border-radius: 4px !important;
          transition: all 0.3s ease;
        }
      `}</style>
    </section>
  );
}