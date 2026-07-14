"use client";

import React from 'react';
import { ShieldCheck, Award, Globe, Briefcase, Zap, Star } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext'; 
import { translations } from '@/localeData'; 

export default function MarqueeSection() {
  const { lang } = useLanguage();
  const t = translations[lang]?.MarqueeSection || translations['en'].MarqueeSection;

  
  const marqueeItems = [
    { icon: <ShieldCheck size={18} />, text: t.item1 },
    { icon: <Award size={18} />, text: t.item2 },
    { icon: <Globe size={18} />, text: t.item3 },
    { icon: <Briefcase size={18} />, text: t.item4 },
    { icon: <Zap size={18} />, text: t.item5 },
    { icon: <Star size={18} />, text: t.item6 },
  ];

  
  const doubleItems = [...marqueeItems, ...marqueeItems];

  return (
    <section className="py-8 bg-[#0b1222] border-y border-slate-800/60 overflow-hidden relative w-full group-marquee">
      
      {/* Left and Right Fade Overlays */}
      <div className="absolute inset-y-0 left-0 w-20 sm:w-40 bg-gradient-to-r from-[#0f172a] to-transparent z-10 pointer-events-none"></div>
      <div className="absolute inset-y-0 right-0 w-20 sm:w-40 bg-gradient-to-l from-[#0f172a] to-transparent z-10 pointer-events-none"></div>

      {/* Marquee Track Container */}
      <div className="flex w-full overflow-hidden">
        <div className="flex space-x-16 whitespace-nowrap marquee-track items-center">
          {doubleItems.map((item, index) => (
            <div 
              key={index} 
              className="flex items-center space-x-3 text-slate-400 font-medium tracking-widest text-xs sm:text-sm uppercase group"
            >
              <div className="text-[#d4af37]/80 group-hover:text-[#d4af37] transition-colors">
                {item.icon}
              </div>
              <span className="group-hover:text-white transition-colors">
                {item.text}
              </span>
              <span className="text-slate-700 font-serif ml-4 select-none">•</span>
            </div>
          ))}
        </div>
      </div>

      {/* Global CSS for Smooth Infinite Sliding */}
      <style jsx global>{`
        @keyframes customMarquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .marquee-track {
          display: flex;
          width: max-content;
          animation: customMarquee 25s linear infinite;
        }

        /* Hover করলে স্লাইডিং পজ (Pause) হবে */
        .group-marquee:hover .marquee-track {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}