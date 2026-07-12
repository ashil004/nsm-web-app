"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Plane, Fish, HardHat, Cpu, Briefcase, Sun } from 'lucide-react';

// Swiper React components and modules
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';

// Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

export default function GroupStructure() {
   const groupData = [
  {
    title: "NSM Strategic Liaison & Consultancy",
    icon: <Briefcase className="text-[#d4af37]" size={20} />,
    desc: "International Corporate Liaison, Foreign JV Matchmaking, and Govt. relations. Specializing in Higher-Class Contractor Licensing, Public-Private Partnership (PPP) facilitation, and comprehensive Tender Management for mega projects.",
    tags: ["CORPORATE LIAISON", "GOVT. RELATIONS", "TENDER MANAGEMENT", "PPP FACILITATION"]
  },
  {
    title: "NSM Tours & Travels",
    icon: <Plane className="text-[#d4af37]" size={20} />,
    desc: "Comprehensive worldwide air ticketing, global Visa Processing (Tourist & Business), premium Hajj, Umrah & Islamic Tourism packages, along with global Student Visa & Institutional Admission support.",
    tags: ["AIR TICKETING", "VISA PROCESSING", "HAJJ & UMRAH", "STUDENT VISA"]
  },
  {
    title: "NSM Agro & Fisheries",
    icon: <Fish className="text-[#d4af37]" size={20} />,
    desc: "Large-scale commercial multi-species aquaculture operations, eco-friendly production management, and premium chemical-free safe food production strategically compliant for international export markets.",
    tags: ["AQUACULTURE", "SAFE FOOD EXPORT", "ECO FARMING"]
  },
  {
    title: "NSM Import, Export & Trading",
    icon: <HardHat className="text-[#d4af37]" size={20} />,
    desc: "Facilitating high-volume international import-export operations, global commodity trading, industrial bulk sourcing (Rod, Cement, and structural essentials), and managing heavy logistical supply chains for mega infrastructure developments",
    tags: ["IMPORT & EXPORT", "GLOBAL TRADING", "INDUSTRIAL SOURCING", "HEAVY LOGISTICS"]
  },
  {
    title: "NSM IT (Information Technology)",
    icon: <Cpu className="text-[#d4af37]" size={20} />,
    desc: "Crafting custom enterprise software solutions, secure corporate web applications, end-to-end e-commerce infrastructure, cloud platform management, and advanced digital branding services.",
    tags: ["SOFTWARE DEVELOPMENT", "E-COMMERCE", "DIGITAL BRANDING"]
  },
  {
    title: "NSM Power (Renewable Energy)",
    icon: <Sun className="text-[#d4af37]" size={20} />,
    desc: "Strategic planning, grid integration, and deployment of large-scale solar power initiatives. Research and development of advanced wind and hydro turbine technology to maximize eco-friendly clean energy production.",
    tags: ["SOLAR SOLUTIONS", "GRID INTEGRATION", "TURBINE POWER"]
  }
];

  return (
    <section id="group-structure" className="py-24 bg-[#0f172a] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="text-left max-w-2xl">
            <div className="text-xs font-bold tracking-widest text-[#d4af37] uppercase mb-3 flex items-center gap-2">
              <span className="w-4 h-[1px] bg-[#d4af37]"></span>
              GROUP STRUCTURE 
            </div>
            <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white tracking-tight leading-tight">
              Other Diversified Ventures
            </h1>
          </div>
          <p className="text-slate-400 text-base max-w-md leading-relaxed font-normal">
            A portfolio of operational branches under the NSM Group — spanning travel, agriculture, trading and technology — each run to the same corporate standard.
          </p>
        </div>

        {/* Swiper Slider Wrapper */}
        <div className="ventures-swiper-container">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            // autoplay অপশনে pauseOnMouseEnter যোগ করা হয়েছে
            autoplay={{ 
              delay: 4000, 
              disableOnInteraction: false,
              pauseOnMouseEnter: true // হোভার করলে স্লাইড অটো-প্লে পজ হবে
            }}
            pagination={{ clickable: true }}
            breakpoints={{
              640: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 2,
              }
            }}
            className="pb-14 !overflow-visible"
          >
            {groupData.map((item, index) => (
              <SwiperSlide key={index} className="!flex !h-auto">
                <motion.div 
                  whileHover={{ y: -5, borderColor: "rgba(212, 175, 55, 0.3)" }}
                  className="bg-[#121b2e]/60 border border-slate-800/80 p-8 sm:p-10 rounded-xl flex flex-col justify-between hover:bg-[#152037] transition-all duration-300 group w-full h-full min-h-[380px] cursor-grab active:cursor-grabbing"
                >
                  {/* Top content wrapper with flex-grow to push tags down */}
                  <div className="flex-grow">
                    {/* Top Meta: Icon, Emoji & Brand Name */}
                    <div className="flex items-center justify-between mb-8">
                      <div className="flex items-center space-x-3">
                        <div className="p-2.5 bg-[#0f172a] border border-[#d4af37]/20 group-hover:border-[#d4af37]/40 rounded-lg text-[#d4af37] transition-colors">
                          {item.icon}
                        </div>
                        <span className="text-2xl">{item.emoji}</span>
                      </div>
                      <span className="text-[10px] font-bold tracking-widest text-slate-500 uppercase">
                        NSM GROUP
                      </span>
                    </div>
                    
                    {/* Venture Title */}
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 group-hover:text-[#d4af37] transition-colors">
                      {item.title}
                    </h3>
                    
                    {/* Description */}
                    <p className="text-slate-400 text-sm sm:text-base leading-relaxed mb-8 font-normal">
                      {item.desc}
                    </p>
                  </div>

                  {/* Keywords/Tags Section */}
                  <div className="flex flex-wrap gap-2 pt-5 border-t border-slate-800/60 w-full mt-auto">
                    {item.tags.map((tag, tIndex) => (
                      <span 
                        key={tIndex} 
                        className="text-[10px] font-bold tracking-wider text-[#d4af37]/80 bg-[#d4af37]/5 border border-[#d4af37]/20 px-3 py-1.5 rounded uppercase"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

      </div>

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