
import React from 'react';
import { Mail, Linkedin, Instagram, Youtube, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 pt-20 pb-10 text-slate-400">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2">
            <a href="#" className="inline-block mb-8 group">
              <div className="bg-[#5046E5] px-5 py-2.5 border border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,0.5)] group-hover:shadow-none group-hover:translate-x-[2px] group-hover:translate-y-[2px] transition-all duration-200">
                <span className="text-2xl font-black font-heading tracking-tighter text-white uppercase leading-none">
                  COMET CLUB
                </span>
              </div>
            </a>
            <p className="text-lg text-slate-500 leading-relaxed max-w-sm mb-6">
              Empowering the next generation of thought leaders through world-class personal branding and content strategy.
            </p>
            
            <div className="space-y-3 mb-8">
              <a 
                href="mailto:clubcomet4@gmail.com" 
                className="text-indigo-400 hover:text-white font-semibold transition-colors flex items-center gap-2 group/contact"
              >
                <Mail size={18} className="text-indigo-500 group-hover/contact:scale-110 transition-transform" />
                clubcomet4@gmail.com
              </a>
              <a 
                href="tel:+919818622314" 
                className="text-slate-300 hover:text-white font-semibold transition-colors flex items-center gap-2 group/contact"
              >
                <Phone size={18} className="text-green-500 group-hover/contact:scale-110 transition-transform" />
                +91-9818622314
              </a>
            </div>

            <div className="flex items-center gap-4">
              {/* Email Icon */}
              <a 
                href="mailto:clubcomet4@gmail.com" 
                className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center hover:bg-white transition-all text-[#5046E5] group" 
                title="Email Us"
              >
                <Mail size={22} className="group-hover:scale-110 transition-transform" />
              </a>
              
              {/* LinkedIn Icon */}
              <a 
                href="https://www.linkedin.com/company/the-cometclub/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center hover:bg-white transition-all text-[#0A66C2] group"
                title="LinkedIn"
              >
                <Linkedin size={22} className="group-hover:scale-110 transition-transform" />
              </a>
              
              {/* Instagram Icon */}
              <a 
                href="https://www.instagram.com/the.cometclub/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center hover:bg-white transition-all text-[#E4405F] group"
                title="Instagram"
              >
                <Instagram size={22} className="group-hover:scale-110 transition-transform" />
              </a>
              
              {/* YouTube Icon */}
              <a 
                href="https://www.youtube.com/channel/UCrzMhKO6ov1jj0t0DPHHw1A" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center hover:bg-white transition-all text-[#FF0000] group"
                title="YouTube"
              >
                <Youtube size={22} className="group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Services</h4>
            <ul className="space-y-4">
              <li><a href="#services" className="hover:text-white transition-colors">Personal Branding</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Public Relations</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Content Marketing</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Distribution</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Company</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Case Studies</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-sm">
            © {new Date().getFullYear()} Comet Club Agency. All rights reserved.
          </p>
          <div className="flex items-center gap-8 text-sm">
            <span>Made with ✨ by the Comet Team</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
