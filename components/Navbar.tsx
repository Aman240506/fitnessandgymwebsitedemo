
import React from 'react';

const Navbar: React.FC = () => {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6 pointer-events-none">
      <div className="w-full max-w-6xl glass rounded-full px-8 py-3 flex justify-between items-center pointer-events-auto border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] backdrop-blur-2xl">
        <div 
          className="flex items-center gap-2 cursor-pointer group" 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div className="w-8 h-8 bg-cyan-400 rotate-45 flex items-center justify-center transition-transform group-hover:rotate-[135deg] duration-500">
             <div className="w-4 h-4 bg-black rotate-45"></div>
          </div>
          <span className="font-orbitron font-bold text-xl tracking-tighter">VAJRA<span className="text-cyan-400">FITNESS</span></span>
        </div>
        
        <div className="hidden md:flex gap-8 text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase">
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-cyan-400 transition-colors">Home</button>
          <button onClick={() => scrollTo('features')} className="hover:text-cyan-400 transition-colors">Elite Gear</button>
          <button onClick={() => scrollTo('facilities')} className="hover:text-cyan-400 transition-colors">Facilities</button>
          <button onClick={() => scrollTo('ai-plan')} className="hover:text-cyan-400 transition-colors">AI Coach</button>
          <button onClick={() => scrollTo('contact')} className="hover:text-cyan-400 transition-colors text-white border-b border-cyan-400/50 pb-0.5">Contact</button>
        </div>

        <button 
          onClick={() => scrollTo('ai-plan')}
          className="bg-cyan-400 text-black px-6 py-2 rounded-full font-orbitron font-bold text-[10px] uppercase tracking-widest hover:bg-white transition-all transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(0,242,255,0.4)]"
        >
          Access Core
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
