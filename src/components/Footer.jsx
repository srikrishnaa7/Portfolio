import React from 'react';
import { Heart } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { profile } = portfolioData;

  return (
    <footer className="border-t border-slate-800/60 bg-slate-950/40 py-10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left relative z-10 text-sm">
        <div>
          <p className="text-slate-400 font-light">
            &copy; {currentYear} <span className="font-semibold text-slate-200">{profile.name}</span>. All rights reserved.
          </p>
          <p className="text-[11px] text-slate-500 mt-1 font-light">
            Coimbatore, Tamil Nadu, India
          </p>
        </div>


        {/* Quick link anchors */}
        <div className="flex flex-wrap justify-center gap-6 text-slate-400">
          <a href="#hero" className="hover:text-portfolio-accent transition-colors duration-200">
            Top
          </a>
          <a href="#projects" className="hover:text-portfolio-accent transition-colors duration-200">
            Projects
          </a>
          <a href="#experience" className="hover:text-portfolio-accent transition-colors duration-200">
            Experience
          </a>
          <a href="#contact" className="hover:text-portfolio-accent transition-colors duration-200">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
