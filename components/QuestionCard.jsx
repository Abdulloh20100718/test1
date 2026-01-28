
import React, { useState, useEffect } from 'react';

const QuestionCard = ({ question, lang, t, onAnswer, onNext, isLast }) => {
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [hasAnswered, setHasAnswered] = useState(false);

  useEffect(() => {
    setSelectedIdx(null);
    setHasAnswered(false);
  }, [question]);

  const handleOptionClick = (idx) => {
    if (hasAnswered) return;
    setSelectedIdx(idx);
    setHasAnswered(true);
    onAnswer(idx === question.correctIndex);
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-[3rem] p-8 md:p-12 shadow-2xl shadow-slate-200/60 dark:shadow-none border border-slate-100 dark:border-slate-700/50 animate-in fade-in slide-in-from-right-8 duration-500 relative overflow-hidden">
      <div className="absolute top-0 right-0 -mt-16 -mr-16 w-64 h-64 bg-yellow-400/5 dark:bg-yellow-400/10 rounded-full blur-[80px]"></div>
      
      <div className="relative z-10">
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <span className="inline-flex items-center space-x-2 px-5 py-2 bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 text-xs font-black rounded-xl uppercase tracking-[0.2em] border border-amber-200 dark:border-amber-800">
              <i className="fas fa-bookmark"></i>
              <span>{question.topic}</span>
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black leading-tight text-slate-900 dark:text-white tracking-tighter">
            {question.question[lang]}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5">
          {question.options[lang].map((opt, idx) => {
            let stateClass = "bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-700 hover:border-amber-400 dark:hover:border-amber-500 text-slate-800 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-900 cursor-pointer shadow-sm hover:shadow-xl hover:-translate-y-1";
            
            if (hasAnswered) {
              if (idx === question.correctIndex) {
                // To'g'ri javob: To'yingan yashil fon va oq matn
                stateClass = "bg-emerald-600 dark:bg-emerald-600 border-emerald-400 text-white ring-8 ring-emerald-500/10 z-10 scale-[1.03] shadow-2xl shadow-emerald-500/30";
              } else if (idx === selectedIdx) {
                // Noto'g'ri tanlangan: To'yingan qizil fon va oq matn
                stateClass = "bg-rose-600 dark:bg-rose-600 border-rose-400 text-white ring-8 ring-rose-500/10 z-10 shadow-2xl shadow-rose-500/30 animate-shake";
              } else {
                stateClass = "opacity-20 grayscale border-slate-200 dark:border-slate-800 cursor-default scale-95";
              }
            }

            return (
              <div
                key={idx}
                onClick={() => handleOptionClick(idx)}
                className={`group p-6 rounded-[2rem] border-2 transition-all duration-500 flex items-center space-x-6 relative ${stateClass}`}
              >
                <div className={`shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center font-black text-xl transition-all duration-300 ${
                  hasAnswered && (idx === question.correctIndex || idx === selectedIdx) 
                  ? 'bg-white/20 text-white rotate-[360deg]' 
                  : 'bg-white dark:bg-slate-800 text-slate-400 dark:text-slate-500 group-hover:bg-yellow-400 group-hover:text-slate-900 group-hover:scale-110 shadow-sm'
                }`}>
                  {String.fromCharCode(65 + idx)}
                </div>
                
                <span className="text-xl font-bold leading-snug flex-1">{opt}</span>
                
                {hasAnswered && idx === question.correctIndex && (
                  <div className="w-10 h-10 rounded-full bg-white/30 text-white flex items-center justify-center animate-bounce">
                    <i className="fas fa-check"></i>
                  </div>
                )}
                {hasAnswered && idx === selectedIdx && idx !== question.correctIndex && (
                  <div className="w-10 h-10 rounded-full bg-white/30 text-white flex items-center justify-center">
                    <i className="fas fa-times"></i>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {hasAnswered && (
          <div className="mt-14 pt-10 border-t-2 border-slate-100 dark:border-slate-700/50 flex flex-col sm:flex-row items-center justify-between gap-8 animate-in slide-in-from-top-6 duration-700">
            <div className={`flex items-center space-x-5 px-10 py-5 rounded-[2rem] font-black text-2xl transition-all duration-500 ${
              selectedIdx === question.correctIndex 
              ? 'bg-emerald-500 text-white shadow-2xl shadow-emerald-500/40' 
              : 'bg-rose-500 text-white shadow-2xl shadow-rose-500/40'
            }`}>
              <i className={`fas ${selectedIdx === question.correctIndex ? 'fa-smile-beam' : 'fa-sad-tear'} text-3xl`}></i>
              <span className="uppercase tracking-[0.2em]">{selectedIdx === question.correctIndex ? t.correct : t.wrong}</span>
            </div>
            <button
              onClick={onNext}
              className="group w-full sm:w-auto px-16 py-6 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black text-xl rounded-[2rem] hover:scale-105 active:scale-95 transition-all flex items-center justify-center space-x-4 shadow-2xl shadow-slate-900/30 dark:shadow-none"
            >
              <span>{isLast ? t.finish : t.next}</span>
              <i className="fas fa-arrow-right transition-transform group-hover:translate-x-2"></i>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuestionCard;
