import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Question } from '../data/questions';
import { useQuiz } from '../hooks/useQuiz';

interface QuizScreenProps {
  onFinish: (answers: Record<number, number>) => void;
  questions: Question[];
}

export function QuizScreen({ onFinish, questions }: QuizScreenProps) {
  const sortedQuestions = useMemo(() => {
    return [...questions].sort((a, b) => a.id - b.id);
  }, [questions]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [direction, setDirection] = useState(0);
  const [isNavigating, setIsNavigating] = useState(false);

  const currentQuestion = sortedQuestions[currentIndex];
  const totalQuestions = sortedQuestions.length;
  const progress = ((currentIndex + 1) / totalQuestions) * 100;

  const handleOptionSelect = (value: number) => {
    if (isNavigating) return;
    
    setIsNavigating(true);
    const newAnswers = { ...answers, [currentQuestion.id]: value };
    setAnswers(newAnswers);

    setTimeout(() => {
      if (currentIndex < totalQuestions - 1) {
        setDirection(1);
        setCurrentIndex(prev => prev + 1);
        setIsNavigating(false);
      } else {
        onFinish(newAnswers);
        // Do not set isNavigating(false) here to prevent further clicks
      }
    }, 300);
  };

  if (!currentQuestion) return null;

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 50 : -50,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 50 : -50,
      opacity: 0,
      scale: 0.95,
    }),
  };

  return (
    <div className="flex flex-col min-h-screen bg-white font-['Noto_Sans_SC',sans-serif] overflow-hidden relative">
      {/* Background Texture - Matches Welcome Screen */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.03]"
           style={{
               backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
           }}
      />
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.4]"
           style={{
               backgroundImage: `radial-gradient(#E5E7EB 1px, transparent 1px)`,
               backgroundSize: '20px 20px'
           }}
      />

      {/* Header */}
      <div className="flex flex-col items-center pt-6 pb-2 z-10 relative">
        <h1 className="text-[#23425E] font-black text-xl tracking-wider mb-3 font-['Mochiy_Pop_One'] drop-shadow-sm">
          OiShii Me!
        </h1>
        {/* Progress Bar - Updated Colors */}
        <div className="w-full max-w-[240px] h-3 bg-white rounded-full overflow-hidden border-2 border-[#23425E] p-0.5 shadow-sm">
          <motion.div 
            className="h-full bg-[#DFF883] rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          />
        </div>
        <div className="text-[#23425E] text-[10px] font-bold mt-2 tracking-wide font-['Mochiy_Pop_One'] opacity-60">
          QUESTION {currentIndex + 1} / {totalQuestions}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-start pt-4 px-6 w-full max-w-md mx-auto relative z-10">
        <AnimatePresence mode='wait' custom={direction}>
          <motion.div
            key={currentQuestion.id}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="w-full flex flex-col items-center"
          >
            {/* Question Text */}
            <div className="text-center mb-6 px-4 relative">
              <h2 className="text-[24px] font-bold text-[#23425E] leading-relaxed drop-shadow-sm rotate-1 transform origin-center">
                {currentQuestion.text}
              </h2>
              {/* Hand-drawn underline - Updated Color */}
              <svg className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[90%] h-[12px] text-[#C6DB96] opacity-80" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 12 100 5" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeDasharray="8 8" />
              </svg>
            </div>

            {/* Options - Updated Colors */}
            <div className="w-full flex flex-col gap-4">
              {currentQuestion.options.map((option, idx) => {
                const isSelected = answers[currentQuestion.id] === option.value;
                // isNavigating is handled by parent, but we can't access it here easily without moving handleOptionSelect logic.
                // But handleOptionSelect is available in scope.
                
                return (
                  <motion.button
                    key={idx}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleOptionSelect(option.value)}
                    className={`
                      relative w-full text-left p-5 rounded-2xl border-2 transition-all duration-200 group
                      ${isSelected 
                        ? 'border-[#23425E] bg-[#23425E] shadow-[0_4px_0_#16293A] transform translate-y-[-2px]' 
                        : 'border-[#23425E] bg-white hover:bg-[#F0FDF4] shadow-[0_4px_0_#23425E]'}
                    `}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <span className={`
                          flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-black border-2 transition-colors
                          ${isSelected 
                            ? 'bg-white text-[#23425E] border-white' 
                            : 'bg-[#F3F4F6] text-[#23425E] border-[#23425E] group-hover:bg-[#DFF883] group-hover:border-[#23425E]'}
                        `}>
                          {option.label}
                        </span>
                        <span className={`text-[19px] font-bold leading-relaxed transition-colors tracking-wide ${
                          isSelected ? 'text-white' : 'text-[#23425E]'
                        }`}>
                          {option.text}
                        </span>
                      </div>
                      
                      {isSelected && (
                        <motion.div 
                          initial={{ scale: 0 }} 
                          animate={{ scale: 1 }}
                          className="text-[#DFF883] ml-2"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg>
                        </motion.div>
                      )}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
