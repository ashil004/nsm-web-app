"use client";

import React, { useState } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext'; 
import { translations } from '@/localeData'; 

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  
  const { lang, changeLanguage } = useLanguage();
  

  const t = translations[lang]?.Header || translations['en'].Header;

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false); 
  };

  const handleLanguageChange = (e) => {
    changeLanguage(e.target.value);
  };

  const LanguageSelect = () => (
    <div className="flex items-center space-x-1.5 bg-slate-800/60 border border-slate-700/50 rounded-md px-2.5 py-1.5 text-slate-300">
      <Globe size={16} className="text-[#d4af37]" />
      <select 
        value={lang} 
        onChange={handleLanguageChange}
        className="bg-transparent text-xs sm:text-sm font-medium focus:outline-none cursor-pointer text-white"
      >
        <option value="en" className="bg-[#0f172a] text-white">EN</option>
        <option value="bn" className="bg-[#0f172a] text-white">বাংলা</option>
      </select>
    </div>
  );

  return (
    <header className="fixed top-0 left-0 right-0 bg-[#0f172a]/90 backdrop-blur-md border-b border-slate-800/80 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Logo & Brand Section */}
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => scrollToSection('home')}>
          <div className="h-12 w-12 bg-white rounded-lg p-1 flex items-center justify-center shadow-lg shadow-blue-900/20">
            <img src="/logo.jpeg" alt="NSM Logo" className="object-contain max-h-full" />
          </div>
          <div>
            <span className="text-xl font-bold tracking-wider text-white block">NSM</span>
            <span className="text-xs text-[#d4af37] font-medium tracking-widest uppercase block -mt-1">
              {t.pvtLtd}
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
          <button onClick={() => scrollToSection('home')} className="text-slate-300 hover:text-[#d4af37] transition-colors font-medium text-sm lg:text-base">
            {t.home}
          </button>
          <button onClick={() => scrollToSection('group-structure')} className="text-slate-300 hover:text-[#d4af37] transition-colors font-medium text-sm lg:text-base">
            {t.featuredServices}
          </button>
          <button onClick={() => scrollToSection('services')} className="text-slate-300 hover:text-[#d4af37] transition-colors font-medium text-sm lg:text-base">
            {t.otherVentures}
          </button>
          <button 
            onClick={() => scrollToSection('contact')} 
            className="bg-gradient-to-r from-[#d4af37] to-[#b89424] text-[#0f172a] px-4 py-2 rounded-md font-bold hover:shadow-lg hover:shadow-[#d4af37]/20 hover:scale-[1.02] active:scale-[0.98] transition-all text-sm lg:text-base"
          >
            {t.contact}
          </button>

          <LanguageSelect />
        </nav>

        {/* Mobile Menu & Language Selector */}
        <div className="md:hidden flex items-center space-x-4">
          <LanguageSelect />
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)} 
            className="text-slate-400 hover:text-white p-2 transition-colors"
          >
            {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden bg-[#1e293b] border-b border-slate-800 px-4 pt-2 pb-6 space-y-3 shadow-xl">
          <button onClick={() => scrollToSection('home')} className="block w-full text-left py-2.5 px-3 rounded-md text-slate-300 hover:bg-slate-800 hover:text-[#d4af37] transition-all">
            {t.home}
          </button>
          <button onClick={() => scrollToSection('group-structure')} className="block w-full text-left py-2.5 px-3 rounded-md text-slate-300 hover:bg-slate-800 hover:text-[#d4af37] transition-all">
            {t.featuredServices}
          </button>
          <button onClick={() => scrollToSection('services')} className="block w-full text-left py-2.5 px-3 rounded-md text-slate-300 hover:bg-slate-800 hover:text-[#d4af37] transition-all">
            {t.otherVentures}
          </button>
          <div className="pt-2 px-3">
            <button onClick={() => scrollToSection('contact')} className="w-full text-center bg-[#d4af37] text-[#0f172a] py-2.5 rounded-md font-bold transition-all">
              {t.contact}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}