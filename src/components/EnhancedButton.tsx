import { ReactNode, MouseEvent, useRef, useState } from 'react';

interface EnhancedButtonProps {
  children: ReactNode;
  href?: string;
  variant?: 'primary' | 'glow' | 'premium';
  icon?: ReactNode;
  onClick?: () => void;
  className?: string;
}

function EnhancedButton({
  children,
  href,
  variant = 'primary',
  icon,
  onClick,
  className = ''
}: EnhancedButtonProps) {
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number }>>([]);

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (href?.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    const rect = buttonRef.current?.getBoundingClientRect();
    if (rect) {
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const ripple = document.createElement('span');
      ripple.className = 'absolute rounded-full bg-yellow-400/60 pointer-events-none animate-ripple';
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (x - size / 2) + 'px';
      ripple.style.top = (y - size / 2) + 'px';

      buttonRef.current?.appendChild(ripple);
      setTimeout(() => ripple.remove(), 800);
    }

    onClick?.();
  };

  const handleMouseEnter = () => {
    const newParticles = Array.from({ length: 8 }, (_, i) => ({
      id: Date.now() + i,
      x: 0,
      y: 0
    }));
    setParticles(newParticles);

    setTimeout(() => setParticles([]), 1000);
  };

  const variantClasses = {
    primary: 'bg-gradient-to-r from-yellow-400 via-yellow-500 to-emerald-500 text-black hover:shadow-[0_12px_40px_rgba(255,215,0,0.6),0_0_60px_rgba(0,200,150,0.3)] font-bold',
    glow: 'bg-transparent text-yellow-400 border-2 border-yellow-400 hover:bg-yellow-400 hover:text-black hover:shadow-[0_0_40px_rgba(255,215,0,1)]',
    premium: 'bg-gradient-to-r from-yellow-400 via-yellow-600 to-emerald-500 text-black hover:shadow-[0_15px_50px_rgba(255,215,0,0.6),0_0_80px_rgba(0,200,150,0.4)] font-bold'
  };

  const Tag = href ? 'a' : 'button';

  return (
    <Tag
      ref={buttonRef as any}
      href={href}
      onClick={handleClick as any}
      onMouseEnter={handleMouseEnter}
      className={`
        relative inline-flex items-center justify-center gap-3
        px-14 py-5 rounded-full text-lg font-semibold uppercase tracking-wide
        transition-all duration-300 transform hover:scale-105 hover:-translate-y-1
        overflow-hidden cursor-pointer
        ${variantClasses[variant]}
        ${className}
      `}
    >
      <span className="relative z-10 flex items-center gap-3">
        {icon}
        <span className="inline-flex">
          {String(children).split('').map((char, i) => (
            <span key={i} className="inline-block hover:animate-text-wave" style={{ animationDelay: `${i * 30}ms` }}>
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </span>
      </span>

      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 -left-full w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shine" />
      </div>
    </Tag>
  );
}

export default EnhancedButton;
