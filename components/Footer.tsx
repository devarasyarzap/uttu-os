
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#020617] py-20 border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-uttu-accent/20 to-transparent"></div>
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-black text-white mb-6">UTTU <span className="text-uttu-accent">OS</span></h2>
        <p className="text-slate-500 max-w-md mx-auto mb-10 text-sm tracking-wide leading-relaxed">
          Sistem operasi Linux yang dioptimalkan sepenuhnya untuk kebutuhan multimedia masa kini.
        </p>
        <div className="h-px w-20 bg-uttu-accent/30 mx-auto mb-10"></div>
        <div className="text-[10px] uppercase tracking-[0.4em] text-slate-600 font-bold">
          &copy; {new Date().getFullYear()} UTTU OS Development Team. Crafted with Precision.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
