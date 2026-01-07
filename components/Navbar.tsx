
import React, { useState, useEffect } from 'react';

interface NavbarProps {
  activeSection: string;
  onNavigate: (id: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate }) => {
  const [isVisible, setIsVisible] = useState(true);
  const scrollThreshold = 10;

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (activeSection === 'inicio') {
        setIsVisible(true);
        return;
      }
      
      if (Math.abs(e.deltaY) < scrollThreshold) return;
      if (e.deltaY > 0) setIsVisible(false);
      else setIsVisible(true);
    };

    let touchStartY = 0;
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };
    
    const handleTouchMove = (e: TouchEvent) => {
      if (activeSection === 'inicio') {
        setIsVisible(true);
        return;
      }

      const touchEndY = e.touches[0].clientY;
      const deltaY = touchStartY - touchEndY;
      if (Math.abs(deltaY) < scrollThreshold) return;
      if (deltaY > 0) setIsVisible(false);
      else setIsVisible(true);
      touchStartY = touchEndY;
    };

    window.addEventListener('wheel', handleWheel);
    window.addEventListener('touchstart', handleTouchStart);
    window.addEventListener('touchmove', handleTouchMove);
    
    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [activeSection]);

  // Utilizamos mix-blend-difference para que el texto sea siempre legible.
  // El color base es blanco, que sobre el fondo arena (#f8f7f4) se verá oscuro
  // y sobre el fondo negro se verá blanco.
  const shouldBeVisible = isVisible || activeSection === 'inicio';
  
  const navItems = [
    { id: 'inicio', label: 'INICIO' },
    { id: 'portfolio', label: 'PORTFOLIO' },
    { id: 'estudio', label: 'ESTUDIO' },
    { id: 'servicios', label: 'SERVICIOS' },
    { id: 'contacto', label: 'CONTACTO' }
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 px-10 md:px-20 py-12 flex justify-between items-center pointer-events-none transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] mix-blend-difference ${
      shouldBeVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'
    }`}>
      <div 
        className="flex items-center space-x-6 cursor-pointer pointer-events-auto group" 
        onClick={() => onNavigate('inicio')}
      >
        <div className="transition-all duration-700 text-white">
          <span className="font-condensed text-3xl font-extrabold tracking-tighter block leading-none">FSL</span>
        </div>
        
        <div className="flex flex-col border-l-2 border-white pl-6 ml-2 bg-transparent transition-colors duration-1000 text-white">
          <span className="font-condensed text-base font-bold tracking-[0.25em] leading-tight">
            FINESSE STRUCTURE LAB
          </span>
          <span className="text-[9px] tracking-[0.5em] font-medium uppercase opacity-50 leading-tight">
            High Performance Engineering
          </span>
        </div>
      </div>
      
      <div className="hidden md:flex space-x-12 pointer-events-auto">
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`font-condensed text-sm tracking-[0.4em] transition-all duration-700 relative py-2 outline-none ${
                isActive 
                  ? "text-white font-extrabold" 
                  : "text-white/40 font-bold hover:text-white"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <button className="md:hidden pointer-events-auto transition-colors duration-1000 text-white">
        <div className="w-8 h-0.5 bg-current mb-2"></div>
        <div className="w-5 h-0.5 bg-current"></div>
      </button>
    </nav>
  );
};

export default Navbar;
