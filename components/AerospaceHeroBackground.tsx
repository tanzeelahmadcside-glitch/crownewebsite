
import React from 'react';

const AerospaceHeroBackground: React.FC = () => {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden flex items-center justify-center opacity-[0.03]">
      <div className="relative w-[500px] h-[500px] md:w-[800px] md:h-[800px]">
        {/* Rotating Structural Rings */}
        <div className="absolute inset-0 border-[0.5px] border-brand-gold rounded-full animate-[spin_120s_linear_infinite]" />
        <div className="absolute inset-[15%] border-[0.5px] border-brand-gold/40 rounded-full animate-[spin_80s_linear_infinite] reverse" style={{ animationDirection: 'reverse' }} />
        <div className="absolute inset-[30%] border-[0.5px] border-brand-gold/20 rounded-full animate-[spin_200s_linear_infinite]" />
      </div>
    </div>
  );
};

export default AerospaceHeroBackground;
