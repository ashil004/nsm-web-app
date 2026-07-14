"use client";

import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Send, Globe, Loader2, ShieldCheck } from 'lucide-react';
import emailjs from '@emailjs/browser';

import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/localeData';

// WhatsAppIcon-কে প্রপস (যেমন size) পাস করার ব্যবস্থা রাখা হলো
const WhatsAppIcon = ({ size = 20 }) => (
  <svg 
    viewBox="0 0 24 24" 
    width={size} 
    height={size} 
    fill="currentColor" 
    className="text-[#d4af37]"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.455 5.703 1.458h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

export default function Contact() {
  const { lang } = useLanguage();
  // ল্যাঙ্গুয়েজ অনুযায়ী কন্টাক্ট ডাটা নিয়ে আসা (ফলব্যাক হিসেবে ইংরেজি থাকবে)
  const t = translations[lang]?.Contact || translations['en'].Contact;

  const formRef = useRef(); 
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); 
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '', 
    message: '' 
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      .then((result) => {
        console.log("Email successfully sent!", result.text);
        setSubmitStatus('success');
        setFormData({ name: '', email: '', phone: '', message: '' });
      }, (error) => {
        console.error("Failed to send email...", error.text);
        setSubmitStatus('error');
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ডাইনামিক টাইটেল ব্যবহারের জন্য অ্যারেটি ভেতরে নিয়ে আসা হয়েছে
  const contactInfo = [
    {
      icon: <MapPin className="text-[#d4af37]" size={20} />,
      title: t.office_title, // ডাইনামিক
      details: t.office_desc, // ডাইনামিক
      href: "https://maps.google.com" 
    },
    {
      icon: <Mail className="text-[#d4af37]" size={20} />,
      title: t.email_title, // ডাইনামিক
      details: "marufnsmgroup@gmail.com",
      href: "mailto:marufnsmgroup@gmail.com"
    },
    {
      icon: <WhatsAppIcon size={20} />,
      title: t.phone_title, // ডাইনামিক
      details: "+88 01885 949969",
      href: "https://wa.me/8801885949969" 
    }
  ];

  return (
    <section id="contact" className="py-24 bg-[#0f172a] relative overflow-hidden">
      {/* Background Decorative Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(30,41,59,0.4),transparent_50%)]"></div>
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-blue-950/20 rounded-full filter blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-left max-w-2xl mb-16">
          <div className="text-xs font-bold tracking-widest text-[#d4af37] uppercase mb-3 flex items-center gap-2">
            <span className="w-4 h-[1px] bg-[#d4af37]"></span>
            {t.badge} {/* ডাইনামিক */}
          </div>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white tracking-tight leading-tight">
            {t.title_part1} <br />& {t.title_part2} {/* ডাইনামিক */}
          </h1>
        </div>

        {/* 2-Column Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Founder Profile & Contact Details */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              {/* Premium Luxury Founder Card */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-[#121b2e]/40 border-l-2 border-[#d4af37] border-y border-r border-slate-800/80 p-6 rounded-r-xl relative overflow-hidden backdrop-blur-sm shadow-xl"
              >
                <div className="flex items-center space-x-4">
                  <div className="p-2.5 bg-[#0f172a] border border-slate-800 rounded-full text-[#d4af37] shrink-0">
                    <ShieldCheck size={22} className="stroke-[1.5]" />
                  </div>
                  <div>
                    <p className="text-xl font-serif font-bold text-white tracking-wide">
                      {t.founder_name} {/* ডাইনামিক */}
                    </p>
                    <h4 className="text-xs font-semibold tracking-wider text-[#d4af37] uppercase mt-0.5">
                      {t.founder_title} {/* ডাইনামিক */}
                    </h4>
                  </div>
                </div>
              </motion.div>

              <p className="text-slate-400 text-base leading-relaxed pt-2">
                {t.desc} {/* ডাইনামিক */}
              </p>

              {/* Contact Cards List */}
              <div className="space-y-4 pt-2">
                {contactInfo.map((info, idx) => {
                  const CardWrapper = info.href ? 'a' : 'div';
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: idx * 0.1 }}
                    >
                      <CardWrapper
                        href={info.href}
                        target={info.href && info.href.startsWith('http') ? '_blank' : undefined}
                        rel={info.href && info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className={`bg-[#121b2e]/60 border border-slate-800/80 p-5 rounded-xl flex items-start space-x-4 transition-all duration-300 block ${
                          info.href ? 'hover:border-[#d4af37]/40 cursor-pointer hover:bg-[#152037]' : ''
                        }`}
                      >
                        <div className="p-3 bg-[#0f172a] border border-slate-800 rounded-lg text-[#d4af37] shrink-0 mt-0.5">
                          {info.icon}
                        </div>
                        <div>
                          <h4 className="text-xs font-bold tracking-wider text-slate-500 uppercase mb-1">
                            {info.title}
                          </h4>
                          <p className="text-white font-medium text-sm sm:text-base leading-relaxed break-words">
                            {info.details}
                          </p>
                        </div>
                      </CardWrapper>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Corporate Badge Info */}
            <div className="pt-6 flex items-center space-x-2 text-slate-500 text-xs font-bold tracking-widest uppercase mt-auto">
              <Globe size={14} className="text-[#d4af37]" />
              <span>{t.compliance_badge}</span> {/* ডাইনামিক */}
            </div>
          </div>

          {/* Right Column: Premium Contact Form */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bg-[#121b2e]/40 border border-slate-800/80 p-8 sm:p-10 rounded-2xl relative backdrop-blur-sm flex flex-col h-full"
          >
            {/* Alerts - ডাইনামিক টেক্সট */}
            {submitStatus === 'success' && (
              <div className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-lg text-emerald-400 text-sm font-medium">
                {t.alert_success}
              </div>
            )}
            {submitStatus === 'error' && (
              <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/30 rounded-lg text-rose-400 text-sm font-medium">
                {t.alert_error}
              </div>
            )}

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6 flex flex-col flex-1 justify-between">
              <div className="space-y-6 flex-1 flex flex-col justify-center">
                {/* Name Input Field */}
                <div className="space-y-2">
                  <label className="text-xs font-bold tracking-wider text-slate-400 uppercase">{t.label_name}</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={t.placeholder_name}
                    className="w-full bg-[#0f172a] border border-slate-800 rounded-lg px-4 py-3.5 text-white text-sm focus:outline-none focus:border-[#d4af37]/50 transition-colors placeholder:text-slate-600"
                  />
                </div>

                {/* Email & Phone Input Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Corporate Email Input */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold tracking-wider text-slate-400 uppercase">{t.label_email}</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder={t.placeholder_email}
                      className="w-full bg-[#0f172a] border border-slate-800 rounded-lg px-4 py-3.5 text-white text-sm focus:outline-none focus:border-[#d4af37]/50 transition-colors placeholder:text-slate-600"
                    />
                  </div>

                  {/* Phone Number Input */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold tracking-wider text-slate-400 uppercase">{t.label_phone}</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder={t.placeholder_phone}
                      className="w-full bg-[#0f172a] border border-slate-800 rounded-lg px-4 py-3.5 text-white text-sm focus:outline-none focus:border-[#d4af37]/50 transition-colors placeholder:text-slate-600"
                    />
                  </div>
                </div>

                {/* Message Input */}
                <div className="space-y-2 flex-1 flex flex-col">
                  <label className="text-xs font-bold tracking-wider text-slate-400 uppercase">{t.label_message}</label>
                  <textarea
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={t.placeholder_message}
                    className="w-full bg-[#0f172a] border border-slate-800 rounded-lg px-4 py-3.5 text-white text-sm focus:outline-none focus:border-[#d4af37]/50 transition-colors placeholder:text-slate-600 resize-none flex-1 min-h-[140px]"
                  ></textarea>
                </div>
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: isSubmitting ? 1 : 1.01 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.99 }}
                className={`w-full bg-gradient-to-r from-[#d4af37] to-[#b89424] text-slate-950 font-bold text-sm tracking-wider uppercase py-4 rounded-lg flex items-center justify-center space-x-2 transition-all shadow-lg shadow-[#d4af37]/10 mt-auto ${isSubmitting ? 'opacity-70 cursor-not-allowed' : 'hover:brightness-110'}`}
              >
                {isSubmitting ? (
                  <>
                    <span>{t.btn_submitting}</span>
                    <Loader2 size={14} className="animate-spin" />
                  </>
                ) : (
                  <>
                    <span>{t.btn_submit}</span>
                    <Send size={14} className="stroke-[2.5]" />
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>

        </div>

      </div>
    </section>
  );
}