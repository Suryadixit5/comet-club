import React from 'react';
import { ArrowRight, Sparkles, Youtube, Camera, PenTool, TrendingUp, UserCheck, Play, Stars } from 'lucide-react';

const Hero: React.FC = () => {
  const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSeBWgdA_Tkv9D19ZB70V5KUcxFkr0WlkMmcnWbMXHXrChFMtA/viewform?usp=sharing&ouid=114439347969970634894";

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-40 overflow-hidden">
      {/* Background Decor */}
      <div className="blob top-[-15%] left-[-10%] opacity-80 scale-150"></div>
      <div className="blob bottom-[-10%] right-[-5%] opacity-50 scale-125"></div>
      
      {/* Comet Streaks */}
      <div className="comet-streak top-[10%] left-[20%] opacity-30"></div>
      <div className="comet-streak top-[40%] right-[10%] opacity-20" style={{ animationDelay: '3s' }}></div>
      <div className="comet-streak bottom-[20%] left-[5%] opacity-40" style={{ animationDelay: '5s' }}></div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 z-0 opacity-[0.05]" style={{ backgroundImage: 'linear-gradient(#4f46e5 0.5px, transparent 0.5px), linear-gradient(90deg, #4f46e5 0.5px, transparent 0.5px)', backgroundSize: '60px 60px' }}></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          
          {/* Left Content */}
          <div className="w-full lg:w-3/5 space-y-8">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-50/80 backdrop-blur-sm border border-indigo-100 rounded-full text-indigo-600 font-bold text-sm tracking-wider animate-bounce-subtle">
              <Sparkles size={16} className="text-yellow-500 fill-yellow-500" />
              <span>THE #1 PERSONAL BRANDING ACCELERATOR</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl lg:text-[100px] font-swiss text-slate-900 leading-[0.9] tracking-tight">
              CONTENT <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">CREATION</span> <br />
              <span className="text-slate-800">MADE EASY.</span>
            </h1>
            
            <p className="text-2xl text-slate-500 max-w-xl leading-relaxed font-medium">
              We help high-impact founders and creators build elite personal brands, secure top-tier PR, and dominate digital distribution.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-6 pt-4">
              <a href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto px-10 py-5 bg-indigo-600 text-white rounded-[2rem] font-black text-xl shadow-2xl shadow-indigo-200 hover:bg-indigo-700 hover:-translate-y-2 transition-all flex items-center justify-center gap-3 group">
                Launch My Brand <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
              </a>
              <a href="#services" className="w-full sm:w-auto px-10 py-5 bg-white/80 backdrop-blur-md text-slate-700 border-2 border-slate-100 rounded-[2rem] font-black text-xl hover:bg-slate-50 hover:border-indigo-200 transition-all text-center">
                Explore Strategy
              </a>
            </div>

            <div className="flex items-center gap-6 pt-8">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4, 5].map(i => (
                  <img 
                    key={i} 
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=comet-${i}`} 
                    className="w-14 h-14 rounded-full border-4 border-white bg-indigo-50 object-cover shadow-lg" 
                    alt="Success Story"
                  />
                ))}
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-1 text-yellow-500">
                  {[1, 2, 3, 4, 5].map(i => <Stars key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="text-sm font-bold text-slate-400 tracking-wide uppercase">
                  Trusted by <span className="text-slate-900">500+</span> iconic brands
                </p>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="w-full lg:w-2/5 relative">
            <div className="relative aspect-[4/5] max-w-[480px] mx-auto group">
              {/* Outer Decorative Glow */}
              <div className="absolute inset-0 bg-indigo-600/20 blur-[100px] rounded-full group-hover:scale-110 transition-transform duration-700"></div>

              {/* Main Image Frame */}
              <div className="w-full h-full rounded-[4rem] overflow-hidden shadow-[0_40px_100px_-20px_rgba(79,70,229,0.4)] relative border-[12px] border-white bg-slate-100 transform rotate-2 group-hover:rotate-0 transition-all duration-700">
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop" 
                  className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700"
                  alt="Elite Personal Branding"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-indigo-950/60 via-transparent to-transparent"></div>
                
                {/* Play Button Overlay */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/40 cursor-pointer hover:scale-110 transition-all group-hover:bg-white/40">
                  <Play size={32} className="text-white fill-white ml-2" />
                </div>
              </div>

              {/* Floating Element: Status - AUTHORITY */}
              <div className="absolute top-12 -left-12 bg-white p-5 rounded-3xl shadow-2xl flex items-center gap-4 floating border border-slate-50 max-w-[240px] z-20">
                <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center text-green-600 shrink-0">
                  <UserCheck size={32} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Growth Index</p>
                  <p className="text-lg font-black text-slate-800 leading-tight tracking-tight">Top 1% Global</p>
                </div>
              </div>

              {/* Floating Element: Analytics */}
              <div className="absolute bottom-1/3 -right-10 bg-indigo-900 p-6 rounded-[2.5rem] shadow-2xl floating-delayed z-20 border border-white/10">
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-indigo-300">
                    <TrendingUp size={28} />
                  </div>
                  <span className="text-white font-black text-xl">+428%</span>
                </div>
                <div className="w-32 h-1 bg-white/10 rounded-full overflow-hidden">
                  <div className="w-4/5 h-full bg-indigo-400 animate-[width_2s_ease-out]"></div>
                </div>
              </div>

              {/* Floating Element: Content Type Icons */}
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 z-30">
                <div className="w-16 h-16 bg-white rounded-3xl shadow-xl flex items-center justify-center text-red-500 border border-slate-100 transform -rotate-6 floating">
                  <Youtube size={32} />
                </div>
                <div className="w-20 h-20 bg-indigo-600 rounded-[2rem] shadow-2xl flex items-center justify-center text-white border-4 border-white transform rotate-6 floating-delayed">
                  <Camera size={36} />
                </div>
                <div className="w-16 h-16 bg-white rounded-3xl shadow-xl flex items-center justify-center text-indigo-600 border border-slate-100 transform -rotate-12 floating">
                  <PenTool size={32} />
                </div>
              </div>

              {/* Motto Banner */}
              <div className="absolute top-1/2 -right-4 bg-yellow-400 px-6 py-2 rounded-xl shadow-xl font-black text-slate-900 tracking-widest text-xs uppercase rotate-90 origin-right translate-y-[-50%] z-0">
                COMET CLUB ELITE
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;