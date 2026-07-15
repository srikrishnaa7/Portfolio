import React, { useState } from 'react';
import { portfolioData } from '../data/portfolio';
import { Code2, BrainCircuit, LayoutTemplate, Database, Cpu } from 'lucide-react';

const Skills = () => {
  const { skills } = portfolioData;
  const [activeCategory, setActiveCategory] = useState(null);

  // Map category names to icons
  const getCategoryIcon = (category) => {
    switch (category) {
      case "Programming":
        return <Code2 className="w-5 h-5 text-portfolio-accent" />;
      case "AI & ML":
        return <BrainCircuit className="w-5 h-5 text-portfolio-secondary" />;
      case "Frameworks & Web":
        return <LayoutTemplate className="w-5 h-5 text-portfolio-accent" />;
      case "Databases":
        return <Database className="w-5 h-5 text-portfolio-secondary" />;
      case "Tools":
        return <Cpu className="w-5 h-5 text-portfolio-accent" />;
      default:
        return <Code2 className="w-5 h-5 text-portfolio-accent" />;
    }
  };

  // Get color accents per category
  const getCategoryTheme = (category) => {
    if (category === "AI & ML" || category === "Databases") {
      return "hover:border-portfolio-secondary/40 shadow-portfolio-secondary/5";
    }
    return "hover:border-portfolio-accent/40 shadow-portfolio-accent/5";
  };

  // Map numerical level to standard recruiter labels
  const getSkillLabel = (level) => {
    if (level >= 90) return "Advanced";
    if (level >= 80) return "Proficient";
    return "Intermediate";
  };

  return (
    <section id="skills" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-portfolio-accent/2 to-transparent -z-10" />
      
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Title */}
        <div className="flex flex-col mb-16 text-left">
          <span className="text-sm font-semibold tracking-widest text-portfolio-accent uppercase">Expertise</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">Technical Skills</h2>
          <div className="w-12 h-1 bg-gradient-to-r from-portfolio-accent to-portfolio-secondary rounded-full mt-4"></div>
        </div>

        {/* Skill Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((group, groupIdx) => (
            <div
              key={groupIdx}
              className={`p-6 rounded-2xl glass-panel border border-slate-700/30 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 shadow-lg ${getCategoryTheme(group.category)}`}
              onMouseEnter={() => setActiveCategory(groupIdx)}
              onMouseLeave={() => setActiveCategory(null)}
            >
              <div>
                {/* Card Title */}
                <div className="flex items-center gap-3 mb-6 border-b border-slate-700/30 pb-3">
                  <div className="w-9 h-9 rounded-lg bg-slate-800/80 flex items-center justify-center border border-slate-700/40">
                    {getCategoryIcon(group.category)}
                  </div>
                  <h3 className="font-semibold text-lg text-slate-100">
                    {group.category}
                  </h3>
                </div>

                {/* Card Items */}
                <div className="space-y-4">
                  {group.items.map((skill, skillIdx) => (
                    <div key={skillIdx} className="space-y-1 text-left">
                      <div className="flex justify-between items-center text-sm">
                        <span className="font-medium text-slate-300">{skill.name}</span>
                        <span className="text-slate-400 font-light text-xs">
                          {getSkillLabel(skill.level)}
                        </span>
                      </div>
                      
                      {/* Skill Progress Bar Container */}
                      <div className="w-full h-2 rounded-full bg-slate-800/80 overflow-hidden relative border border-slate-700/10">
                        <div
                          className={`h-full rounded-full transition-all duration-1000 ease-out ${
                            group.category === "AI & ML" || group.category === "Databases"
                              ? 'bg-gradient-to-r from-portfolio-secondary to-purple-400'
                              : 'bg-gradient-to-r from-portfolio-accent to-cyan-400'
                          }`}
                          style={{
                            width: activeCategory === groupIdx ? `${skill.level}%` : '15%',
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Footer Micro-Interactions */}
              <div className="mt-6 text-[10px] uppercase font-semibold tracking-wider text-slate-500 text-right">
                Hover card to calibrate meters
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
