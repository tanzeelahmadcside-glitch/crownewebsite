
import React from 'react';
import { useModal } from '../App';
import { LOGO_URL } from '../constants';
import { Instagram, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  const { openModal } = useModal();

  const handlePopup = (title: string, content: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    openModal(title, content);
  };

  return (
    <footer className="bg-white border-t border-black py-16 md:py-20 px-6 font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16 mb-16 md:mb-20">
          <div className="space-y-6">
            <img src={LOGO_URL} alt="CROWNE" className="h-8 md:h-10 w-auto" />
            <div className="text-[10px] text-gray-500 uppercase leading-relaxed font-bold tracking-widest">
              SYSTEMS ARCHITECTURE <br />
              MELBOURNE HUB <br />
              ESTABLISHED 2024
            </div>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/crowne.consultants/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-black transition-colors" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://x.com/CrowneConsultAI" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-black transition-colors" aria-label="X (Twitter)">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-[10px] tracking-widest uppercase font-bold">DIRECTORY</h4>
            <ul className="space-y-2 text-[10px] uppercase text-gray-400 font-bold">
              <li><button onClick={handlePopup('VISION', 'Technology as infrastructure.')} className="hover:text-black transition-colors text-left uppercase">VISION</button></li>
              <li><button onClick={handlePopup('PRIVACY', 'Data security protocols active.')} className="hover:text-black transition-colors text-left uppercase">PRIVACY</button></li>
              <li><button onClick={handlePopup('LEGAL', 'Melbourne Jurisdiction.')} className="hover:text-black transition-colors text-left uppercase">LEGAL</button></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-[10px] tracking-widest uppercase font-bold">UPLINK</h4>
            <ul className="space-y-2 text-[10px] uppercase text-gray-400 font-bold">
              <li><a href="mailto:consult@crowneconsultants.com" className="hover:text-black transition-colors uppercase">EMAIL</a></li>
              <li><a href="https://x.com/CrowneConsultAI" className="hover:text-black transition-colors uppercase">X / TWITTER</a></li>
              <li><a href="https://www.instagram.com/crowne.consultants/" className="hover:text-black transition-colors uppercase">INSTAGRAM</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <div>
              <h4 className="text-[10px] tracking-widest uppercase font-bold mb-3">STATUS</h4>
              <div className="text-[10px] text-gray-500 uppercase leading-relaxed font-bold">
                INFRASTRUCTURE: ACTIVE <br />
                SYSTEMS: VERIFIED
              </div>
            </div>
            <a 
              href="mailto:t@crowneconsultants.com"
              className="inline-block bg-red-600 text-white px-6 py-4 text-[10px] tracking-widest font-bold uppercase hover:bg-black transition-colors text-center w-full"
            >
              EMERGENCY CONTACT
            </a>
          </div>
        </div>

        <div className="pt-8 md:pt-12 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center text-[8px] md:text-[9px] text-gray-300 uppercase tracking-[0.4em] gap-6 text-center">
          <p>© 2026 CROWNE</p>
          <p>STARK MINIMALISM // PRECISION DELIVERY</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
