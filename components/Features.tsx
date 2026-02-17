
import React from 'react';

const FeatureCard: React.FC<{ title: string; desc: string; icon: string; image: string; spec: string }> = ({ title, desc, icon, image, spec }) => (
  <div className="group relative glass rounded-[2rem] border-white/5 overflow-hidden transition-all duration-500 hover:border-cyan-400/50 hover:shadow-[0_0_60px_rgba(0,242,255,0.15)] flex flex-col h-full">
    <div className="h-56 overflow-hidden relative">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0" 
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent"></div>
      <div className="absolute top-6 left-6 bg-black/80 backdrop-blur-md text-cyan-400 text-[9px] font-black px-4 py-1.5 rounded-full border border-cyan-400/30 font-orbitron tracking-widest uppercase">
        {spec}
      </div>
    </div>
    <div className="p-8 flex flex-col flex-1">
      <div className="w-12 h-12 bg-cyan-400/10 rounded-xl flex items-center justify-center mb-6 text-cyan-400 group-hover:bg-cyan-400 group-hover:text-black transition-all duration-500">
        <span className="text-2xl">{icon}</span>
      </div>
      <h3 className="font-orbitron font-bold text-2xl mb-4 tracking-tighter text-white">{title}</h3>
      <p className="text-gray-500 text-sm leading-relaxed mb-8 flex-1">{desc}</p>
      <div className="flex items-center gap-3 text-[10px] text-cyan-400 font-bold tracking-[0.2em] uppercase transition-all group-hover:gap-5">
        <span>Technical Specs</span>
        <span className="w-8 h-px bg-cyan-400/30 group-hover:w-12 transition-all"></span>
        <span className="animate-pulse">→</span>
      </div>
    </div>
  </div>
);

const Features: React.FC = () => {
  return (
    <section id="features" className="py-40 px-6 max-w-7xl mx-auto scroll-mt-20">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-24 gap-12">
        <div className="max-w-3xl">
          <div className="inline-block px-4 py-1 rounded-full border border-cyan-400/20 bg-cyan-400/5 mb-6">
            <h2 className="text-cyan-400 font-bold uppercase tracking-[0.4em] text-[10px]">Hardware Ecosystem</h2>
          </div>
          <h3 className="font-orbitron text-5xl md:text-7xl font-black tracking-tighter leading-[0.9] mb-8">
            ELITE <span className="gradient-text">GEAR</span> <br/>FOR THE 1%.
          </h3>
          <p className="text-gray-500 text-lg md:text-xl font-light leading-relaxed max-w-2xl">
            We've eliminated generic equipment. Every station at Vajra is a data-collection node, 
            designed to synchronize with your physiological limits in real-time.
          </p>
        </div>
        <div className="flex gap-10">
          <div className="bg-white/5 border border-white/10 px-8 py-8 rounded-[2rem] backdrop-blur-3xl min-w-[160px] text-center">
             <p className="text-4xl font-orbitron font-black text-white mb-1">99.8%</p>
             <p className="text-[10px] text-gray-600 uppercase font-black tracking-widest">Efficiency</p>
          </div>
          <div className="bg-white/5 border border-white/10 px-8 py-8 rounded-[2rem] backdrop-blur-3xl min-w-[160px] text-center">
             <p className="text-4xl font-orbitron font-black text-cyan-400 mb-1">0ms</p>
             <p className="text-[10px] text-gray-600 uppercase font-black tracking-widest">Latency</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        <FeatureCard 
          image="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=800"
          icon="⚡"
          spec="Neural Sync v4"
          title="Vajra Smart Racks"
          desc="Proprietary power racks with electromagnetic resistance that adjusts 1000 times per second based on your central nervous system fatigue."
        />
        <FeatureCard 
          image="https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=800"
          icon="🛡️"
          spec="Biometric Gate"
          title="Isokinetic Platforms"
          desc="Biometric treadmills utilizing sub-millimeter gait analysis to perfect your form while delivering optimal metabolic stress."
        />
        <FeatureCard 
          image="https://images.unsplash.com/photo-1623874106686-5be2b325c8f1?q=80&w=800"
          icon="💎"
          spec="Cryo-Cell"
          title="Aether Recovery Pods"
          desc="Zero-gravity localized cryotherapy chambers that monitor core temperature and blood oxygenation for hyper-accelerated cellular repair."
        />
      </div>
    </section>
  );
};

export default Features;
