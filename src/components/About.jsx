import React from 'react';
import { portfolioData } from '../data/portfolio';
import { User, Award, Briefcase, GraduationCap, Code2 } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
  const { stats } = portfolioData.profile;
  const { bio } = portfolioData.about;

  // Map icons for stats
  const getIcon = (label) => {
    switch (label) {
      case "AI/ML Projects": return <Code2 className="w-5 h-5 text-portfolio-accent" />;
      case "Internship": return <Briefcase className="w-5 h-5 text-portfolio-secondary" />;
      case "Certifications": return <Award className="w-5 h-5 text-portfolio-accent" />;
      case "CGPA": return <GraduationCap className="w-5 h-5 text-portfolio-secondary" />;
      default: return <User className="w-5 h-5 text-portfolio-accent" />;
    }
  };

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Title */}
        <div className="flex flex-col mb-16 text-left">
          <span className="text-sm font-semibold tracking-widest text-portfolio-accent uppercase">Introduction</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">About Me</h2>
          <div className="w-12 h-1 bg-gradient-to-r from-portfolio-accent to-portfolio-secondary rounded-full mt-4"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left bio paragraph */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <h3 className="text-2xl font-semibold text-slate-100">
              Transforming Complex Problems into{' '}
              <span className="bg-gradient-to-r from-portfolio-accent to-portfolio-secondary bg-clip-text text-transparent">
                Intelligent Solutions
              </span>
            </h3>
            
            <p className="text-slate-400 leading-relaxed text-base sm:text-lg font-light">
              {bio}
            </p>

            <div className="p-5 rounded-2xl glass-panel border border-slate-700/40 relative overflow-hidden bg-slate-900/30">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-portfolio-accent to-portfolio-secondary"></div>
              <p className="text-sm italic text-slate-400 pl-2">
                "The best way to predict the future is to build it."
              </p>
            </div>
          </div>

          {/* Right Stats Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                className="p-6 rounded-2xl glass-panel text-center relative flex flex-col items-center justify-center border border-slate-700/30 hover:border-portfolio-accent/30 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-full bg-slate-800/80 flex items-center justify-center mb-4 border border-slate-700/30 shadow-inner">
                  {getIcon(stat.label)}
                </div>
                <span className="text-3xl font-extrabold text-white bg-gradient-to-r from-slate-100 to-slate-300 bg-clip-text">
                  {stat.value}
                </span>
                <span className="text-xs font-medium text-slate-400 uppercase mt-2 tracking-wider">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
