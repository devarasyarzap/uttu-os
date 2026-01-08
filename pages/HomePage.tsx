
import React from 'react';
import { Link } from 'react-router-dom';

const HomePage: React.FC = () => {
  const DRIVE_URL = "https://drive.google.com/drive/folders/1Lm88mfHBQ_JDfrF2JD9LdhTrcwUyq31K";

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden px-4">
        {/* Background Decorative Elements */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-uttu-accent/10 rounded-full blur-[120px] -z-10"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[120px] -z-10"></div>

        <div className="max-w-6xl mx-auto text-center z-10">
          <div className="animate-float mb-12">
            <img
              src="/logo.png" 
              alt="UTTU OS Logo" 
              className="w-48 h-48 md:w-72 md:h-72 mx-auto drop-shadow-[0_0_40px_rgba(166,139,108,0.5)]"
            />
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-6 text-gradient">
            UTTU OS
          </h1>
          
          <p className="text-xl md:text-3xl text-slate-300 max-w-3xl mx-auto mb-12 leading-relaxed font-light tracking-wide">
            Sistem Operasi Multimedia <span className="text-uttu-accent font-medium">Tanpa Kompromi</span> untuk Kreator Modern.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a 
              href={DRIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-10 py-5 bg-uttu-accent text-white rounded-2xl font-bold text-xl transition-all hover:scale-105 active:scale-95 glow-shadow overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              <span className="relative flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download UTTU OS
              </span>
            </a>
            <Link 
              to="/team"
              className="px-10 py-5 bg-white/5 hover:bg-white/10 text-white rounded-2xl font-bold text-xl transition-all border border-white/10 backdrop-blur-md"
            >
              Tim Pengembang
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-32 relative">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <div className="inline-block px-4 py-1 rounded-full bg-uttu-accent/10 border border-uttu-accent/20 text-uttu-accent text-sm font-bold tracking-widest uppercase">
                Tentang Kami
              </div>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                Lingkungan Kerja yang <br/>
                <span className="text-uttu-accent">Siap Berkarya.</span>
              </h2>
              <div className="space-y-6 text-slate-400 text-lg leading-relaxed">
                <p>
                  UTTU OS dirancang khusus untuk memenuhi kebutuhan multimedia yang intens. 
                  Sistem ini dikembangkan sebagai ekosistem yang <strong>siap digunakan</strong> sejak pertama kali diinstal, menghilangkan hambatan konfigurasi teknis yang membosankan.
                </p>
                <p>
                  Setiap elemen disusun dengan mempertimbangkan performa, kenyamanan, dan kemudahan penggunaan, memungkinkan Anda fokus sepenuhnya pada kreativitas.
                </p>
              </div>
            </div>
            <div className="relative group">
              <div className="absolute -inset-4 bg-uttu-accent/20 rounded-[3rem] blur-2xl opacity-50 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative glass p-10 rounded-[2.5rem] border border-white/10 shadow-2xl">
                <blockquote className="text-2xl font-light italic text-slate-200 leading-relaxed">
                  "UTTU OS bukan sekadar OS; ini adalah kanvas digital bagi mereka yang ingin langsung bekerja tanpa terganggu oleh pengaturan teknis yang rumit."
                </blockquote>
                <div className="mt-8 flex items-center gap-4">
                  <div className="h-1 w-12 bg-uttu-accent"></div>
                  <span className="text-uttu-accent font-bold tracking-widest uppercase text-sm">Filosofi Utama</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Alasan Memilih Section */}
      <section className="py-32 bg-slate-900/40 border-y border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Mengapa Memilih <span className="text-uttu-accent">UTTU OS?</span></h2>
            <p className="text-slate-500 text-xl">Optimalisasi yang tepat untuk pengalaman yang mulus.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { 
                title: "Ringan & Gesit", 
                desc: "Arsitektur yang dioptimalkan untuk responsivitas tinggi pada berbagai perangkat.",
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                )
              },
              { 
                title: "Out-of-the-Box", 
                desc: "Tools multimedia terbaik sudah terpasang dan siap menemani alur kerja Anda.",
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                )
              },
              { 
                title: "UI Modern", 
                desc: "Antarmuka yang bersih, intuitif, dan bebas dari clutter yang mengganggu.",
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                  </svg>
                )
              },
              { 
                title: "Multimedia Pro", 
                desc: "Dukungan codec dan driver audio/video terbaru untuk stabilitas produksi.",
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                )
              }
            ].map((item, idx) => (
              <div key={idx} className="group p-10 rounded-[2rem] glass hover:bg-uttu-accent/10 transition-all duration-500 border border-white/5 hover:border-uttu-accent/40">
                <div className="w-16 h-16 rounded-2xl bg-uttu-accent/10 flex items-center justify-center mb-8 text-uttu-accent group-hover:scale-110 group-hover:bg-uttu-accent group-hover:text-white transition-all duration-500">
                   {item.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-slate-400 leading-relaxed text-sm group-hover:text-slate-300">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-40 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-uttu-accent/50 to-transparent"></div>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-5xl md:text-6xl font-black mb-8 leading-tight">Mulai Pengalaman <br/><span className="text-uttu-accent">Multimedia Anda.</span></h2>
          <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto">
            Kurangi hambatan teknis, fokus pada hasil. Bergabunglah dengan pengguna UTTU OS di seluruh dunia.
          </p>
          <a 
            href={DRIVE_URL}
            className="inline-flex items-center gap-4 px-12 py-6 bg-uttu-accent text-white rounded-2xl font-bold text-2xl hover:scale-105 transition-all shadow-2xl glow-shadow"
          >
            Unduh Sekarang (ISO)
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
            </svg>
          </a>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
