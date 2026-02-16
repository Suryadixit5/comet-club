
import React from 'react';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Sarah Chen',
    role: 'Tech Founder @ Velocity',
    text: 'Comet Club took my LinkedIn from ghost town to a lead generation machine. My inbound requests have tripled since we started.',
    image: 'https://picsum.photos/seed/sarah/100/100'
  },
  {
    name: 'Marcus Thorne',
    role: 'Independent Creator',
    text: 'The content distribution strategy is unlike anything else. I reached 2 million people in my first month without spending a dime on ads.',
    image: 'https://picsum.photos/seed/marcus/100/100'
  },
  {
    name: 'Elena Rodriguez',
    role: 'Angel Investor',
    text: 'Personal branding was something I neglected. Comet Club gave me a voice and a platform that has completely changed my career trajectory.',
    image: 'https://picsum.photos/seed/elena/100/100'
  }
];

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-indigo-600 font-bold tracking-widest uppercase mb-4">Proof</h2>
            <h3 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">
              Real results for <br />real <span className="text-indigo-600">Creators.</span>
            </h3>
          </div>
          <div className="flex items-center gap-1 text-yellow-500">
            {[1, 2, 3, 4, 5].map(i => <Star key={i} size={20} fill="currentColor" />)}
            <span className="ml-2 text-slate-900 font-bold">4.9/5 Rating</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((item, idx) => (
            <div key={idx} className="bg-white p-10 rounded-[3rem] shadow-xl shadow-slate-200/50 border border-slate-100 relative group">
              <Quote className="absolute top-8 right-8 text-slate-100 group-hover:text-indigo-100 transition-colors" size={60} />
              <p className="text-lg text-slate-600 leading-relaxed italic mb-8 relative z-10">
                "{item.text}"
              </p>
              <div className="flex items-center gap-4">
                <img src={item.image} className="w-16 h-16 rounded-2xl object-cover" alt={item.name} />
                <div>
                  <h4 className="font-bold text-slate-900">{item.name}</h4>
                  <p className="text-sm text-slate-500">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
