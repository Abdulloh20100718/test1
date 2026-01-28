
import React from 'react';

const Header = ({ lang, setLang, theme, toggleTheme, t }) => {
  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-all">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-3 group cursor-pointer">
          <div className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center shadow-lg shadow-yellow-400/20 group-hover:rotate-12 transition-transform duration-300">
            <i className="fab fa-js text-slate-900 font-bold text-xl"></i>
          </div>
          <div className="flex flex-col">
            <span className="font-black text-xl tracking-tighter leading-none text-slate-900 dark:text-white">
              Abdulloh <span className="text-yellow-500 italic">test</span>
            </span>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500 leading-none mt-0.5">
              Learning Center
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
            {['uz', 'ru', 'en'].map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-3 py-1.5 rounded-lg text-xs font-black uppercase transition-all ${
                  lang === l 
                  ? 'bg-white dark:bg-slate-700 shadow-md text-yellow-600 dark:text-yellow-400 scale-105' 
                  : 'text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {l}
              </button>
            ))}
          </div>

          <button
            onClick={toggleTheme}
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all border border-slate-200 dark:border-slate-700 active:scale-90"
          >
            {theme === 'light' ? <i className="fas fa-moon"></i> : <i className="fas fa-sun text-yellow-400"></i>}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
