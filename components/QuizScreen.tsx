import React, { useState } from 'react';
import type { QuizStep, Answers } from '../types';
import ProgressBar from './ProgressBar';

interface QuizScreenProps {
  steps: QuizStep[];
  onComplete: (answers: Answers) => void;
}

const QuizScreen: React.FC<QuizScreenProps> = ({ steps, onComplete }) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const handleContinue = () => {
    const currentStep = steps[currentStepIndex];
    let newAnswers = answers;
    if (currentStep.type === 'question' && selectedOption) {
      newAnswers = { ...answers, [currentStep.id]: selectedOption };
      setAnswers(newAnswers);
    }

    if (currentStepIndex < steps.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
      setSelectedOption(null);
    } else {
      onComplete(newAnswers);
    }
  };

  const currentStep = steps[currentStepIndex];
  const progress = ((currentStepIndex + 1) / steps.length) * 100;
  const isQuestion = currentStep.type === 'question';
  const isContinueDisabled = isQuestion && !selectedOption;

  return (
    <div className="w-full max-w-2xl mx-auto p-4 md:p-8 rounded-lg animate-fade-in text-center">
      <ProgressBar progress={progress} />
      <div className="mt-8">
        {currentStep.type === 'question' ? (
          <>
            <h2 className="text-2xl md:text-3xl font-bold mb-4 min-h-[6rem] flex items-center justify-center">
              {currentStep.text}
            </h2>
            {currentStep.subtext && (
              <div className="mb-8 text-white/70">
                {currentStep.subtext.map((line, i) => <p key={i}>{line}</p>)}
              </div>
            )}
            <div className="flex flex-col items-center gap-4">
              {currentStep.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedOption(option)}
                  className={`p-4 w-full max-w-md bg-black rounded-lg text-white/90 text-left flex justify-between items-center border-2 transition-colors duration-200 ${selectedOption === option ? 'border-white' : 'border-gray-700'}`}
                >
                  <span>{option}</span>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${selectedOption === option ? 'border-white' : 'border-gray-500'}`}>
                    {selectedOption === option && <div className="w-3 h-3 rounded-full bg-white"></div>}
                  </div>
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="text-left max-w-md mx-auto">
            {currentStep.title && <h2 className="text-2xl md:text-3xl font-bold mb-4 text-center">{currentStep.title}</h2>}
            {currentStep.content.map((p, i) => <p key={i} className="mb-4 text-white/90" dangerouslySetInnerHTML={{ __html: p.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }}></p>)}
            {currentStep.image && <img src={currentStep.image} alt="info graphic" className="rounded-lg my-6 w-full" />}
            {currentStep.source && <p className="text-sm text-center text-white/60 mb-6"><a href={currentStep.source.url} target="_blank" rel="noopener noreferrer">{currentStep.source.text}</a></p>}
            {currentStep.outro && <p className="text-lg font-semibold text-center mt-6">{currentStep.outro}</p>}
          </div>
        )}
      </div>
      <div className="mt-12">
        <button
          onClick={handleContinue}
          disabled={isContinueDisabled}
          className="p-4 w-full max-w-md bg-white text-black font-bold rounded-lg transition-opacity duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Continuar
        </button>
      </div>
    </div>
  );
};

export default QuizScreen;