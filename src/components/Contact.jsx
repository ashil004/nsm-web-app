"use client";

import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Globe, Loader2 } from 'lucide-react';
import emailjs from '@emailjs/browser';

export default function Contact() {
  const formRef = useRef(); 
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error'
  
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

  const contactInfo = [
    {
      icon: <MapPin className="text-[#d4af37]" size={20} />,
      title: "Corporate Headquarters",
      details: "Dhaka, Bangladesh"
    },
    {
      icon: <Mail className="text-[#d4af37]" size={20} />,
      title: "Email Liaison",
      details: "marufnsmgroup@gmail.com"
    },
    {
      icon: <Phone className="text-[#d4af37]" size={20} />,
      title: "Direct Hotlines",
      details: "+880 1885949969"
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
            CONNECT WITH US
          </div>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white tracking-tight leading-tight">
            Strategic Partnerships <br />& Global Inquiries
          </h1>
        </div>

        {/* 2-Column Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Contact Details & Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-slate-400 text-base sm:text-lg leading-relaxed mb-8">
              Whether you are looking to explore institutional collaborations, trade supply logistics, or enterprise tech ecosystems, our corporate desk is ready to facilitate your requirements.
            </p>

            <div className="space-y-4">
              {contactInfo.map((info, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-[#121b2e]/60 border border-slate-800/80 p-5 rounded-xl flex items-center space-x-4 hover:border-[#d4af37]/20 transition-all duration-300"
                >
                  <div className="p-3 bg-[#0f172a] border border-slate-800 rounded-lg text-[#d4af37] shrink-0">
                    {info.icon}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold tracking-wider text-slate-500 uppercase mb-0.5">
                      {info.title}
                    </h4>
                    <p className="text-white font-medium text-sm sm:text-base">
                      {info.details}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Corporate Badge Info */}
            <div className="pt-6 flex items-center space-x-2 text-slate-500 text-xs font-bold tracking-widest uppercase">
              <Globe size={14} className="text-[#d4af37]" />
              <span>NSM International Standards Compliant</span>
            </div>
          </div>

          {/* Right Column: Premium Contact Form */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bg-[#121b2e]/40 border border-slate-800/80 p-8 sm:p-10 rounded-2xl relative backdrop-blur-sm"
          >
            {/* Alerts */}
            {submitStatus === 'success' && (
              <div className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-lg text-emerald-400 text-sm font-medium">
                Message transmitted successfully! Our corporate desk will liaison with you shortly.
              </div>
            )}
            {submitStatus === 'error' && (
              <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/30 rounded-lg text-rose-400 text-sm font-medium">
                Transmission failed. Please check your network or try again later.
              </div>
            )}

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              
              {/* Name Input Field */}
              <div className="space-y-2">
                <label className="text-xs font-bold tracking-wider text-slate-400 uppercase">Full Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full bg-[#0f172a] border border-slate-800 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-[#d4af37]/50 transition-colors placeholder:text-slate-600"
                />
              </div>

              {/* Email & Phone Input Fields - Grid Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Corporate Email Input */}
                <div className="space-y-2">
                  <label className="text-xs font-bold tracking-wider text-slate-400 uppercase">Corporate Email</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@company.com"
                    className="w-full bg-[#0f172a] border border-slate-800 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-[#d4af37]/50 transition-colors placeholder:text-slate-600"
                  />
                </div>

                {/* Phone Number Input */}
                <div className="space-y-2">
                  <label className="text-xs font-bold tracking-wider text-slate-400 uppercase">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+880 1712-345678"
                    className="w-full bg-[#0f172a] border border-slate-800 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-[#d4af37]/50 transition-colors placeholder:text-slate-600"
                  />
                </div>
              </div>

              {/* Message Input (Subject ফিল্ডটি এর ঠিক উপর থেকে বাদ দেওয়া হয়েছে) */}
              <div className="space-y-2">
                <label className="text-xs font-bold tracking-wider text-slate-400 uppercase">Brief Message</label>
                <textarea
                  name="message"
                  required
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Outline your venture or liaison needs..."
                  className="w-full bg-[#0f172a] border border-slate-800 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-[#d4af37]/50 transition-colors placeholder:text-slate-600 resize-none"
                ></textarea>
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: isSubmitting ? 1 : 1.01 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.99 }}
                className={`w-full bg-gradient-to-r from-[#d4af37] to-[#b89424] text-slate-950 font-bold text-sm tracking-wider uppercase py-4 rounded-lg flex items-center justify-center space-x-2 transition-all shadow-lg shadow-[#d4af37]/10 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : 'hover:brightness-110'}`}
              >
                {isSubmitting ? (
                  <>
                    <span>Transmitting</span>
                    <Loader2 size={14} className="animate-spin" />
                  </>
                ) : (
                  <>
                    <span>Transmit Secure Message</span>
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