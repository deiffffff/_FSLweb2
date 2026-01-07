
import React from 'react';

const HOME_IMAGE_URL = "https://www.eltallerestudiodearquitectura.com/wp-content/uploads/2024/05/EXT_07-enhanced-1024x576.png";

interface HeroProps {
  onExplore: () => void;
}

const Hero: React.FC<HeroProps> = ({ onExplore }) => {
  return (
    <div className="w-full h-full relative overflow-hidden bg-stone-900">
      <img 
        src={HOME_IMAGE_URL} 
        alt="FINESSE STRUCTURE LAB - High-End Structural Engineering" 
        className="w-full h-full object-cover grayscale opacity-80"
      />
      
      {/* Overlay de gradiente técnico para profundidad y legibilidad del Navbar en blanco */}
      <div className="absolute inset-0 bg-gradient-to-b from-stone-950/60 via-transparent to-stone-950/30 pointer-events-none"></div>

      {/* Indicador lateral de navegación horizontal */}
      <div 
        onClick={onExplore}
        className="absolute right-12 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center space-y-6 opacity-40 hover:opacity-100 transition-opacity duration-700 cursor-pointer pointer-events-auto"
      >
        <span className="font-condensed text-[11px] tracking-[0.6em] vertical-text transform rotate-90 mb-4 font-bold text-white uppercase">
          EXPLORAR PORTFOLIO
        </span>
        <div className="w-px h-32 bg-gradient-to-b from-white via-white/40 to-transparent"></div>
      </div>
      
      <style>{`
        .vertical-text {
          writing-mode: vertical-rl;
          text-orientation: mixed;
          white-space: nowrap;
        }
      `}</style>
    </div>
  );
};

export default Hero;
