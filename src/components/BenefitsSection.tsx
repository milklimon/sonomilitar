import { Clock, Heart, Zap, RefreshCw, Sparkles } from 'lucide-react';

function BenefitsSection() {
  const benefits = [
    {
      icon: <Clock size={48} />,
      title: 'Durma mais rápido',
      description: 'Menos tempo para adormecer e mais horas de sono profundo'
    },
    {
      icon: <Heart size={48} />,
      title: 'Menos estresse',
      description: 'Reduza a ansiedade noturna e o cortisol'
    },
    {
      icon: <Zap size={48} />,
      title: 'Mais energia',
      description: 'Acorde revigorado e com foco para o dia'
    },
    {
      icon: <RefreshCw size={48} />,
      title: 'Relógio biológico',
      description: 'Regule seu ciclo natural de sono'
    },
    {
      icon: <Sparkles size={48} />,
      title: 'Bem-estar',
      description: 'Melhore sua saúde mental e clareza'
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-zinc-900 to-zinc-950 relative">
      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <h2 className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
          Benefícios que você vai sentir
        </h2>

        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="fade-in bg-zinc-800/90 backdrop-blur-xl text-center p-10 rounded-3xl transition-all duration-300 hover:-translate-y-2 hover:scale-105 hover:border-yellow-400 border border-yellow-400/10 hover:shadow-[0_20px_50px_rgba(255,215,0,0.2)]"
            >
              <div className="text-yellow-400 mb-6 flex justify-center">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-semibold mb-4">{benefit.title}</h3>
              <p className="text-gray-400">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BenefitsSection;
