
import React, { useEffect, useState } from 'react';

const ResultCard = ({ answers, total, t, onRestart }) => {
  const [showProgress, setShowProgress] = useState(false);
  const correctCount = answers.filter(a => a.isCorrect).length;
  const wrongCount = total - correctCount;
  const percentage = Math.round((correctCount / total) * 100);
  
  useEffect(() => {
    const timer = setTimeout(() => setShowProgress(true), 200);
    return () => clearTimeout(timer);
  }, []);

  let msg = percentage >= 80 ? t.congrats : t.try_again;
  let colorClass = percentage >= 80 ? 'text-emerald-500' : percentage >= 50 ? 'text-amber-500' : 'text-rose-500';
  let bgColorClass = percentage >= 80 ? 'bg-emerald-500' : percentage >= 50 ? 'bg-amber-500' : 'bg-rose-500';

  return (
    <div className="bg-white dark:bg-slate-800 rounded-[3rem] p-10 md:p-16 shadow-2xl text-center space-y-12 animate-in zoom-in duration-1000 border border-slate-100 dark:border-slate-700 relative overflow-hidden">
      {/* Dynamic Background */}
      <div className={`absolute -top-24 -left-24 w-96 h-96 rounded-full blur-[100px] opacity-10 transition-colors duration-1000 ${bgColorClass}`}></div>
      
      <div className="relative z-10 space-y-4">
        <h2 className="text-5xl md:text-6xl font-black tracking-tighter text-slate-900 dark:text-white uppercase">
          {t.score_title}
        </h2>
        <p className={`text-2xl font-black uppercase tracking-[0.3em] ${colorClass} animate-pulse`}>
          {msg}
        </p>
      </div>

      <div className="relative w-72 h-72 mx-auto group">
        <div className={`absolute inset-0 rounded-full blur-[50px] opacity-20 transition-all duration-1000 ${showProgress ? bgColorClass : 'bg-transparent'}`}></div>
        
        <svg className="w-full h-full transform -rotate-90 relative z-10 drop-shadow-2xl">
          <circle
            cx="144"
            cy="144"
            r="130"
            fill="transparent"
            stroke="currentColor"
            strokeWidth="20"
            className="text-slate-100 dark:text-slate-700/40"
          />
          <circle
            cx="144"
            cy="144"
            r="130"
            fill="transparent"
            stroke="currentColor"
            strokeWidth="24"
            strokeDasharray={816.81}
            strokeDashoffset={showProgress ? 816.81 - (816.81 * percentage) / 100 : 816.81}
            strokeLinecap="round"
            className={`${colorClass} transition-all duration-[2000ms] ease-out delay-300`}
            style={{ filter: 'drop-shadow(0 0 12px currentColor)' }}
          />
        </svg>
        
        <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
          <span className="text-8xl font-black text-slate-900 dark:text-white leading-none tracking-tighter">
            {showProgress ? percentage : 0}%
          </span>
          <span className="text-sm font-black tracking-[0.4em] text-slate-400 dark:text-slate-500 mt-4 uppercase">
            {t.percentage}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-xl mx-auto">
        <div className="group p-8 rounded-[2.5rem] bg-emerald-50 dark:bg-emerald-900/20 border-2 border-emerald-100 dark:border-emerald-500/20 flex items-center space-x-8 transition-transform hover:scale-105">
          <div className="w-16 h-16 rounded-2xl bg-emerald-500 text-white flex items-center justify-center text-3xl shadow-xl shadow-emerald-500/30 group-hover:rotate-12 transition-transform">
            <i className="fas fa-check-double"></i>
          </div>
          <div className="text-left">
            <p className="text-4xl font-black text-emerald-600 dark:text-emerald-400">{correctCount}</p>
            <p className="text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest mt-1">{t.correct_count}</p>
          </div>
        </div>
        <div className="group p-8 rounded-[2.5rem] bg-rose-50 dark:bg-rose-900/20 border-2 border-rose-100 dark:border-rose-500/20 flex items-center space-x-8 transition-transform hover:scale-105">
          <div className="w-16 h-16 rounded-2xl bg-rose-500 text-white flex items-center justify-center text-3xl shadow-xl shadow-rose-500/30 group-hover:-rotate-12 transition-transform">
            <i className="fas fa-times-circle"></i>
          </div>
          <div className="text-left">
            <p className="text-4xl font-black text-rose-600 dark:text-rose-400">{wrongCount}</p>
            <p className="text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest mt-1">{t.wrong_count}</p>
          </div>
        </div>
      </div>

      <div className="pt-10 flex flex-col sm:flex-row items-center justify-center gap-6">
        <button
          onClick={() => window.location.reload()}
          className="group w-full sm:w-auto px-14 py-6 bg-yellow-500 text-slate-900 font-black rounded-3xl hover:bg-yellow-400 shadow-2xl shadow-yellow-500/30 transition-all flex items-center justify-center space-x-4 active:scale-95"
        >
          <i className="fas fa-sync-alt group-hover:rotate-180 transition-transform duration-700"></i>
          <span className="uppercase tracking-[0.2em]">{t.restart}</span>
        </button>
        <button
          onClick={onRestart}
          className="w-full sm:w-auto px-14 py-6 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black rounded-3xl hover:opacity-90 transition-all flex items-center justify-center space-x-4 active:scale-95 shadow-2xl shadow-slate-900/30 dark:shadow-none"
        >
          <i className="fas fa-home"></i>
          <span className="uppercase tracking-[0.2em]">{t.home}</span>
        </button>
      </div>
    </div>
  );
};

export default ResultCard;
