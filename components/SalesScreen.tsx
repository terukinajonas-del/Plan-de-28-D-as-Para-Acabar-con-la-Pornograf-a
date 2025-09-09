import React from 'react';

const SalesScreen: React.FC = () => {
  return (
    <div className="w-full max-w-2xl mx-auto p-4 md:p-8 rounded-lg animate-fade-in text-center">
        <div className="w-full max-w-md mx-auto bg-black/30 rounded-full h-1.5 my-12">
            <div className="bg-white h-1.5 rounded-full w-full"></div>
        </div>

        <h2 className="text-3xl md:text-4xl font-bold mb-4">¡Tu plan de 28 días está listo y personalizado!</h2>
        <p className="text-white/80 mb-6">
            Con base en tus respuestas, identificamos tus principales gatillos, síntomas y motivaciones.
        </p>
        <p className="text-white/80 mb-8">
            Ahora tienes en tus manos un plan paso a paso para revertir los daños de la pornografía, recuperar tu energía y retomar el control de tu vida.
        </p>

        <div className="text-left max-w-md mx-auto mb-8 bg-black/20 p-6 rounded-lg">
            <h3 className="font-bold mb-4 text-lg">Dentro del plan encontrarás:</h3>
            <ul className="space-y-3">
                <li className="flex items-start">
                    <span className="text-green-500 mr-2">✅</span>
                    <span>Las acciones diarias para que rompas el ciclo de la pornografía.</span>
                </li>
                <li className="flex items-start">
                    <span className="text-green-500 mr-2">✅</span>
                    <span>Técnicas simples para controlar impulsos y gatillos.</span>
                </li>
                <li className="flex items-start">
                    <span className="text-green-500 mr-2">✅</span>
                    <span>Estrategias para recuperar tu concentración, energía y libido.</span>
                </li>
                <li className="flex items-start">
                    <span className="text-green-500 mr-2">✅</span>
                    <span>Ejercicios prácticos para fortalecer tu disciplina.</span>
                </li>
            </ul>
        </div>

        <div className="text-center mb-6">
            <p className="text-white/70">De: <span className="line-through">$39</span></p>
            <p className="text-lg">Por solo:</p>
        </div>

        <div className="max-w-md mx-auto border-2 border-green-500 rounded-lg bg-black/30 overflow-hidden">
            <div className="bg-green-500 text-black font-bold py-1 text-sm">
                Pago Único y Acceso Vitalicio
            </div>
            <div className="p-6">
                 <div className="flex justify-between items-center">
                    <h3 className="text-xl font-bold text-left">Plan de 28 Días Para Acabar con la Pornografía</h3>
                    <div className="text-right">
                        <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">75% Off</span>
                        <p className="text-2xl font-black">$9.90</p>
                    </div>
                </div>
            </div>
        </div>

        <a 
          href="https://pay.hotmart.com/P101766250X"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block w-full max-w-md mt-4 bg-green-500 text-black font-bold py-4 rounded-lg text-lg hover:bg-green-600 transition-colors"
        >
            QUIERO GARANTIZAR MI PLANO
        </a>

        <div className="mt-8">
            <p className="font-bold text-yellow-400">Garantía Incondicional de 7 días</p>
            <p className="text-sm text-white/70 mt-2 max-w-md mx-auto">
                Sigue el protocolo libremente durante 7 días, si sientes que no te ayuda, es tu deber y derecho contactarnos para recibir el 100% de tu dinero de vuelta.
            </p>
        </div>
    </div>
  );
};

export default SalesScreen;