"use client";

import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

export default function WelcomePage({ onComplete }) {
  
  // ভিডিওর টাইমিং অনুযায়ী ৮ সেকেন্ড পর মূল ওয়েবসাইটটি লোড হবে
  useEffect(() => {
    const timer = setTimeout(() => {
      if (onComplete) onComplete();
    }, 8000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  
  const containerVariants = {
    animate: {
      transition: {
        staggerChildren: 0.25, 
      }
    }
  };

  const logoVariants = {
    initial: { opacity: 0, scale: 0.5, x: -20 },
    animate: { 
      opacity: 1, 
      scale: 1, 
      x: 0,
      transition: { duration: 0.7, ease: "easeOut" } 
    }
  };

  
  const letterVariants = {
    initial: { opacity: 0, x: 30, scale: 0.8 },
    animate: { 
      opacity: 1, 
      x: 0, 
      scale: 1,
      transition: { type: "spring", stiffness: 120, damping: 14 } 
    }
  };

  
  const subtitleVariants = {
    initial: { opacity: 0, y: 15 },
    animate: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut", delay: 1.4 } 
    }
  };

  
  const taglineVariants = {
    initial: { opacity: 0 },
    animate: { 
      opacity: 0.8, 
      transition: { duration: 0.8, delay: 1.8 } 
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0f172a] overflow-hidden">
      
      
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(30,41,59,0.4),transparent_70%)]"></div>
      
      
      <motion.div 
        variants={containerVariants}
        initial="initial"
        animate="animate"
        className="relative z-10 flex flex-col items-center justify-center max-w-xl w-full px-6 text-center"
      >
        
        
        <div className="flex items-center justify-center space-x-5 mb-4">
          
          
          <motion.div 
            variants={logoVariants}
            className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border border-slate-800 bg-[#0f172a] flex items-center justify-center shadow-lg shadow-black/40 select-none shrink-0"
          >
            <img 
              src="/logo.jpeg" 
              alt="NSM Logo Icon" 
              className="w-full h-full object-cover" 
            />
          </motion.div>

          
          <div className="flex font-sans font-black text-5xl sm:text-6xl tracking-tight select-none">
            <motion.span variants={letterVariants} className="text-white">N</motion.span>
            <motion.span variants={letterVariants} className="text-[#d4af37]">S</motion.span>
            <motion.span variants={letterVariants} className="text-white">M</motion.span>
          </div>

        </div>

        
        <motion.div 
          variants={subtitleVariants}
          className="font-serif text-lg sm:text-xl font-bold tracking-widest uppercase mt-2 select-none border-t border-slate-800/80 pt-3 w-52 sm:w-60 mx-auto text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#d4af37]"
        >
          Private Limited
        </motion.div>

        
        <motion.p 
          variants={taglineVariants}
          className="text-xs sm:text-sm font-medium tracking-wide text-slate-400 max-w-sm sm:max-w-md mx-auto mt-4 leading-relaxed px-4 select-none italic font-sans"
        >
          "Bridging Opportunities, Securing Compliances, and Powering Global Ventures."
        </motion.p>

        
        <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-40 h-[2px] bg-slate-800 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 8, ease: "linear" }}
            className="h-full bg-gradient-to-r from-[#d4af37] to-amber-500"
          />
        </div>

      </motion.div>
    </div>
  );
}