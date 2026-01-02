
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { LOGO_URL } from '../constants';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  const navLinks = [
    { name: 'CONSULTANCY', path: '/consult' },
    { name: 'BUSINESS PRODUCTS', path: '/products' },
    { name: 'SYSTEMS', path: '/systems' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] bg-white border-b border-black h-16">
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between font-sans text-[11px] tracking-widest font-bold">
        <Link to="/" className="flex items-center gap-4 z-50" onClick={closeMenu}>
          <img src={LOGO_URL} alt="CROWNE" className="h-7 md:h-8 w-auto" />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center space-x-10 uppercase">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={isActive(link.path) ? 'text-brand-gold' : 'text-black hover:text-brand-gold transition-colors'}
            >
              {link.name}
            </Link>
          ))}
          <a 
            href="mailto:consult@crowneconsultants.com"
            className="stark-border px-5 py-2 hover:bg-black hover:text-white transition-all"
          >
            CONNECT
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden z-50 p-2 -mr-2"
          onClick={toggleMenu}
          aria-label="Toggle navigation"
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Mobile Backdrop & Menu */}
        <div className={`fixed inset-0 bg-white z-40 flex flex-col items-center justify-center transition-transform duration-300 lg:hidden ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex flex-col items-center space-y-8 text-center px-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={closeMenu}
                className={`text-lg uppercase tracking-[0.2em] font-bold ${isActive(link.path) ? 'text-brand-gold' : 'text-black'}`}
              >
                {link.name}
              </Link>
            ))}
            <a 
              href="mailto:consult@crowneconsultants.com"
              className="stark-border px-10 py-4 text-sm font-bold tracking-[0.2em] hover:bg-black hover:text-white transition-all uppercase"
            >
              CONNECT
            </a>
          </div>
          <div className="absolute bottom-12 text-[10px] text-gray-400 font-bold tracking-[0.4em] uppercase">
            ESTABLISHED 2024
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
