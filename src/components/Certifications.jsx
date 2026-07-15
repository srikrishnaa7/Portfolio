import React from 'react';
import { portfolioData } from '../data/portfolio';
import { Award, ExternalLink, ShieldCheck } from 'lucide-react';

const Certifications = () => {
  const { certifications } = portfolioData;

  const handleCredentialView = (link) => {
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="certifications" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Title */}
        <div className="flex flex-col mb-16 text-left">
          <span className="text-sm font-semibold tracking-widest text-portfolio-secondary uppercase">Credentials</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">Certifications</h2>
          <div className="w-12 h-1 bg-gradient-to-r from-portfolio-secondary to-portfolio-accent rounded-full mt-4"></div>
        </div>

        {/* Badges/Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl glass-panel border border-slate-700/30 hover:border-portfolio-secondary/35 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 group"
            >
              <div>
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800/50">
                  <div className="w-10 h-10 rounded-lg bg-slate-800/80 flex items-center justify-center border border-slate-700/40">
                    <ShieldCheck className="w-5.5 h-5.5 text-portfolio-accent group-hover:scale-110 transition-transform" />
                  </div>
                  <span className="text-[10px] font-bold text-slate-500 bg-slate-800/40 px-2 py-1 rounded border border-slate-700/10">
                    ID: #{index + 101}
                  </span>
                </div>

                <h3 className="font-bold text-slate-100 group-hover:text-portfolio-accent transition-colors duration-200 line-clamp-1">
                  {cert.title}
                </h3>
                <p className="text-xs font-semibold text-portfolio-secondary mt-1">
                  {cert.issuer}
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Issued: {cert.date}
                </p>
              </div>

              {/* View credential button */}
              <button
                onClick={() => handleCredentialView(cert.link)}
                className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white transition-colors w-max"
              >
                <span>Verify Credential</span>
                <ExternalLink className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
