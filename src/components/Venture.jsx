"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Handshake, BarChart3, Compass, ShieldCheck } from 'lucide-react';

export default function Services() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const capabilitiesData = [
    {
      id: "01",
      title: "Strategic Liaison",
      icon: <Handshake className="text-[#d4af37]" size={22} />,
      desc: "Establishing policy-driven, strategic communications and high-level protocol management across major public, private, and institutional sectors."
    },
    {
      id: "02",
      title: "Project Feasibility",
      icon: <BarChart3 className="text-[#d4af37]" size={22} />,
      desc: "Conducting rigorous financial, technical, and environmental feasibility studies alongside market data analyses for mega infrastructure projects."
    },
    {
      id: "03",
      title: "Market Entry Strategy",
      icon: <Compass className="text-[#d4af37]" size={22} />,
      desc: "Formulating effective market entry roadmaps backed by competitive intelligence and compliance auditing tailored to local regulations."
    },
    {
      id: "04",
      title: "Risk & Compliance",
      icon: <ShieldCheck className="text-[#d4af37]" size={22} />,
      desc: "Delivering comprehensive safety audits, legal advisory, and operational risk assessment aligned with international OSHA/IOSH guidelines."
    }
  ];

  return (
    <section id="services" className="py-24 bg-[#0f172a] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header - Left Aligned exactly like screenshot */}
        <div className="text-left max-w-4xl mb-16">
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white tracking-tight leading-tight mb-4">
            Strategic Liaison & Corporate <br className="hidden sm:inline" /> Consultancy
          </h1>
          <p className="text-slate-400 text-base sm:text-lg max-w-3xl leading-relaxed font-normal">
            Four core capabilities that anchor our practice — engineered for enterprises operating at the intersection of policy, institutions and international standards.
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
              {/* Left Side: Icon with subtle golden accent border */}
              <div className="p-3 bg-[#0f172a] border border-slate-800 rounded-lg shrink-0 group-hover:border-[#d4af37]/40 transition-colors shadow-inner">
                {item.icon}
              </div>
              
              {/* Right Side: Text Contents */}
              <div className="space-y-1.5">
                {/* Badge Number */}
                <div className="text-[11px] font-bold tracking-widest text-slate-500 uppercase flex items-center space-x-1.5">
                  <span className="text-[#d4af37]/80">{item.id}</span>
                  <span>·</span>
                  <span>Capability</span>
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