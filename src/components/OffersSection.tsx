import { Rocket, Crown, Check, Star } from 'lucide-react';
import EnhancedButton from './EnhancedButton';
import Countdown from './Countdown';

function OffersSection() {
  const essentialFeatures = [
    'Programa completo "Cura do Sono"',
    'Técnicas de respiração e relaxamento',
    'Guia de rotina noturna (PDF)',
    'Garantia de 7 dias'
  ];

  const premiumFeatures = [
    'Tudo do plano essencial',
    'Playlist exclusiva "Noites Tranquilas"',
    'Meditações guiadas para desligar a mente',
    'eBook: "7 hábitos noturnos para acordar com energia"',
    'Treino mental de 7 dias para reprogramar o sono',
    'Rituais noturnos avançados para reduzir ansiedade',
    'Guia bônus: "Detox Digital"',
    'Acesso antecipado a novos conteúdos',
    'Certificado digital de conclusão',
    'Atualizações vitalícias gratuitas',
    'Suporte por e-mail para dúvidas rápidas'
  ];

  return (
    <section id="ofertas" className="py-24 bg-gradient-to-b from-zinc-950 to-zinc-900 relative">
      <div className="absolute inset-0 bg-gradient-radial from-yellow-400/5 via-transparent to-transparent" />

      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <h2 className="text-5xl font-bold text-center mb-8 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
          💤 Ofertas Exclusivas Black Friday
        </h2>

        <Countdown />

        <div className="grid md:grid-cols-2 gap-12 mt-12">
          <div className="fade-in bg-zinc-800/90 backdrop-blur-xl rounded-3xl p-12 border border-yellow-400/10 relative overflow-hidden transition-all duration-300 hover:border-yellow-400/30">
            <div className="text-center mb-10">
              <h3 className="text-3xl font-bold mb-2">🌱 Plano Essencial</h3>
              <p className="text-gray-400 mb-2">Cura do Sono</p>
              <p className="text-gray-400 text-sm mb-6">Ideal para quem quer resultados rápidos com investimento baixo</p>

              <div className="space-y-2">
                <div className="text-gray-400 line-through text-lg">De R$ 370,00</div>
                <div className="inline-block bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 text-black px-3 py-1 rounded-2xl text-sm font-bold uppercase">
                  90% OFF
                </div>
                <div className="text-5xl font-extrabold bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent my-4">
                  R$37,00
                  <span className="text-base text-gray-400">/única vez</span>
                </div>
              </div>
            </div>

            <ul className="space-y-4 mb-10">
              {essentialFeatures.map((feature, index) => (
                <li key={index} className="flex items-start gap-4 text-gray-400 text-lg">
                  <Check className="text-yellow-400 flex-shrink-0 mt-1" size={20} />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <EnhancedButton
              href="https://pay.cakto.com.br/397xj73_643909"
              variant="glow"
              icon={<Rocket size={20} />}
              className="w-full"
            >
              Aproveitar
            </EnhancedButton>
          </div>

          <div className="fade-in bg-zinc-800/90 backdrop-blur-xl rounded-3xl p-12 border-2 border-yellow-400 relative overflow-hidden transform md:scale-105 shadow-[0_0_50px_rgba(255,215,0,0.3)]">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 text-black px-8 py-3 rounded-full text-sm font-bold animate-pulse uppercase tracking-wider">
              💚 MAIS POPULAR
            </div>

            <div className="text-center mb-10 mt-4">
              <h3 className="text-3xl font-bold mb-2">🌿 Plano Premium</h3>
              <p className="text-gray-400 mb-2">Sono Profundo</p>
              <p className="text-gray-400 text-sm mb-6">Resultados completos e duradouros</p>

              <div className="space-y-2">
                <div className="text-gray-400 line-through text-lg">De R$ 670,00</div>
                <div className="inline-block bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 text-black px-3 py-1 rounded-2xl text-sm font-bold uppercase">
                  90% OFF
                </div>
                <div className="text-5xl font-extrabold bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent my-4">
                  R$67,00
                  <span className="text-base text-gray-400">/única vez</span>
                </div>
              </div>
            </div>

            <ul className="space-y-4 mb-10">
              {premiumFeatures.map((feature, index) => (
                <li key={index} className="flex items-start gap-4 text-gray-400 text-lg">
                  {index === 0 ? (
                    <Check className="text-yellow-400 flex-shrink-0 mt-1" size={20} />
                  ) : (
                    <Star className="text-yellow-400 flex-shrink-0 mt-1" size={20} />
                  )}
                  <span className={index === 0 ? 'font-semibold' : ''}>{feature}</span>
                </li>
              ))}
            </ul>

            <EnhancedButton
              href="https://pay.cakto.com.br/jqo5w5i_643944"
              variant="premium"
              icon={<Crown size={20} />}
              className="w-full"
            >
              Aproveitar
            </EnhancedButton>
          </div>
        </div>
      </div>
    </section>
  );
}

export default OffersSection;
