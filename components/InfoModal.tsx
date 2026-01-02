
import React from 'react';
import { X } from 'lucide-react';

interface InfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description: string;
  details?: string[];
  type?: 'service' | 'info';
}

const InfoModal: React.FC<InfoModalProps> = ({ isOpen, onClose, title, description, details }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-white/98 backdrop-blur-none animate-in fade-in duration-200" onClick={onClose} />
      
      <div className="relative w-full max-w-xl bg-white border-2 border-black p-12 animate-in zoom-in-95 duration-150 font-sans">
        <button onClick={onClose} className="absolute top-10 right-10 text-black hover:text-brand-gold transition-colors">
          <X className="w-6 h-6" />
        </button>

        <div className="mb-12">
          <h2 className="text-4xl font-bold uppercase tracking-tighter leading-none">{title}</h2>
        </div>

        <div className="space-y-12">
          <p className="text-base leading-relaxed text-black font-medium">{description}</p>

          {details && details.length > 0 && (
            <div className="space-y-4 py-8 border-y border-black/10">
              {details.map((detail, i) => (
                <div key={i} className="flex items-center gap-4 text-[11px] font-bold uppercase tracking-wider">
                  <span className="w-2 h-2 bg-brand-gold" />
                  {detail}
                </div>
              ))}
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-8">
            <button 
              onClick={() => window.location.href = `mailto:consult@crowneconsultants.com?subject=Inquiry: ${title}`}
              className="bg-black text-white px-10 py-5 text-[11px] tracking-[0.4em] font-bold uppercase hover:bg-brand-gold transition-colors flex-grow"
            >
              UPLINK: EMAIL
            </button>
            <button onClick={onClose} className="text-[11px] tracking-[0.4em] uppercase text-gray-400 font-bold hover:text-black">
              CLOSE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfoModal;
