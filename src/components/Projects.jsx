import React, { useState } from 'react';
import { portfolioData } from '../data/portfolio';
import { Github, ExternalLink, Filter, TrendingUp, HeartPulse, Pointer, Users, ShoppingCart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Projects = () => {
  const { projects } = portfolioData;
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'AI/ML', 'Full Stack / Web'];

  // Filter projects list
  const filteredProjects = projects.filter((project) => {
    if (filter === 'All') return true;
    return project.category === filter;
  });

  // Render a custom animated SVG illustration for projects, fitting the theme perfectly
  const renderProjectIllustration = (id) => {
    switch (id) {
      case 'pharma-sales-forecasting':
        return (
          <svg className="w-full h-full bg-slate-900/80 rounded-t-xl" viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="chart-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.4"/>
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0"/>
              </linearGradient>
            </defs>
            {/* Grid lines */}
            <line x1="20" y1="20" x2="180" y2="20" stroke="#1E293B" strokeWidth="0.5" />
            <line x1="20" y1="50" x2="180" y2="50" stroke="#1E293B" strokeWidth="0.5" />
            <line x1="20" y1="80" x2="180" y2="80" stroke="#1E293B" strokeWidth="0.5" />
            <line x1="20" y1="100" x2="180" y2="100" stroke="#334155" strokeWidth="1" />
            
            {/* Area under curve */}
            <path d="M 20,95 Q 50,85 80,60 T 140,40 T 180,25 L 180,100 L 20,100 Z" fill="url(#chart-grad)" />
            
            {/* Trend line */}
            <path d="M 20,95 Q 50,85 80,60 T 140,40 T 180,25" fill="none" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
            
            {/* Data points */}
            <circle cx="80" cy="60" r="3.5" fill="#8B5CF6" stroke="#0F172A" strokeWidth="1" />
            <circle cx="140" cy="40" r="3.5" fill="#8B5CF6" stroke="#0F172A" strokeWidth="1" />
            <circle cx="180" cy="25" r="4.5" fill="#38BDF8" className="animate-ping" style={{ transformOrigin: '180px 25px' }} />
            <circle cx="180" cy="25" r="3.5" fill="#38BDF8" stroke="#0F172A" strokeWidth="1" />

            {/* Label Overlay */}
            <rect x="25" y="25" width="40" height="18" rx="4" fill="#1E293B" stroke="#38BDF8" strokeWidth="0.5" />
            <text x="45" y="37" fill="#38BDF8" fontSize="8" fontWeight="bold" textAnchor="middle">+35% Sales</text>

            <TrendingUp className="w-5 h-5 text-portfolio-accent absolute top-3 right-3 opacity-80" />
          </svg>
        );
      case 'medical-recommendation-system':
        return (
          <svg className="w-full h-full bg-slate-900/80 rounded-t-xl" viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg">
            {/* Heartbeat pulse wave */}
            <path d="M 10,60 L 50,60 L 60,40 L 70,80 L 80,60 L 95,60 L 100,50 L 105,70 L 110,60 L 140,60" fill="none" stroke="#8B5CF6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            
            {/* Pill Capsule representation */}
            <rect x="150" y="40" width="30" height="15" rx="7.5" fill="#38BDF8" transform="rotate(-30, 165, 47.5)" />
            <rect x="150" y="40" width="15" height="15" fill="#8B5CF6" transform="rotate(-30, 165, 47.5)" />
            <text x="165" y="45" fill="none" transform="rotate(-30, 165, 47.5)" />

            {/* Recommendation cards layout in background */}
            <rect x="20" y="10" width="70" height="35" rx="5" fill="#1E293B" opacity="0.6" stroke="#475569" strokeWidth="0.5" />
            <line x1="30" y1="20" x2="60" y2="20" stroke="#8B5CF6" strokeWidth="2" />
            <line x1="30" y1="28" x2="80" y2="28" stroke="#cbd5e1" strokeWidth="1" />
            <line x1="30" y1="34" x2="70" y2="34" stroke="#cbd5e1" strokeWidth="1" />

            <HeartPulse className="w-5 h-5 text-portfolio-secondary absolute top-3 right-3 opacity-80" />
          </svg>
        );
      case 'virtual-mouse':
        return (
          <svg className="w-full h-full bg-slate-900/80 rounded-t-xl" viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg">
            {/* Tracking coordinate boxes */}
            <rect x="10" y="10" width="180" height="100" rx="6" fill="none" stroke="#475569" strokeWidth="0.5" strokeDasharray="3 3" />
            
            {/* Hand skeletal nodes */}
            <path d="M 100,105 L 100,75 L 85,45 L 82,30" fill="none" stroke="#38BDF8" strokeWidth="1.5" />
            <path d="M 100,75 L 105,40 L 107,25" fill="none" stroke="#38BDF8" strokeWidth="1.5" />
            <path d="M 100,75 L 120,48 L 125,35" fill="none" stroke="#38BDF8" strokeWidth="1.5" />
            <path d="M 100,105 L 125,95 L 140,80" fill="none" stroke="#38BDF8" strokeWidth="1.5" />

            {/* Joints mapping */}
            <circle cx="100" cy="105" r="3" fill="#8B5CF6" />
            <circle cx="100" cy="75" r="3" fill="#8B5CF6" />
            <circle cx="85" cy="45" r="2.5" fill="#38BDF8" />
            <circle cx="82" cy="30" r="3" fill="#38BDF8" />
            <circle cx="107" cy="25" r="3" fill="#38BDF8" />

            {/* Glowing coordinate feedback */}
            <circle cx="82" cy="30" r="7" fill="none" stroke="#38BDF8" strokeWidth="0.8" className="animate-ping" style={{ transformOrigin: '82px 30px' }} />
            
            {/* Simulated cursor arrow */}
            <path d="M 62,35 L 75,42 L 70,45 L 76,53 L 73,55 L 67,47 L 62,50 Z" fill="#38BDF8" stroke="#0F172A" strokeWidth="0.5" />

            <Pointer className="w-5 h-5 text-portfolio-accent absolute top-3 right-3 opacity-80" />
          </svg>
        );
      case 'mentor-mentee-system':
        return (
          <svg className="w-full h-full bg-slate-900/80 rounded-t-xl" viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg">
            {/* Networking nodes */}
            <line x1="50" y1="60" x2="120" y2="35" stroke="#cbd5e1" strokeWidth="1" />
            <line x1="50" y1="60" x2="120" y2="85" stroke="#cbd5e1" strokeWidth="1" />
            <line x1="120" y1="35" x2="170" y2="25" stroke="#475569" strokeWidth="0.8" />
            <line x1="120" y1="35" x2="170" y2="45" stroke="#475569" strokeWidth="0.8" />
            <line x1="120" y1="85" x2="170" y2="75" stroke="#475569" strokeWidth="0.8" />
            <line x1="120" y1="85" x2="170" y2="95" stroke="#475569" strokeWidth="0.8" />

            {/* Mentor node */}
            <circle cx="50" cy="60" r="12" fill="#8B5CF6" stroke="#0F172A" strokeWidth="2" />
            <text x="50" y="63" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle">M</text>

            {/* Mid nodes */}
            <circle cx="120" cy="35" r="9" fill="#38BDF8" stroke="#0F172A" strokeWidth="1.5" />
            <circle cx="120" cy="85" r="9" fill="#38BDF8" stroke="#0F172A" strokeWidth="1.5" />

            {/* Mentees nodes */}
            <circle cx="170" cy="25" r="6" fill="#1E293B" stroke="#cbd5e1" strokeWidth="1" />
            <circle cx="170" cy="45" r="6" fill="#1E293B" stroke="#cbd5e1" strokeWidth="1" />
            <circle cx="170" cy="75" r="6" fill="#1E293B" stroke="#cbd5e1" strokeWidth="1" />
            <circle cx="170" cy="95" r="6" fill="#1E293B" stroke="#cbd5e1" strokeWidth="1" />

            <Users className="w-5 h-5 text-portfolio-secondary absolute top-3 right-3 opacity-80" />
          </svg>
        );
      case 'e-commerce-website':
        return (
          <svg className="w-full h-full bg-slate-900/80 rounded-t-xl" viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg">
            {/* Front card display */}
            <rect x="25" y="30" width="85" height="55" rx="5" fill="#1E293B" stroke="#475569" strokeWidth="1" />
            {/* Chip */}
            <rect x="35" y="42" width="12" height="9" rx="2" fill="#e2e8f0" />
            <line x1="110" y1="30" x2="110" y2="85" stroke="#cbd5e1" />
            <circle cx="85" cy="65" r="8" fill="#8B5CF6" opacity="0.8" />
            <circle cx="95" cy="65" r="8" fill="#38BDF8" opacity="0.8" />

            {/* Checkout shopping cart */}
            <path d="M 135,40 L 140,55 L 165,55 L 170,40 Z" fill="none" stroke="#38BDF8" strokeWidth="1.5" strokeLinejoin="round" />
            <line x1="130" y1="35" x2="135" y2="40" stroke="#38BDF8" strokeWidth="1.5" />
            <circle cx="143" cy="63" r="3.5" fill="#8B5CF6" />
            <circle cx="162" cy="63" r="3.5" fill="#8B5CF6" />

            {/* Flow line */}
            <path d="M 115,80 Q 130,95 150,80" fill="none" stroke="#8B5CF6" strokeWidth="1.5" strokeDasharray="3 3" />

            <ShoppingCart className="w-5 h-5 text-portfolio-accent absolute top-3 right-3 opacity-80" />
          </svg>
        );
      default:
        return (
          <div className="w-full h-full bg-slate-900 flex items-center justify-center rounded-t-xl">
            <span className="text-slate-500 font-medium">Illustration Placeholder</span>
          </div>
        );
    }
  };

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Title */}
        <div className="flex flex-col mb-12 text-left">
          <span className="text-sm font-semibold tracking-widest text-portfolio-accent uppercase">Showcase</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2 font-sans">Featured Projects</h2>
          <div className="w-12 h-1 bg-gradient-to-r from-portfolio-accent to-portfolio-secondary rounded-full mt-4"></div>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap items-center justify-start gap-3 mb-10 pb-4 border-b border-slate-800/40">
          <div className="flex items-center gap-2 mr-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
            <Filter className="w-3.5 h-3.5" />
            <span>Category:</span>
          </div>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                filter === cat
                  ? 'bg-gradient-to-r from-portfolio-accent to-portfolio-secondary text-slate-950 font-semibold shadow-lg shadow-portfolio-accent/15'
                  : 'bg-slate-800/60 border border-slate-700/30 text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={project.id}
                className="glass-panel rounded-2xl flex flex-col justify-between overflow-hidden border border-slate-700/30 hover:border-portfolio-accent/30 hover:shadow-2xl hover:shadow-portfolio-accent/5 transition-all duration-300 glow-effect"
              >
                {/* Project Illustration Header */}
                <div className="h-44 relative w-full overflow-hidden border-b border-slate-800/50">
                  {renderProjectIllustration(project.id)}
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col text-left">
                  {/* Category and Title */}
                  <span className="text-[10px] uppercase font-bold tracking-widest text-portfolio-accent bg-portfolio-accent/10 px-2.5 py-1 rounded-full w-max mb-3">
                    {project.category}
                  </span>
                  
                  <h3 className="text-xl font-bold text-white group-hover:text-portfolio-accent transition-colors duration-200">
                    {project.title}
                  </h3>

                  {/* Technical Stack Badges */}
                  <div className="flex flex-wrap gap-1.5 mt-3 mb-4">
                    {project.tech.map((t, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-semibold bg-slate-800/60 text-slate-300 px-2 py-0.5 rounded border border-slate-700/30"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <p className="text-slate-400 font-light text-sm mb-5 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Highlights Bullet List */}
                  <ul className="space-y-2 mb-6 border-t border-slate-800/30 pt-4 text-xs text-slate-300 font-light list-disc list-inside">
                    {project.points.map((point, index) => (
                      <li key={index} className="leading-relaxed">
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Action Footer */}
                {project.github && (
                  <div className="p-6 pt-0 border-t border-slate-800/20 mt-auto">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-800 border border-slate-700/80 hover:border-portfolio-accent text-slate-200 transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      GitHub Repository
                    </a>
                  </div>
                )}
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Projects;
