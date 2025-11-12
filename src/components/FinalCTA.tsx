import { Moon } from 'lucide-react';
import EnhancedButton from './EnhancedButton';

function FinalCTA() {
  return (
    <section className="py-24 bg-gradient-radial from-zinc-900 to-black text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial from-yellow-400/10 via-transparent to-transparent" />

      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
          🕊️ Você merece noites tranquilas
        </h2>
        <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
          Imagine acordar com leveza, energia e paz interior. Isso começa hoje.
        </p>
        <EnhancedButton
          href="#ofertas"
          variant="primary"
          icon={<Moon size={24} />}
        >
          Dormir bem agora
        </EnhancedButton>
      </div>
    </section>
  );
}

export default FinalCTA;
