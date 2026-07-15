import React from 'react';
import { portfolioData } from '../data/portfolio';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';

const Experience = () => {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Title */}
        <div className="flex flex-col mb-16 text-left">
          <span className="text-sm font-semibold tracking-widest text-portfolio-secondary uppercase">History</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">Professional Experience</h2>
          <div className="w-12 h-1 bg-gradient-to-r from-portfolio-secondary to-portfolio-accent rounded-full mt-4"></div>
        </div>

        {/* Timeline Layout */}
        <div className="relative border-l border-slate-700/60 max-w-4xl mx-auto pl-6 sm:pl-8 text-left">
          {experience.map((exp, index) => (
            <div key={index} className="relative mb-12 group">
              {/* Timeline dot */}
              <div className="absolute -left-[35px] sm:-left-[43px] top-1.5 w-7 h-7 rounded-full bg-slate-900 border-2 border-portfolio-secondary flex items-center justify-center shadow-[0_0_12px_rgba(139,92,246,0.3)] transition-all duration-300 group-hover:border-portfolio-accent group-hover:scale-110">
                <Briefcase className="w-3.5 h-3.5 text-portfolio-secondary transition-colors duration-300 group-hover:text-portfolio-accent" />
              </div>

              {/* Card content */}
              <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-700/30 hover:border-portfolio-secondary/35 transition-all duration-300 relative bg-slate-900/20">
                <div className="absolute top-0 right-0 w-32 h-32 bg-portfolio-secondary/5 rounded-full blur-2xl -z-10"></div>
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-4 border-b border-slate-800/50">
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      {exp.role}
                    </h3>
                    <span className="text-sm font-semibold text-portfolio-secondary block mt-0.5">
                      {exp.company}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700/20 w-max">
                    <Calendar className="w-3.5 h-3.5 text-portfolio-accent" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                {/* Highlights List */}
                <div className="space-y-4">
                  {exp.highlights.map((bullet, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="mt-1 flex-shrink-0">
                        <CheckCircle2 className="w-4.5 h-4.5 text-portfolio-accent" />
                      </div>
                      <p className="text-slate-300 font-light text-sm sm:text-base leading-relaxed">
                        {bullet}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
