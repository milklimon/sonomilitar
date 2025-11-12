import { Brain, Bed, Pill } from 'lucide-react';

function ProblemSection() {
  const problems = [
    {
      icon: <Brain size={56} />,
      title: 'Mente acelerada',
      description: 'Você deita exausto, mas sua mente não para?'
    },
    {
      icon: <Bed size={56} />,
      title: 'Sono não reparador',
      description: 'Sente que nunca descansa de verdade, mesmo dormindo?'
    },
    {
      icon: <Pill size={56} />,
      title: 'Soluções que não funcionam',
      description: 'Já tentou chás, remédios e nada resolve?'
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-zinc-950 to-zinc-900 relative">
      <div className="absolute inset-0 bg-gradient-radial from-yellow-400/5 via-transparent to-transparent" />

      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <h2 className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
          Você se identifica com isso?
        </h2>

        <div className="grid md:grid-cols-3 gap-10 mt-12">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="fade-in bg-zinc-800/90 backdrop-blur-xl p-10 rounded-3xl border border-yellow-400/10 text-center transition-all duration-300 hover:-translate-y-2 hover:scale-105 hover:border-yellow-400 hover:shadow-[0_20px_50px_rgba(255,215,0,0.2)]"
            >
              <div className="text-yellow-400 mb-6 flex justify-center">
                {problem.icon}
              </div>
              <h3 className="text-2xl font-semibold mb-4">{problem.title}</h3>
              <p className="text-gray-400 text-lg">{problem.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProblemSection;
