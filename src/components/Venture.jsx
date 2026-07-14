"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Handshake, 
  BarChart3, 
  Compass, 
  ShieldCheck, 
  Building2, 
  Briefcase, 
  FileCheck 
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext'; 
import { translations } from '@/localeData'; 

export default function Services() {
  const { lang } = useLanguage();
  const t = translations[lang]?.Services || translations['en'].Services;

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  
  const capabilitiesData = [
    {
      id: "01",
      title: t.item1.title,
      icon: <Handshake className="text-[#d4af37]" size={22} />,
      desc: t.item1.desc
    },
    {
      id: "02",
      title: t.item2.title,
      icon: <BarChart3 className="text-[#d4af37]" size={22} />,
      desc: t.item2.desc
    },
    {
      id: "03",
      title: t.item3.title,
      icon: <Compass className="text-[#d4af37]" size={22} />,
      desc: t.item3.desc
    },
    {
      id: "04",
      title: t.item4.title,
      icon: <ShieldCheck className="text-[#d4af37]" size={22} />,
      desc: t.item4.desc
    },
    {
      id: "05",
      title: t.item5.title,
      icon: <Building2 className="text-[#d4af37]" size={22} />,
      desc: t.item5.desc
    },
    {
      id: "06",
      title: t.item6.title,
      icon: <Briefcase className="text-[#d4af37]" size={22} />,
      desc: t.item6.desc
    },
    {
      id: "07",
      title: t.item7.title,
      icon: <FileCheck className="text-[#d4af37]" size={22} />,
      desc: t.item7.desc
    }
  ];

  return (
    <section id="services" className="py-24 bg-[#0f172a] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-left max-w-4xl mb-16">
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white tracking-tight leading-tight mb-4">
            {t.title_part1} <br className="hidden sm:inline" /> {t.title_part2}
          </h1>
          <p className="text-slate-400 text-base sm:text-lg max-w-3xl leading-relaxed font-normal">
            {t.subtitle}
          </p>
        </div>

        {/* 2-Column Horizontal Card Layout Structure */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {capabilitiesData.map((item, index) => (
            <motion.div 
              key={index}
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ y: -4, borderColor: "rgba(212, 175, 55, 0.3)" }}
              className="bg-[#121b2e]/60 border border-slate-800/80 p-6 sm:p-8 rounded-xl flex items-start space-x-5 hover:bg-[#152037] transition-all duration-300 group"
            >
              {/* Left Side: Icon */}
              <div className="p-3 bg-[#0f172a] border border-slate-800 rounded-lg shrink-0 group-hover:border-[#d4af37]/40 transition-colors shadow-inner">
                {item.icon}
              </div>
              
              {/* Right Side: Text Contents */}
              <div className="space-y-1.5">
                {/* Badge Number */}
                <div className="text-[11px] font-bold tracking-widest text-slate-500 uppercase flex items-center space-x-1.5">
                  <span className="text-[#d4af37]/80">{item.id}</span>
                  <span>·</span>
                  <span>{t.capability_badge}</span>
                </div>
                
                {/* Capability Title */}
                <h3 className="text-xl font-bold text-white tracking-wide group-hover:text-[#d4af37] transition-colors">
                  {item.title}
                </h3>
                
                {/* Description */}
                <p className="text-slate-400 text-sm sm:text-base leading-relaxed pt-1">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}