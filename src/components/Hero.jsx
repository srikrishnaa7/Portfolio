import React, { useEffect, useRef, useState } from 'react';
import { Mail, MapPin, Linkedin, Github, Terminal, ArrowRight, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';

const Hero = () => {
  const canvasRef = useRef(null);
  const [typedText, setTypedText] = useState('');
  const titles = portfolioData.profile.titles;
  const [titleIndex, setTitleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Typing Effect Logic
  useEffect(() => {
    const currentTitle = titles[titleIndex];
    let timer;
    
    if (isDeleting) {
      timer = setTimeout(() => {
        setTypedText(currentTitle.substring(0, charIndex - 1));
        setCharIndex(prev => prev - 1);
      }, 40);
    } else {
      timer = setTimeout(() => {
        setTypedText(currentTitle.substring(0, charIndex + 1));
        setCharIndex(prev => prev + 1);
      }, 90);
    }

    // Determine state switches
    if (!isDeleting && charIndex === currentTitle.length) {
      timer = setTimeout(() => setIsDeleting(true), 1500); // Wait before delete
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, titleIndex, titles]);

  // Interactive Particle Network Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = canvas.parentElement.offsetWidth);
    let height = (canvas.height = canvas.parentElement.offsetHeight);

    const handleResize = () => {
      if (canvas && canvas.parentElement) {
        width = canvas.width = canvas.parentElement.offsetWidth;
        height = canvas.height = canvas.parentElement.offsetHeight;
      }
    };
    window.addEventListener('resize', handleResize);

    const particles = [];
    const particleCount = Math.min(60, Math.floor((width * height) / 12000));
    const connectionDistance = 110;
    const mouse = { x: null, y: null, radius: 150 };

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.7;
        this.vy = (Math.random() - 0.5) * 0.7;
        this.radius = Math.random() * 2 + 1.5;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx = -this.vx;
        if (this.y < 0 || this.y > height) this.vy = -this.vy;

        // Mouse repeller/puller force
        if (mouse.x != null && mouse.y != null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const distance = Math.hypot(dx, dy);
          if (distance < mouse.radius) {
            const force = (mouse.radius - distance) / mouse.radius;
            this.x -= (dx / distance) * force * 0.6;
            this.y -= (dy / distance) * force * 0.6;
          }
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(56, 189, 248, 0.6)';
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const onMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    canvas.addEventListener('mousemove', onMouseMove);
    canvas.addEventListener('mouseleave', onMouseLeave);

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Render lines between nodes
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();

        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.hypot(dx, dy);

          if (dist < connectionDistance) {
            const alpha = (connectionDistance - dist) / connectionDistance;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(139, 92, 246, ${alpha * 0.25})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (canvas) {
        canvas.removeEventListener('mousemove', onMouseMove);
        canvas.removeEventListener('mouseleave', onMouseLeave);
      }
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section id="hero" className="min-h-screen relative flex items-center pt-20 overflow-hidden">
      {/* Background canvas */}
      <div className="absolute inset-0 z-0">
        <canvas ref={canvasRef} className="w-full h-full opacity-60" />
      </div>

      {/* Decorative gradient glowing spheres */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-portfolio-accent/10 rounded-full blur-3xl -z-10 animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-portfolio-secondary/5 rounded-full blur-3xl -z-10 animate-float"></div>

      <div className="max-w-4xl mx-auto px-6 w-full flex flex-col items-center justify-center text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center justify-center text-center"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
            Hi, I'm <span className="bg-gradient-to-r from-portfolio-accent to-portfolio-secondary bg-clip-text text-transparent">Sri Krishnaa T</span>
          </h1>

          <div className="mt-3 text-xl sm:text-2xl font-semibold text-slate-300 min-h-[40px] flex items-center justify-center">
            <span className="cursor-blink">{typedText}</span>
          </div>

          <p className="mt-6 text-base sm:text-lg text-slate-400 max-w-2xl font-light leading-relaxed">
            {portfolioData.profile.tagline}
          </p>

          {/* Quick Info Tags */}
          <div className="flex flex-wrap justify-center gap-4 mt-8 text-sm text-slate-300">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-portfolio-card/60 border border-slate-700/50">
              <MapPin className="w-4 h-4 text-portfolio-accent" />
              <span>{portfolioData.profile.location}</span>
            </div>
            <a href={`mailto:${portfolioData.profile.email}`} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-portfolio-card/60 border border-slate-700/50 hover:border-portfolio-accent/40 transition-colors">
              <Mail className="w-4 h-4 text-portfolio-accent" />
              <span>{portfolioData.profile.email}</span>
            </a>
          </div>

          {/* Call to action buttons */}
          <div className="flex flex-wrap justify-center gap-4 mt-10">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium bg-gradient-to-r from-portfolio-accent to-portfolio-secondary text-slate-950 font-bold hover:shadow-[0_0_20px_rgba(56,189,248,0.4)] transition-all duration-300 hover:scale-105"
            >
              Let's Connect
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={portfolioData.profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium bg-portfolio-card border border-slate-700 hover:border-portfolio-accent/60 text-white transition-all duration-300 hover:scale-105"
            >
              Download Resume
              <Download className="w-4 h-4 text-portfolio-accent" />
            </a>
          </div>

          {/* Social Profiles Grid */}
          <div className="flex items-center justify-center gap-5 mt-12 text-slate-400">
            <span className="text-xs uppercase tracking-wider font-semibold text-slate-500">Profiles:</span>
            <a href={portfolioData.profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-portfolio-accent transition-colors duration-200">
              <Github className="w-5 h-5" />
            </a>
            <a href={portfolioData.profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-portfolio-accent transition-colors duration-200">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href={portfolioData.profile.leetcode} target="_blank" rel="noopener noreferrer" className="hover:text-portfolio-accent transition-colors duration-200">
              <Terminal className="w-5 h-5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
