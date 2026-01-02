
import React, { useState, useEffect } from 'react';

const CookieConsent: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem('crowne_cookie_consent')) {
      const timer = setTimeout(() => setIsVisible(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleChoice = (choice: string) => {
    localStorage.setItem('crowne_cookie_consent', choice);
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[300] bg-white border-t border-black p-6 md:p-8 animate-in slide-in-from-bottom-full duration-500">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 md:gap-10">
        <div className="text-center md:text-left">
          <span className="text-[10px] font-sans text-brand-gold tracking-[0.4em] uppercase font-bold block mb-1 md:mb-2">Privacy Protocol</span>
          <p className="text-[10px] font-sans tracking-[0.1em] text-gray-400 uppercase font-bold">
            Operational telemetry active. Authorize tracking?
          </p>
        </div>
        <div className="flex gap-8 md:gap-10">
          <button 
            onClick={() => handleChoice('accepted')}
            className="text-[10px] font-sans tracking-[0.3em] uppercase text-black font-bold hover:text-brand-gold transition-colors"
          >
            Authorize
          </button>
          <button 
            onClick={() => handleChoice('rejected')}
            className="text-[10px] font-sans tracking-[0.3em] uppercase text-gray-300 hover:text-black transition-colors font-bold"
          >
            Decline
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;
