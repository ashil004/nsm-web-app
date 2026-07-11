"use client";

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false); 
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-[#0f172a]/90 backdrop-blur-md border-b border-slate-800/80 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Logo & Brand Section */}
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => scrollToSection('home')}>
          <div className="h-12 w-12 bg-white rounded-lg p-1 flex items-center justify-center shadow-lg shadow-blue-900/20">
            {/* Make sure logo.png is inside your public/ folder */}
            <img src="/logo.jpeg" alt="NSM Logo" className="object-contain max-h-full" />
          </div>
          <div>
            <span className="text-xl font-bold tracking-wider text-white block">NSM</span>
            <span className="text-xs text-[#d4af37] font-medium tracking-widest uppercase block -mt-1">
              Private Limited
            </span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-8">
          <button onClick={() => scrollToSection('home')} className="text-slate-300 hover:text-[#d4af37] transition-colors font-medium text-sm sm:text-base">
            Home
          </button>
          <button onClick={() => scrollToSection('group-structure')} className="text-slate-300 hover:text-[#d4af37] transition-colors font-medium text-sm sm:text-base">
           Featured Services
          </button>
          <button onClick={() => scrollToSection('services')} className="text-slate-300 hover:text-[#d4af37] transition-colors font-medium text-sm sm:text-base">
            Other Ventures
          </button>
          <button 
            onClick={() => scrollToSection('contact')} 
            className="bg-gradient-to-r from-[#d4af37] to-[#b89424] text-[#0f172a] px-5 py-2.5 rounded-md font-bold hover:shadow-lg hover:shadow-[#d4af37]/20 hover:scale-[1.02] active:scale-[0.98] transition-all text-sm sm:text-base"
          >
            Contact
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)} 
            className="text-slate-400 hover:text-white p-2 transition-colors"
            aria-label="Toggle Menu"
          >
            {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-[#1e293b] border-b border-slate-800 px-4 pt-2 pb-6 space-y-3 shadow-xl animate-fadeIn">
          <button onClick={() => scrollToSection('home')} className="block w-full text-left py-2.5 px-3 rounded-md text-slate-300 hover:bg-slate-800 hover:text-[#d4af37] transition-all">
            Home
          </button>
          <button onClick={() => scrollToSection('services')} className="block w-full text-left py-2.5 px-3 rounded-md text-slate-300 hover:bg-slate-800 hover:text-[#d4af37] transition-all">
            Featured Services
          </button>
          <button onClick={() => scrollToSection('group-structure')} className="block w-full text-left py-2.5 px-3 rounded-md text-slate-300 hover:bg-slate-800 hover:text-[#d4af37] transition-all">
            Other Ventures
          </button>
          <div className="pt-2 px-3">
            <button onClick={() => scrollToSection('contact')} className="w-full text-center bg-[#d4af37] text-[#0f172a] py-2.5 rounded-md font-bold transition-all">
              Contact
            </button>
          </div>
        </div>
      )}
    </header>
  );
}