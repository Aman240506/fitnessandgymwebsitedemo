
import React, { useState, useEffect, useRef } from 'react';
import { generateFitnessPlan } from '../services/geminiService';
import { ChatMessage, FitnessPlan, UserInfo } from '../types';

const PlanChatbot: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [userInfo, setUserInfo] = useState<UserInfo>({
    name: '',
    age: '',
    weight: '',
    height: '',
    goal: ''
  });
  
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (messages.length === 0) {
      setMessages([{ 
        role: 'assistant', 
        content: "Identity check required. I am the Vajra Architect. Before we synthesize your custom protocol, please identify yourself. What is your name?" 
      }]);
    }
    scrollToBottom();
  }, [messages]);

  const handleUserInput = (value: string) => {
    if (!value.trim() || loading) return;

    const newMessages: ChatMessage[] = [...messages, { role: 'user', content: value }];
    setMessages(newMessages);

    let nextQuestion = "";
    const currentInfo = { ...userInfo };

    switch (step) {
      case 0:
        currentInfo.name = value;
        nextQuestion = `Understood, ${value}. Accessing chronological data... Input your age.`;
        setStep(1);
        break;
      case 1:
        currentInfo.age = value;
        nextQuestion = "Mass metrics required. What is your current weight (kg)?";
        setStep(2);
        break;
      case 2:
        currentInfo.weight = value;
        nextQuestion = "Dimensional data required. Height in centimeters?";
        setStep(3);
        break;
      case 3:
        currentInfo.height = value;
        nextQuestion = "Final parameter: Target evolution? (e.g., Pure Strength, Athletic Speed, Absolute Mass)";
        setStep(4);
        break;
      case 4:
        currentInfo.goal = value;
        setStep(5);
        handleGeneratePlan(currentInfo);
        return;
    }

    setUserInfo(currentInfo);
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'assistant', content: nextQuestion }]);
    }, 500);
  };

  const handleGeneratePlan = async (info: UserInfo) => {
    setLoading(true);
    try {
      const plan = await generateFitnessPlan(info);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: `Architecture complete. I have formulated the '${plan.planName}' protocol for you. Review the specifications below.`,
        plan 
      }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: "Neural link interrupted. System failure. Please re-initiate." }]);
    } finally {
      setLoading(false);
    }
  };

  const sendToWhatsApp = (plan: FitnessPlan) => {
    const ownerNumber = "919999999999"; // Elite Concierge Number
    const message = `[VAJRA PROTOCOL SUBMISSION]
-------------------------
IDENTITY: ${userInfo.name}
PROTOCOL: ${plan.planName}
GOAL: ${userInfo.goal}
INVESTMENT: ₹${plan.monthlyPricing}/mo
PHASE: ${plan.duration}

"I am ready to initiate the protocol. Please finalize my enrollment."`;
    
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${ownerNumber}?text=${encodedMessage}`, '_blank');
  };

  return (
    <section id="ai-plan" className="py-32 px-6 bg-[#080808] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-cyan-500/5 blur-[120px] rounded-full"></div>
      
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
          <div className="text-left">
            <h2 className="font-orbitron text-5xl font-black mb-2 tracking-tighter">AI <span className="text-cyan-400">ARCHITECT</span></h2>
            <p className="text-gray-500 font-medium tracking-widest uppercase text-xs">Vajra Neural Core v4.0.2</p>
          </div>
          <div className="hidden md:block h-px flex-1 mx-8 bg-white/5 mb-4"></div>
          <div className="text-right flex items-center gap-3">
             <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
             <span className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em]">Encrypted Connection</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Chat Interface */}
          <div className="lg:col-span-12 glass rounded-[2.5rem] flex flex-col overflow-hidden shadow-2xl border-white/5 ring-1 ring-white/10">
            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-8 space-y-8 min-h-[500px] max-h-[600px] custom-scrollbar">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-4 duration-500`}>
                  <div className={`max-w-[85%] p-5 rounded-3xl text-sm leading-relaxed transition-all shadow-xl ${
                    m.role === 'user' 
                      ? 'bg-cyan-400 text-black font-bold rounded-tr-none' 
                      : 'bg-white/5 text-gray-200 border border-white/10 rounded-tl-none backdrop-blur-md'
                  }`}>
                    {m.content}
                    
                    {m.plan && (
                      <div className="mt-8 p-8 bg-black/60 rounded-[2rem] border border-cyan-400/20 space-y-6 shadow-inner">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                          <div>
                            <h5 className="font-orbitron text-2xl text-cyan-400 uppercase tracking-tighter leading-none">{m.plan.planName}</h5>
                            <p className="text-[10px] text-gray-500 mt-1 uppercase tracking-widest font-black">Performance Tier: S-Class</p>
                          </div>
                          <div className="bg-cyan-400/10 px-6 py-2 rounded-xl border border-cyan-400/20 text-right">
                            <p className="text-[9px] text-cyan-400/60 uppercase font-black">Monthly Investment</p>
                            <p className="text-3xl font-orbitron font-black text-white">₹{m.plan.monthlyPricing.toLocaleString('en-IN')}</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-6 border-y border-white/5">
                          {[
                            { label: 'Duration', val: m.plan.duration },
                            { label: 'Macros', val: m.plan.dietaryFocus },
                            { label: 'Intensity', val: 'Extreme' },
                            { label: 'Support', val: '24/7 AI' }
                          ].map((stat, idx) => (
                            <div key={idx}>
                              <p className="text-[9px] text-gray-600 mb-1 uppercase font-bold tracking-widest">{stat.label}</p>
                              <p className="font-bold text-xs text-white">{stat.val}</p>
                            </div>
                          ))}
                        </div>

                        <div>
                           <p className="text-[10px] text-gray-500 mb-4 uppercase font-bold tracking-widest">Protocol Split</p>
                           <div className="flex flex-wrap gap-2">
                             {m.plan.workoutSplit.map((w, idx) => (
                               <span key={idx} className="bg-white/5 border border-white/10 px-4 py-2 rounded-full text-[10px] font-bold text-gray-300">
                                 {w}
                               </span>
                             ))}
                           </div>
                        </div>

                        <div className="pt-6">
                          <p className="text-xs text-cyan-400/80 italic mb-6 font-medium leading-relaxed">
                            "{m.plan.summary}"
                          </p>
                          <button 
                            onClick={() => sendToWhatsApp(m.plan!)}
                            className="w-full bg-white text-black font-orbitron font-black py-5 rounded-2xl flex items-center justify-center gap-3 transition-all hover:bg-cyan-400 hover:shadow-[0_10px_30px_rgba(0,242,255,0.4)] hover:-translate-y-1"
                          >
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                            SYNCHRONIZE PROTOCOL
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                   <div className="bg-white/5 border border-white/10 px-6 py-4 rounded-3xl flex gap-2 items-center">
                      <span className="text-[10px] text-cyan-400 font-black uppercase tracking-widest mr-2">Synthesizing</span>
                      <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce"></div>
                      <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                      <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                   </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-8 bg-black/40 border-t border-white/5 backdrop-blur-2xl">
              <form 
                className="flex gap-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  const input = (e.currentTarget.elements.namedItem('msg') as HTMLInputElement);
                  handleUserInput(input.value);
                  input.value = '';
                }}
              >
                <div className="flex-1 relative">
                  <input 
                    name="msg"
                    autoComplete="off"
                    disabled={loading || step > 4}
                    placeholder={step > 4 ? "Awaiting Synthesis..." : "Transmission start..."}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-5 focus:outline-none focus:border-cyan-400/50 focus:ring-4 focus:ring-cyan-400/10 transition-all text-sm font-medium placeholder:text-gray-600"
                  />
                  <div className="absolute right-6 top-1/2 -translate-y-1/2 flex items-center gap-2 pointer-events-none opacity-20">
                     <span className="text-[10px] font-bold">ENTR</span>
                     <div className="w-4 h-4 border border-white/40 rounded flex items-center justify-center">
                        <span className="text-[8px] rotate-180">↩</span>
                     </div>
                  </div>
                </div>
                <button 
                  type="submit"
                  disabled={loading || step > 4}
                  className="bg-cyan-400 hover:bg-cyan-300 disabled:opacity-30 text-black px-8 rounded-2xl transition-all shadow-lg active:scale-95 flex items-center justify-center"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 5l7 7-7 7M5 5l7 7-7 7"></path></svg>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(0, 242, 255, 0.1);
          border-radius: 20px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(0, 242, 255, 0.3);
        }
      `}</style>
    </section>
  );
};

export default PlanChatbot;
