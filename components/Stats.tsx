import React from 'react';
import { Globe, Users, TrendingUp, Sparkle } from 'lucide-react';

const Stats: React.FC = () => {
  const statistics = [
    {
      value: '$25M+',
      label: 'REVENUE GENERATED',
      icon: TrendingUp,
    },
    {
      value: '10M+',
      label: 'FOLLOWERS GAINED',
      icon: Users,
    },
    {
      value: '1B+',
      label: 'CONTENT VIEWS',
      icon: Globe,
    },
  ];

  return (
    <section className="py-32 bg-[#12102e] text-white overflow-hidden relative">
      {/* Intense Background Effects */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[1000px] h-[1000px] bg-indigo-600/20 rounded-full blur-[160px]"></div>
        <div className="absolute bottom-[-30%] right-[-10%] w-[1000px] h-[1000px] bg-purple-600/20 rounded-full blur-[160px]"></div>
        
        {/* Constellation Lines */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.1]" xmlns="http://www.w3.org/2000/svg">
          <line x1="10%" y1="20%" x2="40%" y2="50%" stroke="white" strokeWidth="1" strokeDasharray="5,5" />
          <line x1="40%" y1="50%" x2="70%" y2="30%" stroke="white" strokeWidth="1" strokeDasharray="5,5" />
          <circle cx="10%" cy="20%" r="4" fill="white" />
          <circle cx="40%" cy="50%" r="4" fill="white" />
          <circle cx="70%" cy="30%" r="4" fill="white" />
        </svg>
      </div>
      
      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="flex flex-col items-center mb-24">
          <div className="inline-flex items-center gap-3 px-6 py-2 bg-indigo-500/10 backdrop-blur-xl text-indigo-300 border border-indigo-500/30 rounded-full text-sm font-black tracking-[0.3em] uppercase mb-8">
            <Sparkle size={16} fill="currentColor" />
            GLOBAL REACH
          </div>

          <h2 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-8 tracking-tighter leading-none">
            Scale that <br /> defies <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-400 animate-pulse">gravity.</span>
          </h2>
          
          <p className="text-indigo-200/60 text-xl md:text-2xl max-w-2xl mx-auto leading-relaxed font-medium">
            We've engineered explosive growth for the world's most ambitious creators, founders, and icons.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {statistics.map((stat, index) => (
            <div 
              key={index} 
              className="bg-white/5 backdrop-blur-md rounded-[4rem] p-12 md:p-20 flex flex-col items-center justify-center transition-all duration-700 hover:bg-white/10 hover:shadow-[0_0_80px_rgba(79,70,229,0.2)] hover:-translate-y-4 group border border-white/10 relative overflow-hidden"
            >
              {/* Internal Glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2"></div>
              
              <div className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center text-indigo-400 mb-10 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                <stat.icon size={40} />
              </div>

              <div className="text-6xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter mb-6">
                {stat.value}
              </div>
              <div className="text-sm md:text-base font-black text-indigo-300 tracking-[0.4em] uppercase opacity-60">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Final Accent */}
        <div className="mt-32 flex flex-col items-center gap-4">
          <div className="w-[1px] h-20 bg-gradient-to-b from-indigo-500/0 via-indigo-500/50 to-indigo-500/0"></div>
          <p className="text-indigo-400/50 font-black tracking-widest text-xs uppercase italic">Calculated Velocity</p>
        </div>
      </div>
    </section>
  );
};

export default Stats;