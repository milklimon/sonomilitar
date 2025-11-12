import { Star, Crown, Gem } from 'lucide-react';
import EnhancedButton from './EnhancedButton';

function Hero() {
  return (
    <section className="min-h-screen relative flex items-center overflow-hidden bg-gradient-radial from-zinc-900 to-black mt-12">
      <div className="absolute inset-0 bg-gradient-radial from-yellow-400/10 via-transparent to-transparent animate-float-gradient" />

      <div className="absolute inset-0 pointer-events-none">
        <Crown className="absolute top-[20%] right-[10%] text-yellow-400/20 w-10 h-10 animate-float-premium" />
        <Star className="absolute bottom-[30%] left-[5%] text-yellow-400/20 w-10 h-10 animate-float-premium-delayed" />
        <Gem className="absolute top-[60%] right-[15%] text-yellow-400/20 w-10 h-10 animate-float-premium-delayed-2" />
      </div>

      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight animate-fade-in-up">
          Recupere seu <span className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent">sono natural</span> com o método Cura do Sono.
        </h1>
        <p className="text-xl text-gray-400 mb-10 max-w-2xl animate-fade-in-up-delayed">
          Durma rápido, profundo e acorde leve — mesmo que você sofra de insônia há anos.
        </p>
        <EnhancedButton
          href="#ofertas"
          variant="primary"
          icon={<Star size={24} />}
        >
          Quero dormir bem hoje
        </EnhancedButton>
      </div>
    </section>
  );
}

export default Hero;
