import React, { useState, useEffect } from 'react';
import ProgressBar from './ProgressBar';

interface LoadingScreenProps {
    onComplete: () => void;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        if (progress >= 100) {
            setTimeout(onComplete, 500);
            return;
        }

        const interval = setInterval(() => {
            setProgress(prev => Math.min(prev + Math.floor(Math.random() * 10) + 1, 100));
        }, 300);

        return () => clearInterval(interval);
    }, [progress, onComplete]);

    return (
        <div className="w-full max-w-2xl mx-auto p-4 md:p-8 rounded-lg animate-fade-in text-center">
            <ProgressBar progress={100} />
            <div className="mt-16">
                <div className="flex justify-between items-center mb-2">
                    <span className="font-bold text-lg">Cargando...</span>
                    <span className="font-bold text-lg">{progress}%</span>
                </div>
                <div className="w-full bg-black/30 rounded-full h-4">
                    <div
                        className="bg-white h-4 rounded-full transition-all duration-300 ease-linear"
                        style={{ width: `${progress}%` }}
                    ></div>
                </div>
                <p className="mt-4 text-white/80">
                    Estamos analizando tus respuestas y montando tu plan de 28 días...
                </p>
            </div>
        </div>
    );
};

export default LoadingScreen;