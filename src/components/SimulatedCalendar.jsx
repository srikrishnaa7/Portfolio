import React, { useMemo } from 'react';

const SimulatedCalendar = () => {
  // Generate contribution data for the last 52 weeks (approx 364 days)
  const calendarData = useMemo(() => {
    const data = [];
    const today = new Date();
    const startDate = new Date();
    startDate.setDate(today.getDate() - 364);

    // Days of week
    for (let i = 0; i < 365; i++) {
      const currentDate = new Date(startDate);
      currentDate.setDate(startDate.getDate() + i);

      // Determine level based on simulated commit behavior
      // Weekdays have more commits, weekends have fewer
      const dayOfWeek = currentDate.getDay();
      const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
      
      let randomVal = Math.random();
      let level = 0; // 0: no commits, 1-4: grades of green/cyan

      if (isWeekend) {
        if (randomVal > 0.85) level = 1;
        else if (randomVal > 0.95) level = 2;
      } else {
        if (randomVal > 0.85) level = 4;
        else if (randomVal > 0.65) level = 3;
        else if (randomVal > 0.4) level = 2;
        else if (randomVal > 0.15) level = 1;
      }

      // Add occasional dry spells (vacation/exams)
      const dayOfYear = i;
      if ((dayOfYear > 120 && dayOfYear < 135) || (dayOfYear > 270 && dayOfYear < 280)) {
        level = Math.random() > 0.85 ? 1 : 0;
      }

      let count = 0;
      if (level === 1) count = Math.floor(Math.random() * 2) + 1;
      else if (level === 2) count = Math.floor(Math.random() * 3) + 3;
      else if (level === 3) count = Math.floor(Math.random() * 4) + 6;
      else if (level === 4) count = Math.floor(Math.random() * 5) + 10;

      data.push({
        date: currentDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        level,
        count
      });
    }
    return data;
  }, []);

  // Group by weeks
  const weeks = useMemo(() => {
    const w = [];
    let currentWeek = [];
    calendarData.forEach((day, index) => {
      currentWeek.push(day);
      if (currentWeek.length === 7 || index === calendarData.length - 1) {
        w.push(currentWeek);
        currentWeek = [];
      }
    });
    return w;
  }, [calendarData]);

  // Color mapping matching our cyber accent theme (Cyan/Purple-ish greens)
  const getLevelClass = (level) => {
    switch (level) {
      case 0: return 'bg-slate-800/50 dark:bg-slate-800/40 html-light:bg-slate-200';
      case 1: return 'bg-emerald-950/70 text-emerald-300 dark:bg-emerald-950/50 html-light:bg-emerald-100';
      case 2: return 'bg-emerald-800/80 text-emerald-100 dark:bg-emerald-800/60 html-light:bg-emerald-300';
      case 3: return 'bg-[#38BDF8] text-slate-900 shadow-[0_0_8px_rgba(56,189,248,0.3)]';
      case 4: return 'bg-[#8B5CF6] text-white shadow-[0_0_12px_rgba(139,92,246,0.5)]';
      default: return 'bg-slate-800/50';
    }
  };

  return (
    <div className="glass-panel rounded-2xl p-6 relative overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-portfolio-accent/5">
      {/* Background radial highlight */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-portfolio-accent/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h4 className="text-lg font-semibold text-white html-light:text-slate-900 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-portfolio-accent animate-ping"></span>
            GitHub Contribution Activity
          </h4>
          <p className="text-sm text-slate-400 html-light:text-slate-500">Visualizing commits, pull requests, and code reviews</p>
        </div>
        <div className="text-right">
          <span className="text-2xl font-bold bg-gradient-to-r from-portfolio-accent to-portfolio-secondary bg-clip-text text-transparent">
            1,248+ Commits
          </span>
          <p className="text-xs text-slate-500 html-light:text-slate-400">Over the past year</p>
        </div>
      </div>

      <div className="overflow-x-auto pb-2 scrollbar-thin">
        <div className="flex gap-1 min-w-[720px] justify-between">
          {weeks.map((week, wIndex) => (
            <div key={wIndex} className="flex flex-col gap-1">
              {week.map((day, dIndex) => (
                <div
                  key={dIndex}
                  className={`w-3.5 h-3.5 rounded-sm transition-all duration-150 cursor-pointer hover:scale-125 group relative ${getLevelClass(day.level)}`}
                >
                  {/* Tooltip */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max px-3 py-1.5 text-xs text-slate-200 bg-[#0F172A] border border-slate-700/80 rounded-lg shadow-xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-50">
                    <span className="font-semibold text-portfolio-accent">{day.count === 0 ? 'No' : day.count} commits</span>
                    <span className="text-slate-400 block text-[10px] mt-0.5">{day.date}</span>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-end gap-2 mt-4 text-xs text-slate-400 html-light:text-slate-500">
        <span>Less</span>
        <div className="w-3 h-3 rounded-sm bg-slate-800/50 html-light:bg-slate-200"></div>
        <div className="w-3 h-3 rounded-sm bg-emerald-950/70 html-light:bg-emerald-100"></div>
        <div className="w-3 h-3 rounded-sm bg-emerald-800/80 html-light:bg-emerald-300"></div>
        <div className="w-3 h-3 rounded-sm bg-[#38BDF8]"></div>
        <div className="w-3 h-3 rounded-sm bg-[#8B5CF6]"></div>
        <span>More</span>
      </div>
    </div>
  );
};

export default SimulatedCalendar;
