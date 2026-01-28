
import React, { useState, useEffect } from 'react';
import { questionsData } from '../data/questions';
import QuestionCard from './QuestionCard';
import ResultCard from './ResultCard';

const QuizContainer = ({ lang, t, difficulty, onRestart }) => {
  const [currentQuestions, setCurrentQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    // Tanlangan qiyinchilik bo'yicha savollarni filter qilish
    const filtered = questionsData.filter(q => q.difficulty === difficulty);
    const shuffled = [...filtered].sort(() => Math.random() - 0.5).slice(0, 20);
    
    const prepared = shuffled.map(q => {
      const indices = [0, 1, 2, 3].sort(() => Math.random() - 0.5);
      const shuffledOptions = {
        uz: indices.map(i => q.options.uz[i]),
        ru: indices.map(i => q.options.ru[i]),
        en: indices.map(i => q.options.en[i]),
      };
      const newCorrectIndex = indices.indexOf(q.correctIndex);
      
      return {
        ...q,
        options: shuffledOptions,
        correctIndex: newCorrectIndex
      };
    });

    setCurrentQuestions(prepared);
  }, [difficulty]);

  const handleAnswer = (isCorrect) => {
    setAnswers(prev => [...prev, { isCorrect }]);
  };

  const handleNext = () => {
    if (currentIndex < currentQuestions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setIsFinished(true);
    }
  };

  if (currentQuestions.length === 0) return (
    <div className="flex flex-col items-center py-24 space-y-6">
      <div className="w-16 h-16 border-8 border-yellow-400 border-t-transparent rounded-full animate-spin"></div>
      <p className="text-xl font-black text-slate-400 animate-pulse uppercase tracking-[0.2em]">{t.loading}</p>
    </div>
  );

  if (isFinished) {
    return (
      <ResultCard 
        answers={answers} 
        total={currentQuestions.length} 
        t={t} 
        onRestart={onRestart} 
      />
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div className="px-5 py-2 bg-slate-100 dark:bg-slate-800 rounded-2xl text-lg font-black text-slate-600 dark:text-slate-400">
          {currentIndex + 1} <span className="opacity-30">/</span> {currentQuestions.length}
        </div>
        <div className="flex-1 mx-6 h-4 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden shadow-inner">
          <div 
            className="h-full bg-gradient-to-r from-yellow-400 to-amber-500 transition-all duration-700 ease-out" 
            style={{ width: `${((currentIndex + 1) / currentQuestions.length) * 100}%` }}
          />
        </div>
      </div>

      <QuestionCard 
        question={currentQuestions[currentIndex]}
        lang={lang}
        t={t}
        onAnswer={handleAnswer}
        onNext={handleNext}
        isLast={currentIndex === currentQuestions.length - 1}
      />
    </div>
  );
};

export default QuizContainer;
