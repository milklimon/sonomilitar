import { useEffect, useState } from 'react';

function Countdown() {
  const [time, setTime] = useState({ hours: 23, minutes: 59, seconds: 59 });

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(prev => {
        let { hours, minutes, seconds } = prev;

        seconds--;

        if (seconds < 0) {
          seconds = 59;
          minutes--;

          if (minutes < 0) {
            minutes = 59;
            hours--;

            if (hours < 0) {
              hours = 23;
            }
          }
        }

        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="text-center my-8 p-6 bg-yellow-400/10 rounded-2xl border border-yellow-400/20">
      <div className="text-yellow-400 text-xl font-semibold mb-4">⏰ A oferta termina em:</div>
      <div className="flex justify-center gap-6">
        <div className="text-center">
          <span className="block text-4xl font-bold text-yellow-400">
            {String(time.hours).padStart(2, '0')}
          </span>
          <span className="text-sm text-gray-400 uppercase">Horas</span>
        </div>
        <div className="text-center">
          <span className="block text-4xl font-bold text-yellow-400">
            {String(time.minutes).padStart(2, '0')}
          </span>
          <span className="text-sm text-gray-400 uppercase">Minutos</span>
        </div>
        <div className="text-center">
          <span className="block text-4xl font-bold text-yellow-400">
            {String(time.seconds).padStart(2, '0')}
          </span>
          <span className="text-sm text-gray-400 uppercase">Segundos</span>
        </div>
      </div>
    </div>
  );
}

export default Countdown;
