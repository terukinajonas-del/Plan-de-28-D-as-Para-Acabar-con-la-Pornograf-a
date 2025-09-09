import React, { useState, useCallback } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import QuizScreen from './components/QuizScreen';
import LoadingScreen from './components/LoadingScreen';
import SalesScreen from './components/SalesScreen';
import { QUIZ_STEPS } from './constants';
import { AppState } from './types';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.WELCOME);

  const handleStartQuiz = useCallback(() => {
    setAppState(AppState.QUIZ);
  }, []);

  const handleQuizComplete = useCallback(() => {
    setAppState(AppState.LOADING);
  }, []);

  const handleLoadingComplete = useCallback(() => {
    setAppState(AppState.SALES);
  }, []);

  const renderContent = () => {
    switch (appState) {
      case AppState.QUIZ:
        return (
          <QuizScreen
            steps={QUIZ_STEPS}
            onComplete={handleQuizComplete}
          />
        );
      case AppState.LOADING:
        return <LoadingScreen onComplete={handleLoadingComplete} />;
      case AppState.SALES:
        return <SalesScreen />;
      case AppState.WELCOME:
      default:
        return <WelcomeScreen onStart={handleStartQuiz} />;
    }
  };

  return (
    <div className="bg-[#2d0000] min-h-screen text-white font-sans flex items-center justify-center p-4">
      <div className="w-full max-w-2xl mx-auto">
        {renderContent()}
      </div>
    </div>
  );
};

export default App;
