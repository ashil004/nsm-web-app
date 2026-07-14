"use client";

import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/localeData';

// কাস্টম গোল্ডেন ফেসবুক আইকন (নিরাপদ SVG)
const FacebookIcon = ({ size = 20 }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="currentColor"
    className="transition-colors"
  >
    <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
  </svg>
);

// কাস্টম গোল্ডেন লিঙ্কডইন আইকন (নিরাপদ SVG)
const LinkedinIcon = ({ size = 20 }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="currentColor"
    className="transition-colors"
  >
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
);

// কাস্টম গোল্ডেন হোয়াটসঅ্যাপ আইকন
const WhatsAppIcon = ({ size = 20 }) => (
  <svg 
    viewBox="0 0 24 24" 
    width={size} 
    height={size} 
    fill="currentColor"
    className="transition-colors"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.455 5.703 1.458h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

export default function Footer() {
  const { lang } = useLanguage();
  
  // ট্রান্সলেশন অবজেক্ট থেকে কন্টেন্ট লোড করা
  const t = translations[lang]?.Footer || translations['en'].Footer;
  const navT = translations[lang]?.Header || translations['en'].Header;

  // Smooth Scroll Helper
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // সোশ্যাল মিডিয়া ডাটা সেটআপ (কাস্টম SVG কম্পোনেন্ট ব্যবহার করা হয়েছে)
  const socialLinks = [
    {
      name: 'Facebook',
      icon: <FacebookIcon size={18} />,
      href: 'https://facebook.com', // এখানে ফেসবুক পেজের আসল লিঙ্ক দিন
      hoverClass: 'hover:text-blue-500 hover:border-blue-500/30 hover:bg-blue-500/5'
    },
    {
      name: 'LinkedIn',
      icon: <LinkedinIcon size={18} />,
      href: 'https://linkedin.com', // এখানে লিঙ্কডইন আইডির আসল লিঙ্ক দিন
      hoverClass: 'hover:text-sky-500 hover:border-sky-500/30 hover:bg-sky-500/5'
    },
    {
      name: 'WhatsApp',
      icon: <WhatsAppIcon size={18} />,
      href: 'https://wa.me/8801885949969', // আপনার হোয়াটস্অ্যাপ লিঙ্ক
      hoverClass: 'hover:text-[#d4af37] hover:border-[#d4af37]/30 hover:bg-[#d4af37]/5'
    }
  ];

  return (
    <footer className="bg-[#0b111e] border-t border-slate-800/60 text-slate-400 pt-16 pb-8 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
          
          {/* Column 1: Brand, Bio & Social Media */}
          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => scrollToSection('home')}>
              <div className="h-10 w-10 bg-white rounded-lg p-1 flex items-center justify-center shadow-md">
                <img src="/logo.jpeg" alt="NSM Logo" className="object-contain max-h-full" />
              </div>
              <div>
                <span className="text-lg font-bold tracking-wider text-white block">NSM</span>
                <span className="text-xs text-[#d4af37] font-medium tracking-widest uppercase block -mt-1">
                  {navT.pvtLtd}
                </span>
              </div>
            </div>
            
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              {t.bio}
            </p>

            {/* Social Media Links Section */}
            <div className="flex items-center space-x-3 pt-2">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-2.5 bg-[#0e1726] border border-slate-800 rounded-lg text-slate-500 transition-all duration-300 flex items-center justify-center ${social.hoverClass}`}
                  title={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-white text-sm font-semibold uppercase tracking-wider">
              {t.quick_links}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => scrollToSection('home')} className="hover:text-[#d4af37] transition-colors text-left">
                  {navT.home}
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('services')} className="hover:text-[#d4af37] transition-colors text-left">
                  {navT.featuredServices}
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('group-structure')} className="hover:text-[#d4af37] transition-colors text-left">
                  {navT.otherVentures}
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('contact')} className="hover:text-[#d4af37] transition-colors text-left">
                  {navT.contact}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-white text-sm font-semibold uppercase tracking-wider">
              {t.corporate_hq}
            </h4>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-[#d4af37] shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  {t.office_desc}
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
          <p>&copy; {new Date().getFullYear()} {t.copyright}</p>
          <p className="tracking-wide">
            {t.designed_by}
          </p>
        </div>

      </div>
    </footer>
  );
}