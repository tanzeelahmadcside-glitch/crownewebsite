
import React, { Suspense, useState, createContext, useContext } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AnimatedBackground from './components/AnimatedBackground';
import InfoModal from './components/InfoModal';
import CookieConsent from './components/CookieConsent';

// Context for global modal handling
interface ModalContextType {
  openModal: (title: string, description: string, details?: string[], type?: 'service' | 'info') => void;
}

export const ModalContext = createContext<ModalContextType | null>(null);

export const useModal = () => {
  const context = useContext(ModalContext);
  if (!context) throw new Error("useModal must be used within ModalProvider");
  return context;
};

// Lazy load pages
const Home = React.lazy(() => import('./pages/Home'));
const Consult = React.lazy(() => import('./pages/Consult'));
const Products = React.lazy(() => import('./pages/Products'));
const Systems = React.lazy(() => import('./pages/Systems'));

const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const LoadingFallback = () => (
  <div className="h-screen w-full flex items-center justify-center bg-white">
    <div className="flex flex-col items-center gap-4 font-sans">
      <div className="w-12 h-12 border-2 border-brand-gold/20 border-t-brand-gold rounded-full animate-spin" />
      <span className="text-[11px] tracking-[0.4em] text-brand-gold uppercase font-bold animate-pulse">Initializing Protocol...</span>
    </div>
  </div>
);

const App: React.FC = () => {
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    title: string;
    description: string;
    details?: string[];
    type?: 'service' | 'info';
  }>({
    isOpen: false,
    title: '',
    description: ''
  });

  const openModal = (title: string, description: string, details?: string[], type: 'service' | 'info' = 'info') => {
    setModalState({ isOpen: true, title, description, details, type });
  };

  const closeModal = () => {
    setModalState(prev => ({ ...prev, isOpen: false }));
  };

  return (
    <ModalContext.Provider value={{ openModal }}>
      <Router>
        <div className="min-h-screen flex flex-col selection:bg-black selection:text-white">
          <ScrollToTop />
          <AnimatedBackground />
          <Navbar />
          
          <main className="flex-grow">
            <Suspense fallback={<LoadingFallback />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/consult" element={<Consult />} />
                <Route path="/products" element={<Products />} />
                <Route path="/systems" element={<Systems />} />
              </Routes>
            </Suspense>
          </main>

          <Footer />

          <InfoModal 
            isOpen={modalState.isOpen}
            onClose={closeModal}
            title={modalState.title}
            description={modalState.description}
            details={modalState.details}
            type={modalState.type}
          />

          <CookieConsent />
        </div>
      </Router>
    </ModalContext.Provider>
  );
};

export default App;
