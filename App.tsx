
import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Facilities from './components/Facilities';
import PlanChatbot from './components/PlanChatbot';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-cyan-400 selection:text-black">
      {/* Background patterns */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
      
      {/* Custom trailing cursor effect */}
      <div 
        className="fixed w-4 h-4 bg-cyan-400 rounded-full pointer-events-none z-[9999] mix-blend-difference hidden md:block transition-transform duration-100"
        style={{ transform: `translate(${mousePos.x - 8}px, ${mousePos.y - 8}px)` }}
      ></div>
      <div 
        className="fixed w-12 h-12 border border-cyan-400/30 rounded-full pointer-events-none z-[9999] hidden md:block transition-transform duration-300 ease-out"
        style={{ transform: `translate(${mousePos.x - 24}px, ${mousePos.y - 24}px)` }}
      ></div>

      <Navbar />
      
      <main className="relative z-10">
        <Hero />
        
        <div className="relative">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent"></div>
          <Features />
        </div>

        <Facilities />
        
        <div className="relative">
           {/* Ambient secondary glow */}
           <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/5 blur-[150px] pointer-events-none"></div>
           <PlanChatbot />
        </div>

        <Contact />
      </main>

      <Footer />
      
      {/* System status indicator */}
      <div className="fixed bottom-8 left-8 z-[100] hidden lg:flex items-center gap-4 px-5 py-2 glass rounded-2xl border-white/5 shadow-2xl backdrop-blur-3xl group transition-all hover:border-cyan-400/30">
        <div className="relative">
           <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping absolute"></div>
           <div className="w-2 h-2 rounded-full bg-cyan-400 relative"></div>
        </div>
        <div className="flex flex-col">
           <span className="text-[9px] text-white/70 font-orbitron tracking-widest uppercase font-black">Vajra OS v2.4.0</span>
           <span className="text-[8px] text-gray-500 uppercase font-bold">Node: NCR-HQ-GURGAON</span>
        </div>
      </div>
    </div>
  );
};

export default App;
