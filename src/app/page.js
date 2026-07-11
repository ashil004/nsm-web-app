"use client";

import React, { useState, useEffect } from 'react';
import WelcomePage from '@/components/WelcomePage';
import Hero from "@/components/Hero";
import Venture from "@/components/Venture";
import MarqueeSection from "@/components/MarqueeSection";
import GroupStructure from "@/components/GroupStructure";
import Contact from "@/components/Contact";

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    
    const timer = setTimeout(() => {
      setLoading(false);
    }, 4000);

    
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      
      {loading ? (
        <WelcomePage />
      ) : (
        
        <main className="bg-[#0f172a] min-h-screen text-white">
          <Hero />
          <Venture />
          <MarqueeSection />
          <GroupStructure />
          <Contact />
        </main>
      )}
    </>
  );
}