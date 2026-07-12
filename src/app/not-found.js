"use client"; 

import React from 'react';
import { motion } from 'framer-motion';
import { Home, AlertTriangle } from 'lucide-react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0f172a] flex flex-col items-center justify-center relative overflow-hidden px-4">
      
      {/* Background Luxury Decorative Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(30,41,59,0.4),transparent_70%)]"></div>
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-950/20 rounded-full filter blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-amber-950/10 rounded-full filter blur-3xl pointer-events-none"></div>

      <div className="relative z-10 text-center max-w-md w-full">
        
        {/* Animated Warning Icon */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 100, damping: 15 }}
          className="inline-flex p-4 bg-[#121b2e]/60 border border-slate-800/80 rounded-2xl text-[#d4af37] mb-6 shadow-xl shadow-black/30"
        >
          <AlertTriangle size={48} className="stroke-[1.5]" />
        </motion.div>

        {/* Big 404 Text with Golden Gradient */}
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-8xl font-sans font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#d4af37] mb-2"
        >
          404
        </motion.h1>

        {/* Message Heading */}
        <motion.h2 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-xl sm:text-2xl font-serif font-bold text-white tracking-wide mb-3"
        >
          Page Not Found
        </motion.h2>

        {/* Subtext */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-slate-400 text-sm leading-relaxed mb-8 px-4"
        >
          The corporate gateway or resource you are looking for might have been removed, changed, or is temporarily unavailable.
        </motion.p>

        {/* Back to Home Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Link href="/">
            <motion.button
              whileHover={{ scale: 1.02, brightness: 1.1 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#d4af37] to-[#b89424] text-slate-950 font-bold text-sm tracking-wider uppercase px-6 py-3.5 rounded-xl shadow-lg shadow-[#d4af37]/10 transition-all hover:shadow-[#d4af37]/20"
            >
              <Home size={16} className="stroke-[2.5]" />
              <span>Return to Headquarters</span>
            </motion.button>
          </Link>
        </motion.div>

      </div>

      {/* Corporate Footnote */}
      <div className="absolute bottom-8 left-0 right-0 text-center text-[10px] font-bold tracking-widest text-slate-600 uppercase">
        NSM International Standards Security
      </div>

    </div>
  );
}