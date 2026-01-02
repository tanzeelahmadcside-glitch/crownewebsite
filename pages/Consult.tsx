
import React from 'react';

const Consult: React.FC = () => {
  return (
    <div className="pt-24 md:pt-32 pb-20 md:pb-40 px-6">
      <div className="max-w-7xl mx-auto font-sans">
        <header className="mb-16 md:mb-32 max-w-3xl">
          <span className="text-brand-gold text-[10px] md:text-[11px] tracking-[0.4em] md:tracking-[0.6em] uppercase font-bold block mb-6 md:mb-10">CONSULTANCY</span>
          <h1 className="text-5xl sm:text-7xl md:text-9xl font-bold uppercase tracking-tighter mb-8 md:mb-12 leading-none">
            STRATEGY <br />
            <span className="text-brand-gold">INTEGRATED.</span>
          </h1>
          <p className="text-lg md:text-xl text-black font-medium leading-relaxed max-w-xl">
            Analysis. Strategic roadmaps. Direct implementation. <br className="hidden md:block" />
            We bridge the gap between requirement and capability.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-20 mb-20 md:mb-40">
          {[
            { title: "AUDIT", content: "Analysis of operational bottlenecks and data integrity." },
            { title: "SYSTEMS", content: "Engineering of custom AI frameworks for efficiency." },
            { title: "DEPLOY", content: "On-site and cloud-based protocol installation." }
          ].map((item, i) => (
            <div key={i} className="space-y-4 md:space-y-6 border-t border-black pt-8 md:pt-12">
              <h3 className="text-xl md:text-2xl font-bold uppercase tracking-tighter">{item.title}</h3>
              <p className="text-sm text-gray-500 font-medium leading-relaxed">{item.content}</p>
            </div>
          ))}
        </div>

        <div className="border-[2px] md:border-[3px] border-black p-8 md:p-24">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 md:mb-10 uppercase tracking-tighter">INITIATE SESSION.</h2>
            <p className="text-gray-500 mb-8 md:mb-12 font-medium text-sm md:text-base">Direct communication for strategic requirement analysis.</p>
            <a 
              href="mailto:consult@crowneconsultants.com"
              className="inline-block bg-black text-white px-8 md:px-12 py-4 md:py-6 text-[10px] md:text-[11px] tracking-[0.3em] md:tracking-[0.4em] font-bold uppercase hover:bg-brand-gold transition-all w-full sm:w-auto text-center"
            >
              UPLINK: EMAIL
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Consult;
