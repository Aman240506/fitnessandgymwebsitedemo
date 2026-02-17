
import React from 'react';

const Facilities: React.FC = () => {
  const images = [
    { 
      url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200", 
      title: "Main Ritual Hall", 
      type: "Strength Hub",
      desc: "Aerospace-grade equipment in a high-octane environment."
    },
    { 
      url: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=1200", 
      title: "The Neural Void", 
      type: "Focus Area",
      desc: "Sensory deprivation zones for peak cognitive training."
    },
    { 
      url: "https://images.unsplash.com/photo-1511914265872-c40672604a80?q=80&w=1200", 
      title: "Zenith Lounge", 
      type: "Nutrition Lab",
      desc: "Molecular nutrition and personalized electrolyte hydration in a luxury setting."
    },
    { 
      url: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1200", 
      title: "Vajra Spa", 
      type: "Luxury Recovery",
      desc: "Hydro-thermal circuits designed for muscle tissue release."
    }
  ];

  return (
    <section id="facilities" className="py-40 bg-black relative scroll-mt-20 overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-cyan-500/5 blur-[150px] rounded-full pointer-events-none -mr-96 -mt-96"></div>
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-24">
          <div className="w-px h-20 bg-gradient-to-b from-cyan-400 to-transparent mb-8"></div>
          <h2 className="text-cyan-400 font-bold uppercase tracking-[0.5em] mb-4 text-xs">The Sanctuary</h2>
          <h3 className="font-orbitron text-5xl md:text-7xl font-black tracking-tighter">PREMIUM <span className="gradient-text italic">SYSTEMS</span></h3>
          <p className="mt-8 text-gray-500 max-w-xl text-lg font-light leading-relaxed">
            Every corner of Vajra is engineered to foster hyper-focus and absolute physical dominance.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-auto lg:h-[900px]">
          {/* Large Main Feature */}
          <div className="relative group overflow-hidden rounded-[3rem] border border-white/5 h-[500px] lg:h-full shadow-2xl">
            <img 
              src={images[0].url} 
              className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110" 
              alt={images[0].title}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent p-12 flex flex-col justify-end">
              <span className="text-cyan-400 font-black uppercase tracking-[0.3em] text-[10px] mb-3">{images[0].type}</span>
              <h4 className="font-orbitron text-4xl md:text-5xl font-black text-white mb-4 tracking-tighter">{images[0].title}</h4>
              <p className="text-gray-400 text-lg max-w-md opacity-0 group-hover:opacity-100 transition-all duration-700 transform translate-y-4 group-hover:translate-y-0">
                {images[0].desc}
              </p>
            </div>
          </div>

          <div className="grid grid-rows-2 gap-8 h-full">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-full">
                {images.slice(1, 3).map((img, i) => (
                   <div key={i} className="relative group overflow-hidden rounded-[2.5rem] border border-white/5 min-h-[300px]">
                      <img 
                        src={img.url} 
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110" 
                        alt={img.title}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-black/20 p-8 flex flex-col justify-end">
                        <span className="text-cyan-400 font-black uppercase tracking-widest text-[8px] mb-1">{img.type}</span>
                        <h4 className="font-orbitron text-xl font-black text-white tracking-tighter">{img.title}</h4>
                      </div>
                   </div>
                ))}
             </div>
             {/* Bottom Wide Feature */}
             <div className="relative group overflow-hidden rounded-[2.5rem] border border-white/5 min-h-[300px] h-full shadow-2xl">
                <img 
                  src={images[3].url} 
                  className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110" 
                  alt={images[3].title}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/20 to-transparent p-12 flex flex-col justify-center">
                  <span className="text-cyan-400 font-black uppercase tracking-[0.3em] text-[10px] mb-3">{images[3].type}</span>
                  <h4 className="font-orbitron text-4xl font-black text-white mb-4 tracking-tighter">{images[3].title}</h4>
                  <p className="text-gray-400 text-sm max-w-xs">{images[3].desc}</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Facilities;
