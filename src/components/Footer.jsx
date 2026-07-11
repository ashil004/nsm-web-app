"use client";

import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  
  // Smooth Scroll Helper
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#0b111e] border-t border-slate-800/60 text-slate-400 pt-16 pb-8 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
          
          {/* Column 1: Brand & Bio */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => scrollToSection('home')}>
              <div className="h-10 w-10 bg-white rounded-lg p-1 flex items-center justify-center shadow-md">
                <img src="/logo.jpeg" alt="NSM Logo" className="object-contain max-h-full" />
              </div>
              <div>
                <span className="text-lg font-bold tracking-wider text-white block">NSM</span>
                <span className="text-xs text-[#d4af37] font-medium tracking-widest uppercase block -mt-1">
                  Private Limited
                </span>
              </div>
            </div>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed pt-2">
              Your strategic partner for high-level government & private sector liaison, mega project feasibility, and international corporate compliance solutions.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-white text-sm font-semibold uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => scrollToSection('home')} className="hover:text-[#d4af37] transition-colors text-left">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('group-structure')} className="hover:text-[#d4af37] transition-colors text-left">
                  Featured Services
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('services')} className="hover:text-[#d4af37] transition-colors text-left">
                  Other Ventures
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('contact')} className="hover:text-[#d4af37] transition-colors text-left">
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-white text-sm font-semibold uppercase tracking-wider">Corporate Headquarters</h4>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-[#d4af37] shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  5th floor, Unit-5D, Azad Center, 55, Purana Polton, Dhaka-1000.
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-[#d4af37] shrink-0" />
                <a href="tel:+8801885949969" className="hover:text-[#d4af37] transition-colors">
                  +880 1885 949969
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-[#d4af37] shrink-0" />
                <a href="mailto:marufnsmgroup@gmail.com" className="hover:text-[#d4af37] transition-colors break-all">
                  marufnsmgroup@gmail.com
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Divider Line */}
        <div className="border-t border-slate-800/60 my-6"></div>

        {/* Bottom Copyright Section */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
          <p>&copy; {new Date().getFullYear()} NSM Private Limited. All Rights Reserved.</p>
          <p className="tracking-wide">
            Designed with Premium Executive Theme
          </p>
        </div>

      </div>
    </footer>
  );
}