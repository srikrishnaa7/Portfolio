import React from 'react';
import { portfolioData } from '../data/portfolio';
import { Github, Linkedin, Terminal, Cpu, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

const CodingProfiles = () => {
  const { profile } = portfolioData;

  const profiles = [
    {
      name: "GitHub",
      handle: "srikrishnaa7",
      description: "Explore my open-source repository contributions, research projects, and web developments.",
      link: profile.github,
      icon: <Github className="w-6 h-6 text-portfolio-accent" />,
      colorClass: "hover:border-portfolio-accent/40 shadow-portfolio-accent/5",
      accent: "text-portfolio-accent"
    },
    {
      name: "LinkedIn",
      handle: "Sri Krishnaa T",
      description: "Connect with me professionally, share tech thoughts, and trace my internship experience.",
      link: profile.linkedin,
      icon: <Linkedin className="w-6 h-6 text-portfolio-secondary" />,
      colorClass: "hover:border-portfolio-secondary/40 shadow-portfolio-secondary/5",
      accent: "text-portfolio-secondary"
    },
    {
      name: "LeetCode",
      handle: "srikrishnaa7",
      description: "Track my algorithmic problem-solving growth, system architectures, and solved challenges list.",
      link: profile.leetcode,
      icon: <Terminal className="w-6 h-6 text-amber-400" />,
      colorClass: "hover:border-amber-400/40 shadow-amber-400/5",
      accent: "text-amber-400"
    },
    {
      name: "HackerRank",
      handle: "srikrishnaat",
      description: "Check out my test verification track records, problem solving stars, and developer badges.",
      link: profile.hackerrank,
      icon: <Cpu className="w-6 h-6 text-emerald-400" />,
      colorClass: "hover:border-emerald-400/40 shadow-emerald-400/5",
      accent: "text-emerald-400"
    }
  ];

  return (
    <section id="coding-profiles" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Title */}
        <div className="flex flex-col mb-16 text-left">
          <span className="text-sm font-semibold tracking-widest text-portfolio-accent uppercase">Activity</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2 font-sans">Coding Profiles</h2>
          <div className="w-12 h-1 bg-gradient-to-r from-portfolio-accent to-portfolio-secondary rounded-full mt-4"></div>
        </div>

        {/* Profiles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          {profiles.map((prof, index) => (
            <motion.a
              key={index}
              href={prof.link}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -5 }}
              transition={{ type: 'spring', stiffness: 300, damping: 15 }}
              className={`p-6 rounded-2xl glass-panel border border-slate-700/30 flex flex-col justify-between transition-all duration-300 shadow-lg group ${prof.colorClass}`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-11 h-11 rounded-xl bg-slate-800/80 flex items-center justify-center border border-slate-700/40 group-hover:scale-105 transition-transform">
                    {prof.icon}
                  </div>
                  <ExternalLink className="w-4.5 h-4.5 text-slate-500 group-hover:text-white transition-colors" />
                </div>

                <h3 className="font-bold text-lg text-slate-100 group-hover:text-white transition-colors">
                  {prof.name}
                </h3>
                <span className={`text-xs font-semibold ${prof.accent} block mt-0.5`}>
                  @{prof.handle}
                </span>
                
                <p className="text-slate-400 font-light text-xs sm:text-sm mt-4 leading-relaxed">
                  {prof.description}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-800/40 flex items-center justify-between text-xs text-slate-500 group-hover:text-slate-300 transition-colors font-medium">
                <span>View Profile</span>
                <span className="text-[10px] uppercase font-bold tracking-wider">Launch &rarr;</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CodingProfiles;
