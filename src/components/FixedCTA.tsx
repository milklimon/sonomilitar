import { Star } from 'lucide-react';

function FixedCTA() {
  const handleClick = () => {
    const target = document.querySelector('#ofertas');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[999] animate-float">
      <button
        onClick={handleClick}
        className="flex items-center gap-3 px-8 py-5 bg-gradient-to-r from-yellow-400 via-orange-500 to-emerald-500 text-black font-bold text-lg rounded-full shadow-[0_15px_40px_rgba(255,215,0,0.4)] hover:scale-105 hover:shadow-[0_20px_50px_rgba(255,215,0,0.6)] transition-all duration-300"
      >
        <Star size={20} />
        <span>90% OFF</span>
      </button>
    </div>
  );
}

export default FixedCTA;
