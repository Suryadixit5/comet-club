import React from 'react';
import { Send, CheckCircle2, ExternalLink, ShieldCheck } from 'lucide-react';

const Contact: React.FC = () => {
  // Your specific Google Form link provided in the prompt
  const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSeBWgdA_Tkv9D19ZB70V5KUcxFkr0WlkMmcnWbMXHXrChFMtA/viewform?usp=sharing&ouid=114439347969970634894";

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="bg-indigo-600 rounded-[4rem] p-8 md:p-20 shadow-3xl shadow-indigo-200 overflow-hidden relative">
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-400/20 rounded-full translate-y-1/2 -translate-x-1/2"></div>
          
          <div className="flex flex-col lg:flex-row gap-16 relative z-10">
            <div className="lg:w-1/2 text-white">
              <h2 className="text-indigo-200 font-bold tracking-widest uppercase mb-4">Start your journey</h2>
              <h3 className="text-4xl md:text-6xl font-black mb-8 leading-[1.1]">
                Ready to Join <br />The Club?
              </h3>
              <p className="text-xl text-indigo-100 mb-10 leading-relaxed max-w-md">
                We use a rigorous qualification process to ensure we only partner with brands ready for explosive growth.
              </p>
              
              <div className="space-y-6">
                {[
                  'Priority Lead Recording (via Sheets)',
                  '15-Minute Strategy Call',
                  'Full Brand Audit',
                  'Tailored Growth Roadmap'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4 text-indigo-50">
                    <CheckCircle2 className="text-indigo-300" size={24} />
                    <span className="text-lg font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:w-1/2">
              <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-6">
                  <div className="bg-green-50 text-green-600 text-[10px] font-bold px-3 py-1 rounded-full border border-green-100 uppercase tracking-widest animate-pulse">
                    Applications Open
                  </div>
                </div>

                <div className="relative z-10 py-6">
                  <div className="w-20 h-20 bg-indigo-50 rounded-3xl flex items-center justify-center text-indigo-600 mb-8 group-hover:scale-110 transition-transform duration-500">
                    <Send size={32} />
                  </div>
                  
                  <h4 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">
                    Consultation Portal
                  </h4>
                  <p className="text-slate-500 text-lg mb-8 leading-relaxed">
                    Click the button below to fill out our official onboarding form. Your enquiry will be automatically recorded in our secure database for immediate review.
                  </p>

                  <a 
                    href={GOOGLE_FORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-bold text-xl shadow-xl shadow-indigo-100 hover:bg-indigo-700 hover:-translate-y-1 transition-all flex items-center justify-center gap-3"
                  >
                    Secure My Consultation <ExternalLink size={20} />
                  </a>

                  <div className="mt-10 pt-8 border-t border-slate-100 flex items-center gap-4 text-slate-400">
                    <ShieldCheck size={20} className="text-green-500" />
                    <p className="text-sm font-medium">
                      Encrypted Data Processing & Secure Lead Recording
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;