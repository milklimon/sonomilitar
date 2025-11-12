function TestimonialsSection() {
  const testimonials = [
    { name: 'Marina', age: '34 anos', initial: 'M', text: 'Depois de anos de insônia, voltei a dormir 8 horas por noite. Me sinto outra pessoa.' },
    { name: 'Eduardo', age: '42 anos', initial: 'E', text: 'Não acreditava em nada natural, mas esse método realmente funciona.' },
    { name: 'Camila', age: '28 anos', initial: 'C', text: 'Comecei dormindo melhor no terceiro dia. É surreal.' },
    { name: 'Bruno', age: '39 anos', initial: 'B', text: 'Uso as meditações todas as noites. Acalmam minha mente em minutos.' },
    { name: 'Fernanda', age: '30 anos', initial: 'F', text: 'Minha ansiedade noturna praticamente sumiu.' },
    { name: 'Júlio', age: '45 anos', initial: 'J', text: 'Achei que fosse só mais um curso, mas é diferente. Simples e transformador.' },
    { name: 'Patrícia', age: '51 anos', initial: 'P', text: 'Voltei a acordar leve e com energia. Faz anos que não me sentia assim.' },
    { name: 'Rafael', age: '26 anos', initial: 'R', text: 'Antes eu virava a noite. Agora durmo em menos de 20 minutos.' }
  ];

  return (
    <section className="py-24 bg-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <h2 className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
          🌟 Resultados reais de quem recuperou o sono
        </h2>

        <div className="relative">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="fade-in bg-zinc-800/90 backdrop-blur-xl p-8 rounded-3xl border border-yellow-400/10 transition-all duration-300 hover:-translate-y-2 hover:border-yellow-400 hover:shadow-[0_15px_40px_rgba(255,215,0,0.15)] min-w-[300px]"
              >
                <p className="italic text-gray-400 mb-6 text-lg">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-15 h-15 rounded-full bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 flex items-center justify-center text-black font-bold text-xl">
                    {testimonial.initial}
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold">{testimonial.name}</h4>
                    <span className="text-gray-400 text-sm">{testimonial.age}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;
