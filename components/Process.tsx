import React from 'react';
import { Layers, Lightbulb, PlayCircle, BarChart3, Rocket, Compass } from 'lucide-react';

const steps = [
  {
    title: 'Strategize',
    desc: 'Deep dive into your brand DNA, goals, and target audience to build a bulletproof roadmap.',
    icon: Lightbulb,
  },
  {
    title: 'Create',
    desc: 'Our world-class production team brings your brand to life with high-impact visual and written content.',
    icon: Layers,
  },
  {
    title: 'Distribute',
    desc: 'We leverage our proprietary distribution engine to put your content in front of the right people.',
    icon: PlayCircle,
  },
  {
    title: 'Iterate',
    desc: 'We analyze the data, optimize the strategy, and scale what works to ensure exponential growth.',
    icon: BarChart3,
  },
];

const Process: React.FC = () => {
  const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSeBWgdA_Tkv9D19ZB70V5KUcxFkr0WlkMmcnWbMXHXrChFMtA/viewform?usp=sharing&ouid=114439347969970634894";

  return (
    <section id="process" className="py-32 bg-[#12102e] text-white overflow-hidden relative">
      {/* Background Decor */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] border border-indigo-500 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] border border-purple-500 rounded-full translate-y-1/2 -translate-x-1/2"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent"></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-28">
          <div className="inline-flex items-center gap-2 mb-6 text-indigo-400 font-black tracking-[0.4em] uppercase text-xs">
            <Compass size={18} className="animate-pulse" />
            OPERATIONAL FRAMEWORK
          </div>
          <h3 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter">The Comet Flight Plan</h3>
          <p className="text-indigo-200/60 text-xl font-medium leading-relaxed">
            Success isn't random. We follow a highly-engineered process designed to achieve maximum digital velocity.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-12 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-16 left-[10%] right-[10%] h-[1px] bg-indigo-500/30 z-0"></div>

          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center text-center group">
              <div className="w-32 h-32 bg-indigo-950 rounded-[3rem] flex items-center justify-center mb-10 border border-indigo-500/30 shadow-2xl relative z-10 transition-all duration-500 group-hover:scale-110 group-hover:border-indigo-400 group-hover:bg-indigo-900">
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-indigo-500 text-white rounded-2xl flex items-center justify-center font-black text-lg shadow-xl border-4 border-[#12102e]">
                  0{index + 1}
                </div>
                <step.icon size={48} className="text-indigo-300 group-hover:text-white transition-colors" />
              </div>
              <h4 className="text-3xl font-black mb-6 tracking-tight">{step.title}</h4>
              <p className="text-indigo-200/50 text-lg leading-relaxed font-medium">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-32 text-center">
          <a 
            href={GOOGLE_FORM_URL} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="group inline-flex items-center gap-4 p-2 pl-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full hover:bg-white/10 transition-all shadow-2xl"
          >
            <span className="text-indigo-100 font-bold text-lg">Ready to initiate liftoff?</span>
            <div className="w-14 h-14 bg-indigo-600 rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform">
              <Rocket size={24} />
            </div>
          </a>
          <p className="mt-8 text-indigo-400/40 font-black tracking-widest text-xs uppercase">Your consultation is 100% recorded for accuracy</p>
        </div>
      </div>
    </section>
  );
};

export default Process;