import { CheckCircle, Moon } from 'lucide-react';

function SolutionSection() {
  const features = [
    'Rotina noturna guiada',
    'Exercícios de respiração e relaxamento',
    'Estratégias mentais para desacelerar',
    'Método para dormir em menos de 15 minutos'
  ];

  return (
    <section className="py-24 bg-black relative">
      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="fade-in bg-zinc-800/90 backdrop-blur-xl p-14 rounded-3xl border border-yellow-400/10 shadow-2xl">
            <h2 className="text-4xl font-bold mb-8">
              A <span className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent">Cura do Sono</span> é a sua solução definitiva
            </h2>
            <p className="text-gray-400 mb-10 text-xl">
              Um programa digital 100% natural que reprograma sua mente e corpo para dormir melhor — sem remédios, sem enrolação.
            </p>
            <ul className="space-y-4">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center gap-5 text-gray-400 text-lg">
                  <CheckCircle className="text-yellow-400 flex-shrink-0" size={24} />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="fade-in relative rounded-3xl overflow-hidden bg-zinc-800/90 h-[500px] flex items-center justify-center shadow-[0_30px_80px_rgba(255,215,0,0.2)]">
            <Moon className="text-yellow-400/20" size={128} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default SolutionSection;
