
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-20 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
           <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-cyan-400 rotate-45 flex items-center justify-center">
               <div className="w-4 h-4 bg-black rotate-45"></div>
            </div>
            <span className="font-orbitron font-bold text-2xl tracking-tighter">VAJRA<span className="text-cyan-400">FITNESS</span></span>
          </div>
          <p className="text-gray-500 max-w-sm leading-relaxed mb-8">
            The pinnacle of physical transformation. Integrating future-tech biometrics with ancient Indian physical traditions.
          </p>
          <div className="flex gap-4">
             {['TW', 'IG', 'LI', 'YT'].map(s => (
               <a key={s} href="#" className="w-10 h-10 border border-white/10 rounded-lg flex items-center justify-center text-xs font-bold hover:border-cyan-400 hover:text-cyan-400 transition-all">{s}</a>
             ))}
          </div>
        </div>

        <div>
          <h4 className="font-orbitron text-sm font-bold mb-6 tracking-widest uppercase">Navigation</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li><a href="#" className="hover:text-cyan-400 transition-colors">Neural Hub</a></li>
            <li><a href="#" className="hover:text-cyan-400 transition-colors">Cryo Chambers</a></li>
            <li><a href="#" className="hover:text-cyan-400 transition-colors">Membership AI</a></li>
            <li><a href="#" className="hover:text-cyan-400 transition-colors">Privacy Logic</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-orbitron text-sm font-bold mb-6 tracking-widest uppercase">HQ Location</h4>
          <p className="text-sm text-gray-400 leading-relaxed mb-4">
            Vajra Spire, 42nd Floor<br/>
            Cyber City, Gurgaon<br/>
            Haryana, India 122002
          </p>
          <p className="text-cyan-400 text-sm font-bold">+91 124 999 8888</p>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-gray-600 uppercase tracking-[0.2em] font-bold">
        <span>&copy; 2025 VAJRA SYSTEMS CORP. ALL RIGHTS RESERVED.</span>
        <span>DESIGNED FOR ELITE PERFORMANCE.</span>
      </div>
    </footer>
  );
};

export default Footer;
