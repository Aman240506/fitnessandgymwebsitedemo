
import React, { useEffect, useRef } from 'react';

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (containerRef.current) {
        const scrolled = window.scrollY;
        const rotate = scrolled * 0.1;
        const translate = scrolled * 0.3;
        const scale = 1 - (scrolled * 0.0005);
        containerRef.current.style.transform = `perspective(1200px) rotateX(${rotate}deg) translateY(${translate}px) scale(${Math.max(scale, 0.8)})`;
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (glowRef.current) {
        const x = e.clientX;
        const y = e.clientY;
        glowRef.current.style.transform = `translate(${x - 300}px, ${y - 300}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <section id="hero" className="relative h-[120vh] flex flex-col items-center justify-start pt-48 overflow-hidden">
      {/* Interactive dynamic glow */}
      <div 
        ref={glowRef}
        className="fixed top-0 left-0 w-[600px] h-[600px] bg-cyan-500/10 blur-[150px] rounded-full pointer-events-none z-0 transition-transform duration-700 ease-out"
      ></div>

      <div ref={containerRef} className="relative z-10 text-center px-4 transition-transform duration-100 ease-linear">
        <div className="inline-block px-4 py-1 rounded-full border border-cyan-500/20 bg-cyan-500/5 mb-6 backdrop-blur-md">
           <span className="text-cyan-400 font-bold tracking-[0.4em] uppercase text-[10px] md:text-xs">Ascend to Divine Form</span>
        </div>
        
        <h1 className="font-orbitron text-7xl md:text-[10rem] font-black mb-6 leading-none tracking-tighter">
          VAJRA<br /> 
          <span className="gradient-text italic">STRENGTH</span>
        </h1>
        
        <p className="max-w-xl mx-auto text-gray-400 text-lg md:text-xl mb-12 font-light leading-relaxed">
          India's most advanced biometric-integrated strength facility. 
          Where ancient grit meets futuristic AI-driven protocols.
        </p>
        
        <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
          <button 
            onClick={() => document.getElementById('ai-plan')?.scrollIntoView({ behavior: 'smooth' })}
            className="group relative px-12 py-5 bg-cyan-400 overflow-hidden rounded-xl transition-all hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(0,242,255,0.3)]"
          >
            <span className="relative font-orbitron font-bold text-black tracking-widest uppercase text-sm">Initiate Assessment</span>
          </button>
          
          <div className="flex items-center gap-4 bg-white/5 px-6 py-3 rounded-2xl backdrop-blur-xl border border-white/5">
            <div className="flex -space-x-3">
               {[1,2,3].map(i => (
                 <img key={i} src={`https://picsum.photos/seed/${i+50}/100/100`} className="w-10 h-10 rounded-full border-2 border-[#050505]" alt="member" />
               ))}
            </div>
            <div className="text-left">
               <p className="text-xs font-bold text-white">Elite Only</p>
               <p className="text-[10px] text-gray-500 uppercase tracking-widest">2.4k Active Members</p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-40 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-gray-600">
         <span className="text-[10px] font-bold tracking-[0.5em] uppercase">Scroll to explore</span>
         <div className="w-[1px] h-24 bg-gradient-to-b from-cyan-400 to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;
