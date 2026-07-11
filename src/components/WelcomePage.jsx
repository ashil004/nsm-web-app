"use client";

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

export default function WelcomePage() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20 }} 
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 bg-[#0f172a] z-[9999] flex flex-col items-center justify-center select-none"
        >
          
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08),transparent_60%)]"></div>

          <div className="relative text-center space-y-6 px-4">
            
            
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="mb-4 flex justify-center"
            >
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border border-[#d4af37]/30 shadow-[0_0_25px_rgba(212,175,55,0.2)]">
                <Image 
                  src="/logo.jpeg" 
                  alt="NSM Group Logo"
                  fill
                  priority
                  className="object-cover"
                />
              </div>
            </motion.div>

            
            <motion.h1
              initial={{ letterSpacing: "0.1em", opacity: 0 }}
              animate={{ letterSpacing: "0.3em", opacity: 1 }}
              transition={{ duration: 1.5, delay: 0.2 }}
              className="text-2xl sm:text-4xl font-serif font-bold text-white uppercase tracking-widest"
            >
              NSM GROUP
            </motion.h1>

            
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="text-xs sm:text-sm text-[#d4af37] tracking-widest uppercase font-medium max-w-xs mx-auto"
            >
              Shaping Tomorrow's Ventures
            </motion.p>

            
            <div className="w-40 h-[2px] bg-slate-800 mx-auto rounded-full overflow-hidden relative mt-8">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 5, ease: "linear" }} 
                className="h-full bg-gradient-to-r from-[#d4af37] to-[#b89424]"
              ></motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}