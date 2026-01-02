
import React from 'react';
import { useNavigate } from 'react-router-dom';
import Testimonials from '../components/Testimonials';

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="pt-16">
      <section className="min-h-[80vh] md:h-[90vh] flex items-center px-6 border-b border-black py-20 md:py-0">
        <div className="max-w-7xl mx-auto w-full font-sans">
          <div className="max-w-3xl space-y-10 md:space-y-16">
            <div>
              <span className="text-[10px] md:text-[11px] tracking-[0.4em] md:tracking-[0.6em] text-brand-gold font-bold">MELBOURNE // GLOBAL</span>
              <h1 className="text-5xl sm:text-7xl md:text-9xl font-bold tracking-tighter uppercase leading-[0.9] mt-4 md:mt-6">
                SYSTEMS <br />
                DELIVERY.
              </h1>
            </div>
            
            <p className="text-base md:text-xl text-black max-w-lg leading-relaxed border-l-[2px] md:border-l-[3px] border-black pl-5 md:pl-8 font-medium">
              We build systems. They work. <br />
              Integrated technology. Proven performance. <br />
              Precision engineering since 2024.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 md:gap-8">
              <button 
                onClick={() => navigate('/consult')}
                className="bg-black text-white px-8 md:px-12 py-4 md:py-5 text-[10px] md:text-[11px] tracking-[0.3em] md:tracking-[0.4em] font-bold uppercase hover:bg-brand-gold transition-colors w-full sm:w-auto"
              >
                Inquiry
              </button>
              <button 
                onClick={() => navigate('/products')}
                className="stark-border px-8 md:px-12 py-4 md:py-5 text-[10px] md:text-[11px] tracking-[0.3em] md:tracking-[0.4em] font-bold uppercase hover:bg-black hover:text-white transition-colors w-full sm:w-auto"
              >
                Solutions
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-black text-white py-12 md:py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10 border border-white/10">
            {[
              { label: "STATUS", val: "ACTIVE" },
              { label: "LATENCY", val: "ZERO" },
              { label: "VERIFIED", val: "YES" },
              { label: "DELIVERY", val: "DIRECT" }
            ].map((stat, i) => (
              <div key={i} className="bg-black p-6 md:p-10 font-sans">
                <div className="text-[9px] md:text-[10px] text-gray-500 tracking-[0.2em] md:tracking-[0.3em] mb-2 md:mb-4 font-bold">{stat.label}</div>
                <div className="text-xl md:text-3xl font-bold tracking-widest">{stat.val}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 px-6 border-b border-black">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-20">
          {[
            { title: "CONSULTANCY", desc: "Analysis and engineering of enterprise workflows." },
            { title: "PRODUCTS", desc: "Autonomous software modules for scale." },
            { title: "ARCHITECTURE", desc: "Custom hardware and drone integration." }
          ].map((item, i) => (
            <div key={i} className="space-y-4 md:space-y-6 font-sans">
              <h3 className="text-xl md:text-2xl font-bold uppercase tracking-tighter">{item.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed font-medium">{item.desc}</p>
              <div className="h-px bg-black/10 w-12" />
            </div>
          ))}
        </div>
      </section>

      <Testimonials />
    </div>
  );
};

export default Home;
