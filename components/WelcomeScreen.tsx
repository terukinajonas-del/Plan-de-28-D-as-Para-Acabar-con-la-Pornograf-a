import React from 'react';

interface WelcomeScreenProps {
  onStart: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-4 min-h-[600px] animate-fade-in">
      <div className="w-full max-w-md h-1 bg-black/30 rounded-full my-12">
        <div className="h-1 bg-white w-[5%] rounded-full"></div>
      </div>
      
      <h1 className="text-3xl md:text-4xl font-black mb-6 leading-tight">
        Si solo con ‘querer parar’ funcionara, ya estarías libre.
      </h1>

      <p className="text-base md:text-lg text-white/80 mb-10 max-w-xl">
        Haz el test y recibe el <span className="font-bold text-white">plan práctico de 28 días</span> para vencer la pornografía de una vez por todas.
      </p>

      <button
        onClick={onStart}
        className="bg-black text-white font-bold text-lg py-4 px-12 rounded-lg hover:bg-gray-800 transition-colors duration-300 w-full max-w-sm shadow-lg"
      >
        COMENZAR MI TEST
      </button>

      <p className="text-sm text-white/70 mt-4">*Test de menos de 3 minutos</p>

      <p className="text-xs text-white/50 mt-12 max-w-md">
        *Todas tus respuestas son anónimas, después de ser utilizadas para evaluación ellas serán apagadas de nuestra base para garantir mayor confidencialidade y segurança!
      </p>
    </div>
  );
};

export default WelcomeScreen;