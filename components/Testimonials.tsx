
import React from 'react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 md:py-40 bg-brand-light px-6 border-b border-black">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 md:mb-24">
          <span className="text-brand-gold font-sans text-[11px] tracking-[0.4em] md:tracking-[0.6em] uppercase font-bold block mb-4 md:mb-6">VALIDATION</span>
          <h2 className="text-4xl md:text-5xl font-sans font-bold text-brand-dark uppercase tracking-tighter">CLIENT FEEDBACK</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 md:gap-20">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="space-y-6 md:space-y-8">
              <div className="flex items-center gap-4">
                <img src={t.image} alt={t.author} className="w-10 h-10 md:w-12 md:h-12 grayscale rounded-full border border-black/10" />
                <div>
                  <h4 className="font-sans text-[11px] font-bold text-brand-dark uppercase tracking-wider">{t.author}</h4>
                  <p className="text-[9px] text-gray-400 uppercase tracking-widest font-bold">{t.company}</p>
                </div>
              </div>
              <p className="text-gray-600 font-sans font-medium leading-relaxed italic text-base md:text-lg">
                "{t.content}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
