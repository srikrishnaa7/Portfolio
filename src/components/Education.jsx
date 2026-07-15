import React from 'react';
import { portfolioData } from '../data/portfolio';
import { GraduationCap, Calendar, Award, MapPin } from 'lucide-react';

const Education = () => {
  const { education } = portfolioData;

  return (
    <section id="education" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Title */}
        <div className="flex flex-col mb-16 text-left">
          <span className="text-sm font-semibold tracking-widest text-portfolio-accent uppercase">Academics</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2 font-sans">Education</h2>
          <div className="w-12 h-1 bg-gradient-to-r from-portfolio-accent to-portfolio-secondary rounded-full mt-4"></div>
        </div>

        {/* Education Card Grid */}
        <div className="max-w-4xl mx-auto text-left space-y-8">
          {education.map((edu, index) => (
            <div
              key={index}
              className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-700/30 hover:border-portfolio-accent/35 transition-all duration-300 relative bg-slate-900/10 overflow-hidden"
            >
              {/* Decorative graphic background */}
              <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-portfolio-accent/5 rounded-full blur-3xl -z-10"></div>
              
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pb-6 border-b border-slate-800/60">
                <div className="flex gap-4">
                  <div className="w-14 h-14 rounded-xl bg-slate-800/80 flex items-center justify-center border border-slate-700/40 flex-shrink-0">
                    <GraduationCap className="w-7 h-7 text-portfolio-accent" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white">
                      {edu.degree}
                    </h3>
                    <p className="text-sm sm:text-base font-semibold text-slate-300 mt-0.5">
                      {edu.major}
                    </p>
                    <p className="text-sm text-portfolio-accent font-medium mt-1">
                      {edu.institution}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-2 md:items-end">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700/20 w-max">
                    <Calendar className="w-3.5 h-3.5 text-portfolio-secondary" />
                    <span>{edu.period}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700/20 w-max">
                    <MapPin className="w-3.5 h-3.5 text-portfolio-secondary" />
                    <span>{edu.location}</span>
                  </div>
                </div>
              </div>

              {/* Coursework & Grade Details */}
              <div className="mt-6 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                  <div className="sm:col-span-4 flex items-center gap-2.5">
                    <Award className="w-5 h-5 text-portfolio-accent" />
                    <span className="text-sm font-semibold text-slate-200">Academic Standing</span>
                  </div>
                  <div className="sm:col-span-8">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-portfolio-accent/15 border border-portfolio-accent/30 text-portfolio-accent shadow-[0_0_10px_rgba(56,189,248,0.1)]">
                      {edu.details[0].split(': ')[0]}: {edu.details[0].split(': ')[1]}
                    </span>
                  </div>
                </div>

                {edu.details[1] && (
                  <div>
                    <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">
                      Coursework Focus & Foundations
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {edu.details[1].split(': ')[1].split(', ').map((course, idx) => (
                        <span
                          key={idx}
                          className="text-xs bg-slate-800/60 text-slate-300 px-3 py-1.5 rounded-lg border border-slate-700/30"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
