
import React, { useState, useEffect } from 'react';
import QuizContainer from './components/QuizContainer';
import Header from './components/Header';
import { translations } from './data/translations';

const App = () => {
  const [lang, setLang] = useState(localStorage.getItem('js_quiz_lang') || 'uz');
  const [theme, setTheme] = useState(localStorage.getItem('js_quiz_theme') || 'light');
  const [quizStarted, setQuizStarted] = useState(false);
  const [difficulty, setDifficulty] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('js_quiz_lang', lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('js_quiz_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.body.classList.add('bg-slate-900', 'text-white');
      document.body.classList.remove('bg-slate-50', 'text-slate-900');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('bg-slate-900', 'text-white');
      document.body.classList.add('bg-slate-50', 'text-slate-900');
    }
  }, [theme]);

  const toggleTheme = () => setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  const t = translations[lang];

  return (
    <div className={`min-h-screen transition-all duration-500 ${theme === 'dark' ? 'dark' : ''}`}>
      <Header 
        lang={lang} 
        setLang={setLang} 
        theme={theme} 
        toggleTheme={toggleTheme} 
        t={t}
      />
      
      <main className="max-w-4xl mx-auto px-4 py-12">
        {!quizStarted ? (
          <div className="flex flex-col items-center justify-center space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            {/* Header Section */}
            <div className="text-center space-y-6">
              <div className="relative inline-block group">
                <div className="absolute -inset-6 bg-gradient-to-tr from-yellow-400 via-amber-500 to-orange-600 rounded-[2.5rem] blur-2xl opacity-30 group-hover:opacity-60 transition duration-1000"></div>
                <div className="relative p-8 bg-yellow-400 dark:bg-yellow-500 rounded-[2rem] shadow-2xl transform transition hover:scale-110 duration-500 cursor-pointer">
                  <i className="fab fa-js text-7xl text-slate-900"></i>
                </div>
              </div>
              
              <div className="space-y-3">
                <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-slate-900 dark:text-white">
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-500 via-amber-500 to-orange-600">
                    {t.app_title}
                  </span>
                </h1>
                <p className="text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed">
                  {t.hero_desc}
                </p>
              </div>
            </div>

            {/* Difficulty Selection */}
            <div className="w-full max-w-3xl space-y-6">
              <h3 className="text-center text-sm font-black uppercase tracking-[0.3em] text-slate-400 dark:text-slate-500">
                {t.select_diff}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {[
                  { id: 'easy', label: t.easy, color: 'emerald', icon: 'fa-leaf' },
                  { id: 'medium', label: t.medium, color: 'amber', icon: 'fa-fire' },
                  { id: 'hard', label: t.hard, color: 'rose', icon: 'fa-skull' }
                ].map((d) => (
                  <button
                    key={d.id}
                    onClick={() => setDifficulty(d.id)}
                    className={`p-6 rounded-[2rem] border-4 transition-all duration-300 group flex flex-col items-center space-y-3 ${
                      difficulty === d.id 
                      ? `bg-${d.color}-500 border-${d.color}-400 text-white scale-105 shadow-2xl shadow-${d.color}-500/30`
                      : `bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-800 hover:border-${d.color}-400 text-slate-900 dark:text-white`
                    }`}
                  >
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl transition-transform group-hover:rotate-12 ${
                      difficulty === d.id ? 'bg-white/20' : `bg-${d.color}-50 dark:bg-${d.color}-900/20 text-${d.color}-500`
                    }`}>
                      <i className={`fas ${d.icon}`}></i>
                    </div>
                    <span className="text-lg font-black uppercase tracking-wider">{d.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {difficulty && (
              <button 
                onClick={() => setQuizStarted(true)}
                className="group relative px-20 py-6 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black text-2xl rounded-3xl hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-slate-900/40 dark:shadow-white/10 animate-in slide-in-from-top-4"
              >
                <span className="relative z-10 flex items-center space-x-4">
                  <span>{t.start_btn}</span>
                  <i className="fas fa-play text-yellow-400 group-hover:translate-x-1 transition-transform"></i>
                </span>
              </button>
            )}
          </div>
        ) : (
          <QuizContainer 
            lang={lang} 
            t={t} 
            difficulty={difficulty!} 
            onRestart={() => {
              setQuizStarted(false);
              setDifficulty(null);
            }} 
          />
        )}
      </main>

      <footer className="text-center py-16 text-slate-400 text-sm font-bold uppercase tracking-widest">
        <div className="flex justify-center space-x-8 mb-6">
          <i className="fab fa-github hover:text-slate-900 dark:hover:text-white cursor-pointer transition-colors text-2xl"></i>
          <i className="fab fa-linkedin hover:text-slate-900 dark:hover:text-white cursor-pointer transition-colors text-2xl"></i>
          <i className="fab fa-telegram hover:text-slate-900 dark:hover:text-white cursor-pointer transition-colors text-2xl"></i>
        </div>
        <p>© 2025 JS MASTER. {t.footer_note}</p>
      </footer>
    </div>
  );
};

export default App;
