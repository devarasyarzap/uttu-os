
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const location = useLocation();

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#020617]/40 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center space-x-2 group">
            <span className="text-2xl font-black tracking-tighter text-white transition-colors group-hover:text-uttu-accent">UTTU <span className="text-uttu-accent">OS</span></span>
          </Link>
          <div className="flex space-x-2">
            {[
              { label: 'Beranda', path: '/' },
              { label: 'Tim Pengembang', path: '/team' }
            ].map((link) => (
              <Link 
                key={link.path}
                to={link.path} 
                className={`px-5 py-2 rounded-xl text-sm font-bold tracking-wide transition-all ${
                  location.pathname === link.path 
                  ? 'bg-uttu-accent text-white shadow-lg glow-shadow' 
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
