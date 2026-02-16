import React from 'react';
import { UserCircle, Radio, Share2, Target, BarChart, Users, Sparkle, Orbit } from 'lucide-react';

const services = [
  {
    title: 'Personal Branding',
    description: 'We turn experts into icons. We craft your narrative, visual identity, and social presence to command authority.',
    icon: UserCircle,
    color: 'bg-indigo-50 text-indigo-600',
    blob: 'bg-indigo-400/10'
  },
  {
    title: 'Public Relations',
    description: 'Get featured on the platforms that matter. From top-tier publications to trending podcasts, we handle your visibility.',
    icon: Radio,
    color: 'bg-purple-50 text-purple-600',
    blob: 'bg-purple-400/10'
  },
  {
    title: 'Content Marketing',
    description: 'Stop shouting into the void. We create strategic content that resonates, educates, and converts your audience.',
    icon: Target,
    color: 'bg-blue-50 text-blue-600',
    blob: 'bg-blue-400/10'
  },
  {
    title: 'Distribution Networks',
    description: 'We dont just post; we distribute. Using our vast network to ensure your content reaches millions of eyeballs.',
    icon: Share2,
    color: 'bg-pink-50 text-pink-600',
    blob: 'bg-pink-400/10'
  },
  {
    title: 'Growth Analytics',
    description: 'Data-driven decisions only. We track every metric to optimize your funnel and maximize your digital footprint.',
    icon: BarChart,
    color: 'bg-green-50 text-green-600',
    blob: 'bg-green-400/10'
  },
  {
    title: 'Community Building',
    description: 'Turn your audience into a movement. We help you build and manage high-engagement communities around your brand.',
    icon: Users,
    color: 'bg-orange-50 text-orange-600',
    blob: 'bg-orange-400/10'
  },
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-40 bg-slate-50 relative overflow-hidden">
      {/* Decorative Background Designs */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Grids and Orbits */}
        <div className="absolute inset-0 z-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#4f46e5 1.5px, transparent 1.5px)', backgroundSize: '50px 50px' }}></div>
        
        {/* Floating Abstract Shapes */}
        <div className="absolute top-20 right-[10%] w-64 h-64 border-[32px] border-indigo-100/50 rounded-full floating"></div>
        <div className="absolute bottom-20 left-[5%] w-48 h-48 border-[16px] border-purple-100/30 rounded-[3rem] floating-delayed rotate-45"></div>
        <div className="absolute top-1/2 left-[-10%] w-[800px] h-[800px] bg-indigo-200/20 blur-[150px] rounded-full"></div>
        
        {/* Subtle Orbit Paths */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] border-[1px] border-indigo-100 rounded-full opacity-50"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1600px] h-[1600px] border-[1px] border-indigo-100 rounded-full opacity-30"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mb-24">
          <div className="inline-flex items-center gap-3 px-5 py-2 bg-white shadow-sm border border-slate-100 text-indigo-600 rounded-xl text-xs font-black uppercase tracking-[0.3em] mb-8">
            <Orbit size={16} className="animate-spin-slow" />
            CORE EXPERTISE
          </div>
          <h3 className="text-6xl md:text-8xl font-black text-slate-900 mb-10 leading-[0.9] tracking-tighter">
            Putting your legacy <br />into <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600">Dynamic Orbit.</span>
          </h3>
          <p className="text-2xl text-slate-500 leading-relaxed border-l-[10px] border-indigo-600 pl-8 max-w-2xl font-medium">
            We dont just offer services; we architect movements. Our solutions are designed for those ready to dominate their niche.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group p-12 rounded-[4rem] bg-white border border-slate-100 shadow-[0_15px_40px_-20px_rgba(0,0,0,0.08)] hover:shadow-[0_40px_100px_-20px_rgba(79,70,229,0.2)] hover:border-indigo-200 hover:-translate-y-5 transition-all duration-700 relative overflow-hidden"
            >
              {/* Card Background Accent */}
              <div className={`absolute top-0 right-0 w-32 h-32 ${service.blob} blur-3xl rounded-full translate-x-1/2 -translate-y-1/2 transition-transform group-hover:scale-150`}></div>
              
              <div className={`w-24 h-24 ${service.color} rounded-[2.5rem] flex items-center justify-center mb-10 transition-all duration-700 group-hover:scale-110 group-hover:rotate-12 group-hover:shadow-xl group-hover:shadow-current/30 relative z-10`}>
                <service.icon size={44} />
              </div>
              
              <h4 className="text-3xl font-black text-slate-900 mb-6 tracking-tight relative z-10">{service.title}</h4>
              <p className="text-slate-500 leading-relaxed mb-12 text-xl font-medium relative z-10">
                {service.description}
              </p>
              
              <div className="pt-8 border-t border-slate-50 flex items-center justify-between relative z-10">
                <button className="flex items-center gap-3 text-indigo-600 font-black group/btn uppercase text-sm tracking-widest">
                  View Strategy <span className="w-8 h-[2px] bg-indigo-100 group-hover/btn:w-12 group-hover/btn:bg-indigo-600 transition-all"></span>
                </button>
                <div className="w-10 h-10 rounded-full border border-indigo-50 flex items-center justify-center text-indigo-200 group-hover:text-indigo-600 group-hover:border-indigo-200 transition-all">
                  <Sparkle size={18} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;