import React, { useState, useEffect } from 'react';
import ResultPageTemplate from './components/ResultPageTemplate';
import { mbtiDataMap } from './data/index';
import { WelcomeScreen } from './components/WelcomeScreen';
import { QuizScreen } from './components/QuizScreen';
import { ResultPlaceholder } from './components/ResultPlaceholder';
import { LoadingScreen } from './components/LoadingScreen'; // Import LoadingScreen
import { InfiniteCanvas } from './components/InfiniteCanvas'; // Import Canvas
import { calculateMBTI } from './hooks/useQuiz';
import { questions } from './data/questions';
import { ErrorBoundary } from './components/ErrorBoundary';
import { useUser } from '../hooks/useUser'; // Import Hook
import { mockBackend } from '../services/mockBackend'; // Import Service

type Screen = 'loading' | 'welcome' | 'quiz' | 'analyzing' | 'result' | 'canvas';

export default function App() {
  const { user, loading: userLoading, refreshUser } = useUser();
  const [screen, setScreen] = useState<Screen>('loading');
  const [nickname, setNickname] = useState('');
  const [result, setResult] = useState<{ mbti: string, resultId: string } | null>(null);

  // Auto-redirect logic
  useEffect(() => {
    if (!userLoading && user) {
      if (user.mbti) {
        // User has finished test before -> Go to Canvas
        // But if we are already in result/quiz (e.g. from retake), don't force jump
        if (screen === 'loading') {
            setScreen('canvas');
        }
      } else {
        // New user -> Welcome
        if (screen === 'loading') {
            setScreen('welcome');
        }
      }
    }
  }, [user, userLoading]);

  const handleStart = (name: string) => {
    setNickname(name);
    setScreen('quiz');
  };

  const handleFinish = async (answers: Record<number, number>) => {
    const res = calculateMBTI(answers);
    const mbti = res.mbti;
    
    setResult({ mbti, resultId: res.resultId });
    
    // Save result to backend immediately
    if (user) {
        // We need to await this to ensure data is in DB before moving on
        try {
            await mockBackend.saveResult(user.id, mbti, nickname);
            // Refresh user data to get the latest MBTI from backend
            await refreshUser();
        } catch (e) {
            console.error("Failed to save result:", e);
        }
    }
    
    // Go to analyzing screen first
    setScreen('analyzing');
  };

  const handleAnalysisComplete = () => {
    setScreen('result');
  };

  // Called when user clicks "Save Result" or similar on Result Page
  const handleGoToCanvas = () => {
    setScreen('canvas');
  };

  const handleViewResult = () => {
    setScreen('result');
  };

  const handleRetake = () => {
    setScreen('welcome');
    setResult(null);
    setNickname('');
  };

  if (userLoading || screen === 'loading') {
    return (
        <div className="h-screen w-screen flex items-center justify-center bg-white">
            <div className="animate-spin text-4xl">🍣</div>
        </div>
    );
  }

  return (
    <div className="h-screen w-screen overflow-hidden bg-white font-['Noto_Sans_SC',sans-serif]">
      <ErrorBoundary>
        {screen === 'welcome' && <WelcomeScreen onStart={handleStart} />}
        
        {screen === 'quiz' && (
          <QuizScreen 
            questions={questions} 
            onFinish={handleFinish} 
          />
        )}

        {screen === 'analyzing' && (
            <LoadingScreen onFinish={handleAnalysisComplete} />
        )}
        
        {screen === 'result' && (result || user?.mbti) && (
          mbtiDataMap[result?.mbti || user?.mbti || ''] ? (
            <ResultPageTemplate 
                data={mbtiDataMap[result?.mbti || user?.mbti || '']} 
                onRestart={handleRetake}       // Left button: Refresh -> Go to Welcome
                onSave={handleGoToCanvas}      // Right button: Save -> Go to Canvas
            />
          ) : (
            <ResultPlaceholder 
              mbti={result?.mbti || user?.mbti || ''} 
              resultId={result?.resultId || user?.id || ''} 
              onRestart={handleRetake} 
            />
          )
        )}

        {screen === 'canvas' && user && (
            <InfiniteCanvas 
                user={user} 
                onRetakeTest={handleRetake}
                onViewResult={handleViewResult}
                onRefreshUser={refreshUser}
            />
        )}
      </ErrorBoundary>
    </div>
  );
}
