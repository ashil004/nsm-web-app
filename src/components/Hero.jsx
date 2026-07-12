"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Network, FileText, BarChart3, Cpu } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const verticals = [
    { name: "Liaison", icon: <Network className="text-[#d4af37]" size={18} /> },
    { name: "Consultancy", icon: <FileText className="text-[#d4af37]" size={18} /> },
    { name: "Trading", icon: <BarChart3 className="text-[#d4af37]" size={18} /> },
    { name: "Technology", icon: <Cpu className="text-[#d4af37]" size={18} /> }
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
                Strategic Liaison & Corporate Consultancy
              </span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight"
            >
              NSM <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#d4af37]">Private Limited</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg text-slate-300 max-w-2xl leading-relaxed"
            >
              Your strategic partner for high-level government & private sector liaison, mega project feasibility, and international corporate compliance solutions.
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
                Explore Our Ventures
              </button>
              <button 
                onClick={() => scrollToSection('contact')} 
                className="w-full sm:w-auto px-8 py-4 bg-slate-800/80 hover:bg-slate-700 border border-slate-700 rounded-lg font-semibold text-lg text-white transition-all text-center"
              >
                Let's Connect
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
            {/* Subtle Top Glow Line */}
            <div className="absolute top-0 left-10 right-10 h-[1px] bg-gradient-to-r from-transparent via-[#d4af37]/40 to-transparent"></div>
            
            <h3 className="text-[#d4af37] text-xs font-bold uppercase tracking-widest mb-2">Corporate Charter</h3>
            <p className="text-white text-lg font-semibold mb-6 leading-snug">
              Delivering institutional-grade consultancy across four verticals.
            </p>

            {/* Verticals List with Staggered Hover Effect */}
            <div className="space-y-3.5">
              {verticals.map((vertical, index) => (
                <motion.div 
                  key={index}
                  whileHover={{ x: 6, backgroundColor: "rgba(30, 41, 59, 0.9)" }}
                  className="flex items-center space-x-4 bg-slate-900/50 border border-slate-800/80 py-3.5 px-4 rounded-xl transition-all"
                >
                  <div className="p-2 bg-slate-800 rounded-lg shrink-0 border border-slate-700/50">
                    {vertical.icon}
                  </div>
                  <span className="text-slate-200 font-medium tracking-wide sm:text-base text-sm">
                    {vertical.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}