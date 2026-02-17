
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [status, setStatus] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("TRANSMISSION SUCCESSFUL. OUR CONCIERGE WILL CONTACT YOU.");
    setTimeout(() => setStatus(null), 5000);
  };

  return (
    <section id="contact" className="py-32 px-6 bg-black relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-500/5 blur-[150px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20">
        <div className="flex-1">
          <h2 className="text-cyan-400 font-bold uppercase tracking-[0.4em] mb-4 text-xs">Connect</h2>
          <h3 className="font-orbitron text-5xl font-black tracking-tighter leading-none mb-10">
            SECURE YOUR <span className="gradient-text">EVOLUTION.</span>
          </h3>
          
          <div className="space-y-10">
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 glass rounded-xl flex items-center justify-center text-cyan-400">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
              </div>
              <div>
                <h4 className="font-orbitron font-bold text-white uppercase text-xs tracking-widest mb-2">Global HQ</h4>
                <p className="text-gray-500 text-sm leading-relaxed">Level 42, Vajra Spire, Cyber City<br/>Gurgaon, India 122002</p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="w-12 h-12 glass rounded-xl flex items-center justify-center text-cyan-400">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
              </div>
              <div>
                <h4 className="font-orbitron font-bold text-white uppercase text-xs tracking-widest mb-2">Neural Inquiries</h4>
                <p className="text-gray-500 text-sm leading-relaxed">concierge@vajra.fitness<br/>+91 124 999 8888</p>
              </div>
            </div>

            <div className="pt-10">
               <button className="flex items-center gap-4 group">
                  <div className="w-14 h-14 rounded-full bg-green-500 flex items-center justify-center text-black group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  </div>
                  <div className="text-left">
                     <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest">Instant Reach</p>
                     <p className="text-lg font-orbitron font-bold text-white group-hover:text-green-500 transition-colors">Elite Concierge</p>
                  </div>
               </button>
            </div>
          </div>
        </div>

        <div className="flex-1">
          <form onSubmit={handleSubmit} className="glass p-10 rounded-[3rem] border-white/5 space-y-8 backdrop-blur-3xl relative">
            {status && (
              <div className="absolute inset-0 bg-black/90 z-20 flex items-center justify-center p-12 text-center rounded-[3rem]">
                <p className="font-orbitron font-bold text-cyan-400 tracking-tighter text-2xl">{status}</p>
              </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] text-gray-500 font-black uppercase tracking-[0.2em]">Designation</label>
                <input required type="text" placeholder="Your Name" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-cyan-400/50 transition-all text-sm" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] text-gray-500 font-black uppercase tracking-[0.2em]">Frequency</label>
                <input required type="email" placeholder="Email Address" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-cyan-400/50 transition-all text-sm" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] text-gray-500 font-black uppercase tracking-[0.2em]">Tier Selection</label>
              <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-cyan-400/50 transition-all text-sm text-gray-400 appearance-none">
                <option>Elite Membership</option>
                <option>Pro Athlete Protocol</option>
                <option>Corporate System Integration</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] text-gray-500 font-black uppercase tracking-[0.2em]">Inquiry Data</label>
              <textarea placeholder="Tell us about your fitness baseline..." className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-cyan-400/50 transition-all text-sm min-h-[150px] resize-none"></textarea>
            </div>
            <button type="submit" className="w-full bg-cyan-400 py-6 rounded-2xl text-black font-orbitron font-black uppercase tracking-[0.3em] hover:bg-white transition-all transform active:scale-[0.98]">
              Transmit Signal
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
