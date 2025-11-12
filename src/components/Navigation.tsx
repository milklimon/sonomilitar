import { Moon } from 'lucide-react';

function Navigation() {
  return (
    <nav
      id="navbar"
      className="fixed top-12 w-full bg-black/95 backdrop-blur-xl z-[1000] py-4 transition-all duration-300 border-b border-yellow-400/10"
    >
      <div className="max-w-7xl mx-auto px-8 flex justify-between items-center">
        <a
          href="#"
          className="flex items-center gap-2 text-3xl font-bold bg-gradient-to-r from-yellow-400 via-orange-500 to-emerald-500 bg-clip-text text-transparent"
        >
          <Moon className="text-yellow-400 animate-float" size={32} />
          Cura do Sono
        </a>
      </div>
    </nav>
  );
}

export default Navigation;
