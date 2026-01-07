
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Projects from './components/Projects';
import Studio from './components/Studio';
import Footer from './components/Footer';

const SECTIONS = ['inicio', 'portfolio', 'estudio', 'servicios', 'contacto'];

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('inicio');

  const handleNavigate = (id: string) => {
    setActiveSection(id);
  };

  const getTranslateX = () => {
    const index = SECTIONS.indexOf(activeSection);
    return -(index * 100);
  };

  return (
    <div className="h-screen w-screen overflow-hidden bg-[#f8f7f4] selection:bg-stone-200 text-stone-900">
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />
      
      {/* Contenedor Principal de Transición Horizontal */}
      <div 
        className="flex w-[500vw] h-full transition-transform duration-[1800ms]"
        style={{ 
          transform: `translateX(${getTranslateX()}vw)`,
          transitionTimingFunction: 'cubic-bezier(0.85, 0, 0.15, 1)' 
        }}
      >
        {/* INICIO */}
        <section id="inicio" className="h-screen w-screen relative shrink-0">
          <Hero onExplore={() => handleNavigate('portfolio')} />
        </section>

        {/* PORTFOLIO */}
        <section id="portfolio" className="h-screen w-screen bg-[#f8f7f4] shrink-0">
          <Projects />
        </section>

        {/* ESTUDIO */}
        <section id="estudio" className="h-screen w-screen bg-[#f8f7f4] flex items-center shrink-0">
          <Studio />
        </section>

        {/* SERVICIOS */}
        <section id="servicios" className="h-screen w-screen bg-[#f8f7f4] flex items-center border-x border-stone-100 shrink-0">
          <Services />
        </section>

        {/* CONTACTO */}
        <section id="contacto" className="h-screen w-screen flex items-center bg-[#f8f7f4] shrink-0">
          <Footer />
        </section>
      </div>
    </div>
  );
};

export default App;
