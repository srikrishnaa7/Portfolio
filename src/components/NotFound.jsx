import React from 'react';
import { ShieldAlert, RefreshCw, Home } from 'lucide-react';

const NotFound = ({ onBackHome }) => {
  return (
    <div className="min-h-screen bg-[#0F172A] text-white flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background glowing spheres */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-portfolio-accent/10 rounded-full blur-3xl -z-10 animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-portfolio-secondary/5 rounded-full blur-3xl -z-10 animate-float"></div>

      <div className="max-w-md w-full text-center glass-panel p-8 rounded-3xl border border-slate-700/40 relative">
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-portfolio-accent via-portfolio-secondary to-portfolio-accent"></div>
        
        {/* Shield icon */}
        <div className="w-16 h-16 rounded-2xl bg-slate-800 flex items-center justify-center mx-auto mb-6 border border-slate-700/60 shadow-lg">
          <ShieldAlert className="w-9 h-9 text-portfolio-accent animate-bounce" />
        </div>

        <h1 className="text-6xl font-extrabold bg-gradient-to-r from-portfolio-accent to-portfolio-secondary bg-clip-text text-transparent mb-2">
          404
        </h1>
        <h2 className="text-xl font-bold text-slate-100">
          Neural Link Severed
        </h2>
        
        <p className="text-slate-400 font-light text-sm mt-4 leading-relaxed">
          The requested coordinate you attempted to query does not exist in our dataset. It appears to be completely Out of Distribution (OOD).
        </p>

        {/* Diagnostic logs box */}
        <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4 mt-6 text-left font-mono text-[11px] text-slate-500 space-y-1 select-none">
          <p className="text-portfolio-accent">&gt; RUNNING_DIAGNOSTIC...</p>
          <p>&gt; status: 404_LINK_NOT_FOUND</p>
          <p>&gt; payload: null</p>
          <p>&gt; advice: Retrace steps back to coordinate index 0.0</p>
        </div>

        <div className="flex gap-4 mt-8">
          <button
            onClick={() => window.location.reload()}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold bg-slate-800 border border-slate-700 text-slate-200 text-sm hover:border-portfolio-accent transition-colors"
          >
            <RefreshCw className="w-4 h-4 text-slate-400" />
            Recalibrate
          </button>
          
          <button
            onClick={onBackHome}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-bold bg-gradient-to-r from-portfolio-accent to-portfolio-secondary text-slate-950 text-sm hover:shadow-[0_0_15px_rgba(56,189,248,0.3)] transition-all duration-300 hover:scale-[1.02]"
          >
            <Home className="w-4 h-4" />
            Base URL
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
