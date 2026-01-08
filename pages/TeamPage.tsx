
import React from 'react';

const TeamPage: React.FC = () => {
  const team = [
    {
      name: "Raihan",
      role: "System Configuration Specialist",
      desc: "Berperan dalam melakukan konfigurasi sistem UTTU OS melalui terminal. Tanggung jawabnya mencakup pengaturan environment sistem, optimasi performa, serta memastikan kestabilan sistem agar dapat digunakan secara nyaman untuk kebutuhan multimedia.",
      image: "/raihan.jpg",
      skills: ["Kernel Tuning", "Performance Optimization", "Bash Scripting"]
    },
    {
      name: "Devarasya",
      role: "Documentation & Intro Lead",
      desc: "Bertanggung jawab dalam pembuatan video dokumentasi dan materi pengenalan UTTU OS. Konten video yang dibuat bertujuan untuk membantu pengguna memahami gambaran umum sistem, tujuan pengembangan, serta keunggulan yang ditawarkan oleh UTTU OS.",
      image: "deva.png",
      skills: ["Video Production", "UX Storytelling", "Brand Strategy"]
    },
    {
      name: "Denisa",
      role: "Support Content Creator",
      desc: "Berperan dalam pembuatan video pendukung UTTU OS. Konten video yang dibuat bertujuan untuk membantu menjelaskan konsep, fungsi, dan gambaran umum sistem kepada pengguna secara visual dan mudah dipahami.",
      image: "denisa.png",
      skills: ["Motion Graphics", "Visual Guide", "Creative Design"]
    },
    {
      name: "Nusa",
      role: "Visual Design & Logo Lead",
      desc: "Bertanggung jawab pada aspek desain visual UTTU OS, khususnya dalam pembuatan dan pengembangan logo. Desain yang dihasilkan mencerminkan identitas UTTU OS sebagai sistem operasi multimedia yang modern dan konsisten secara visual.",
      image: "Nusa.png",
      skills: ["Visual Branding", "Logo Design", "UI Consistency"]
    },
    {
      name: "Mila",
      role: "Documentation & Reporting Specialist",
      desc: "Bertanggung jawab dalam penyusunan laporan pengembangan UTTU OS. Laporan disusun secara sistematis untuk mendokumentasikan proses perancangan, pengembangan, dan hasil akhir dari sistem operasi yang dikembangkan.",
      image: "Mila.jpg",
      skills: ["Technical Writing", "Project Documentation", "System Reporting"]
    }
  ];

  return (
    <div className="pt-32 pb-32">
      <div className="max-w-7xl mx-auto px-6">
        <header className="text-center mb-24 space-y-4">
          <div className="inline-block px-4 py-1 rounded-full bg-uttu-accent/10 border border-uttu-accent/20 text-uttu-accent text-sm font-bold tracking-widest uppercase">
            Meet The Architects
          </div>
          <h1 className="text-5xl md:text-7xl font-black">Tim <span className="text-uttu-accent">Pengembang</span></h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed pt-4">
            Sekumpulan individu yang berdedikasi membangun sistem multimedia terbaik untuk generasi kreatif selanjutnya.
          </p>
        </header>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {team.map((member, idx) => (
            <div key={idx} className="group relative">
              {/* Card Background Glow */}
              <div className="absolute -inset-1 bg-gradient-to-b from-uttu-accent/40 to-transparent rounded-[2.5rem] opacity-0 group-hover:opacity-100 transition-opacity blur duration-500"></div>
              
              <div className="relative glass rounded-[2.5rem] overflow-hidden border border-white/5 h-full flex flex-col transition-all duration-500 group-hover:translate-y-[-8px]">
                {/* Image Wrapper */}
                <div className="relative aspect-[4/5] overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent z-10 opacity-60"></div>
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://picsum.photos/400/500?random=${idx}`;
                    }}
                  />
                  
                  {/* Floating Role Badge */}
                  <div className="absolute bottom-6 left-6 z-20">
                    <p className="text-uttu-accent text-xs font-black uppercase tracking-[0.2em] mb-1">
                      {member.role.split(' ')[0]}
                    </p>
                    <h3 className="text-3xl font-bold text-white tracking-tight">{member.name}</h3>
                  </div>
                </div>

                <div className="p-10 flex-grow flex flex-col">
                  <p className="text-slate-400 text-sm leading-relaxed mb-8 flex-grow italic">
                    "{member.desc}"
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {member.skills.map((skill, sIdx) => (
                      <span key={sIdx} className="text-[10px] px-3 py-1 bg-white/5 border border-white/10 rounded-full text-slate-300 uppercase tracking-widest font-bold">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TeamPage;
