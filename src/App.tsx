import { useEffect } from 'react';
import BlackFridayBanner from './components/BlackFridayBanner';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import ProblemSection from './components/ProblemSection';
import SolutionSection from './components/SolutionSection';
import BenefitsSection from './components/BenefitsSection';
import TestimonialsSection from './components/TestimonialsSection';
import OffersSection from './components/OffersSection';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import FixedCTA from './components/FixedCTA';

function App() {
  useEffect(() => {
    const handleScroll = () => {
      const navbar = document.getElementById('navbar');
      if (navbar) {
        if (window.scrollY > 50) {
          navbar.style.background = 'rgba(0, 0, 0, 0.98)';
          navbar.style.boxShadow = '0 2px 20px rgba(255, 215, 0, 0.1)';
        } else {
          navbar.style.background = 'rgba(0, 0, 0, 0.95)';
          navbar.style.boxShadow = 'none';
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(el => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">
      <BlackFridayBanner />
      <Navigation />
      <Hero />
      <ProblemSection />
      <SolutionSection />
      <BenefitsSection />
      <TestimonialsSection />
      <OffersSection />
      <FinalCTA />
      <Footer />
      <FixedCTA />
    </div>
  );
}

export default App;
