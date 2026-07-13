"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plane, Fish, Globe, Laptop, X } from 'lucide-react'; // প্রাসঙ্গিক আইকনগুলো ইমপোর্ট করা হয়েছে

export default function Hero() {
  const [selectedVertical, setSelectedVertical] = useState(null);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // আপনার ফাইনাল লেআউট অনুযায়ী ওয়ান-টু-ওয়ান কন্টেন্ট ম্যাপিং
  const verticals = [
    { 
      name: "NSM Tours & Travels", 
      icon: <Plane className="text-[#d4af37]" size={18} />,
      modalIcon: <Plane className="text-[#d4af37]" size={32} />,
      details: (
        <ul className="space-y-2 text-slate-300 text-sm md:text-base list-disc list-inside">
          <li>Worldwide Air Ticketing</li>
          <li>Visa Processing (Tourist & Business)</li>
          <li>Hajj, Umrah & Islamic Tourism Packages</li>
          <li>Student Visa & Admission Support</li>
        </ul>
      )
    },
    { 
      name: "NSM Agro & Fisheries", 
      icon: <Fish className="text-[#d4af37]" size={18} />,
      modalIcon: <Fish className="text-[#d4af37]" size={32} />,
      details: (
        <div className="space-y-3 text-slate-300 text-sm md:text-base">
          <p><strong>Commercial Aquaculture Operations</strong> Managing ongoing, large-scale multi-species fish farming and modern sustainable agricultural supply chains.</p>
          <p><strong>International Safe Food Export</strong> Strategically developing premium, chemical-free aquaculture products aimed at meeting strict global bio-safety and compliance standards for international food export markets.</p>
          <p><strong>Eco-Friendly Production</strong> Implementing advanced eco-friendly pond management to ensure the highest quality trace-certified food production.</p>
        </div>
      )
    },
    { 
      name: "NSM Trading", 
      icon: <Globe className="text-[#d4af37]" size={18} />,
      modalIcon: <Globe className="text-[#d4af37]" size={32} />,
      details: (
        <div className="space-y-3 text-slate-300 text-sm md:text-base">
          <p><strong>International Import & Export Operations</strong> Facilitating global trade, bulk commodity sourcing, and seamless cross-border supply chain management.</p>
          <p><strong>Industrial Material Sourcing</strong> Reliable supply and distribution of premium construction materials, including Rod, Cement, and other structural essentials.</p>
          <p><strong>Heavy Logistics Support</strong> Provision of heavy equipment, tractor-trailers, and specialized logistics management for mega infrastructure projects.</p>
        </div>
      )
    },
    { 
      name: "NSM IT(Information Technology)", 
      icon: <Laptop className="text-[#d4af37]" size={18} />,
      modalIcon: <Laptop className="text-[#d4af37]" size={32} />,
      details: (
        <div className="space-y-3 text-slate-300 text-sm md:text-base">
          <p><strong>Software & Web Development</strong> Crafting custom enterprise software solutions, corporate websites, and secure web applications tailored to business needs.</p>
          <p><strong>Online-Based Digital Services</strong> Delivering end-to-end e-commerce solutions, cloud-based platform management, and advanced digital branding services.</p>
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
                Infrastructure & Corporate Consultancy
              </span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight"
            >
              NSM <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#d4af37]">Strategic Liaison</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg text-slate-300 max-w-2xl leading-relaxed"
            >
              Bridging Opportunities, Securing Compliances, and Powering Global Ventures.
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
            <div className="absolute top-0 left-10 right-10 h-[1px] bg-gradient-to-r from-transparent via-[#d4af37]/40 to-transparent"></div>
            
            <h3 className="text-[#d4af37] text-xs font-bold uppercase tracking-widest mb-2">NSM Group Structure</h3>
            <p className="text-white text-lg font-semibold mb-6 leading-snug">
              Delivering institutional-grade operations across our strategic ventures.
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

      {/* --- Dynamic Modal Structure --- */}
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
              {/* <button 
                onClick={() => setSelectedVertical(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white p-1.5 bg-slate-800 rounded-lg border border-slate-700/50 transition-all"
              >
                <X size={18} />
              </button> */}

              <div className="flex items-center space-x-4 mb-5 border-b border-slate-700/50 pb-4">
                <div className="p-3 bg-slate-900 rounded-xl border border-slate-700">
                  {selectedVertical.modalIcon}
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#d4af37]">NSM Global Ventures</span>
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
                  Close Window
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}