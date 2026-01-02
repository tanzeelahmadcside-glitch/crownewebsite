
import React from 'react';
import { ICON_MAP } from '../constants';

const Systems: React.FC = () => {
  return (
    <div className="pt-24 md:pt-32 pb-20 md:pb-40 px-6">
      <div className="max-w-7xl mx-auto font-sans">
        <header className="mb-16 md:mb-24 max-w-4xl">
          <span className="text-brand-gold text-[10px] md:text-[11px] tracking-[0.4em] md:tracking-[0.6em] uppercase font-bold block mb-6 md:mb-10">SYSTEMS ARCHITECTURE</span>
          <h1 className="text-5xl sm:text-7xl md:text-9xl font-bold uppercase tracking-tighter mb-8 md:mb-12 leading-none">
            CUSTOM <br />
            <span className="text-brand-gold">ENGINEERING.</span>
          </h1>
          <p className="text-lg md:text-xl text-black font-medium leading-relaxed max-w-2xl">
            We build custom technology. Integrated hardware. Autonomous robotics. <br className="hidden md:block" />
            Specialized solutions for agriculture and heavy industry.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center mb-20 md:mb-32">
          <div className="space-y-8 md:space-y-12">
            <div className="border-l-4 border-black pl-5 md:pl-8 space-y-4 md:space-y-6">
              <h3 className="text-2xl md:text-3xl font-bold uppercase tracking-tighter">Agricultural Integration</h3>
              <p className="text-gray-500 font-medium leading-relaxed text-sm md:text-base">
                Autonomous drone deployment for crop analysis and multispectral mapping. 
                Integration with DJI commercial platforms for large-scale operations.
              </p>
              <ul className="space-y-3 md:space-y-4 text-[10px] md:text-[11px] font-bold tracking-widest uppercase">
                <li className="flex items-center gap-3"><span className="w-2 h-2 bg-brand-gold"/> Terrain mapping</li>
                <li className="flex items-center gap-3"><span className="w-2 h-2 bg-brand-gold"/> Multispectral imaging</li>
                <li className="flex items-center gap-3"><span className="w-2 h-2 bg-brand-gold"/> Autonomous flight protocols</li>
              </ul>
            </div>
            
            <div className="grid grid-cols-2 gap-px bg-black border border-black">
              <div className="bg-white p-6 md:p-8">
                <div className="text-xl md:text-2xl font-bold">ROBOTICS</div>
              </div>
              <div className="bg-white p-6 md:p-8">
                <div className="text-xl md:text-2xl font-bold">TELEMETRY</div>
              </div>
            </div>
          </div>

          <div className="relative aspect-video lg:aspect-square xl:aspect-video overflow-hidden border border-black p-1 md:p-2 bg-white">
            <img 
              src="https://h2t3s41br5.ufs.sh/f/tRwylxVK0I5PZ0mktmADLk8QG3XxNYljia40dwzTpfqtmsJ1" 
              alt="DJI Commercial Drone" 
              className="w-full h-full object-cover grayscale"
            />
            <div className="absolute bottom-4 md:bottom-6 left-4 md:left-6 bg-black text-white px-3 md:px-4 py-1.5 md:py-2 text-[8px] md:text-[9px] font-bold tracking-[0.2em] md:tracking-[0.3em] uppercase">
              STATUS: NOMINAL
            </div>
          </div>
        </div>

        <div className="bg-black text-white p-10 md:p-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-tighter mb-6 md:mb-8">Bespoke Builds.</h2>
              <p className="text-gray-400 font-medium leading-relaxed text-sm md:text-base">
                Hardware design for specialized environments. <br className="hidden md:block" />
                Custom firmware and sensor arrays. <br className="hidden md:block" />
                Built to operate. Built to last.
              </p>
            </div>
            <div className="flex flex-col justify-end">
              <a 
                href="mailto:consult@crowneconsultants.com?subject=Systems Engineering"
                className="inline-block bg-white text-black px-8 md:px-12 py-4 md:py-6 text-[10px] md:text-[11px] tracking-[0.3em] md:tracking-[0.4em] font-bold uppercase hover:bg-brand-gold hover:text-white transition-all text-center w-full"
              >
                REQUEST SPECIFICATIONS
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Systems;
