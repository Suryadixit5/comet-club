
import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  scrolled: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ scrolled }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSeBWgdA_Tkv9D19ZB70V5KUcxFkr0WlkMmcnWbMXHXrChFMtA/viewform?usp=sharing&ouid=114439347969970634894";

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled 
        ? 'bg-white/40 backdrop-blur-xl py-3 border-b border-white/30 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)]' 
        : 'bg-transparent py-6'
    }`}>
      {/* Mirror shine overlay - only visible when scrolled */}
      {scrolled && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-b-xl">
          <div className="absolute -inset-x-full top-0 bottom-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-25deg] animate-[shine_8s_infinite]"></div>
        </div>
      )}

      <div className="container mx-auto px-6 flex items-center justify-between relative z-10">
        <a href="#" className="flex items-center group">
          <div className="bg-[#5046E5] px-4 py-2 border border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] group-hover:shadow-none group-hover:translate-x-[1px] group-hover:translate-y-[1px] transition-all duration-200">
            <span className="text-xl font-black font-heading tracking-tighter text-white uppercase leading-none">
              COMET CLUB
            </span>
          </div>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#services" className={`font-semibold transition-colors ${scrolled ? 'text-slate-900 hover:text-indigo-600' : 'text-slate-700 hover:text-indigo-600'}`}>Services</a>
          <a href="#process" className={`font-semibold transition-colors ${scrolled ? 'text-slate-900 hover:text-indigo-600' : 'text-slate-700 hover:text-indigo-600'}`}>Our Method</a>
          <a href="#testimonials" className={`font-semibold transition-colors ${scrolled ? 'text-slate-900 hover:text-indigo-600' : 'text-slate-700 hover:text-indigo-600'}`}>Success Stories</a>
          <a href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 bg-indigo-600 text-white rounded-full font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:-translate-y-0.5 transition-all">
            Join the Club
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden p-2 text-slate-900"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay with matching mirror effect */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white/90 backdrop-blur-2xl shadow-2xl border-t border-white/20 p-6 flex flex-col gap-6 animate-in slide-in-from-top duration-300">
          <a href="#services" onClick={() => setMobileMenuOpen(false)} className="text-lg font-bold text-slate-800">Services</a>
          <a href="#process" onClick={() => setMobileMenuOpen(false)} className="text-lg font-bold text-slate-800">Our Method</a>
          <a href="#testimonials" onClick={() => setMobileMenuOpen(false)} className="text-lg font-bold text-slate-800">Success Stories</a>
          <a href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer" onClick={() => setMobileMenuOpen(false)} className="w-full text-center px-6 py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-xl">
            Join the Club
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
