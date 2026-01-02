
import React from 'react';
import { SERVICES, ICON_MAP } from '../constants';
import { useModal } from '../App';

const Products: React.FC = () => {
  const { openModal } = useModal();

  return (
    <div className="pt-24 md:pt-32 pb-20 md:pb-40 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-16 md:mb-24 font-sans">
          <span className="text-brand-gold text-[10px] md:text-[11px] tracking-[0.4em] md:tracking-[0.6em] uppercase font-bold">SOLUTIONS</span>
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold uppercase tracking-tighter mt-4 md:mt-6">BUSINESS <br/><span className="text-brand-gold">PRODUCTS</span></h1>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-black border border-black">
          {SERVICES.map((service) => (
            <div 
              key={service.id} 
              onClick={() => openModal(service.title, service.description, service.details, 'service')}
              className="bg-white p-8 md:p-12 flex flex-col group cursor-pointer hover:bg-black hover:text-white transition-all duration-300"
            >
              <div className="mb-8 md:mb-10 opacity-40 group-hover:opacity-100 group-hover:text-brand-gold transition-all">
                {ICON_MAP[service.icon]}
              </div>
              <div className="font-sans mb-8 md:mb-10">
                <h3 className="text-lg md:text-xl font-bold uppercase tracking-tighter leading-none">{service.title}</h3>
              </div>
              <p className="text-[11px] md:text-[12px] font-sans leading-relaxed mb-10 md:mb-12 flex-grow opacity-60 group-hover:opacity-100 font-medium">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;
