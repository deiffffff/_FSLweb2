
import React from 'react';
import ScrollReveal from './ScrollReveal';

const services = [
  { title: "Diseño Estructural", number: "01" },
  { title: "Ingeniería de Detalle", number: "02" },
  { title: "Rehabilitación Singular", number: "03" },
  { title: "Consultoría de Fachada", number: "04" }
];

const Services: React.FC = () => {
  return (
    <div className="h-full w-full flex items-start pt-40 px-10 md:px-20 overflow-y-auto custom-scroll">
      <div className="max-w-7xl mx-auto flex flex-col space-y-20 w-full pb-20">
        {/* Encabezado Maestro - Stacked */}
        <div className="w-full">
          <ScrollReveal animation="reveal-left">
            <h2 className="text-4xl md:text-5xl lg:text-[5rem] font-condensed font-extrabold text-stone-900 leading-none tracking-tighter uppercase whitespace-nowrap">
              Servicios
            </h2>
            <div className="w-full h-px bg-stone-900 mt-10 opacity-20"></div>
          </ScrollReveal>
        </div>

        {/* Contenido - Lista bajo el título */}
        <div className="w-full">
          <ScrollReveal animation="reveal" delay="reveal-delay-2">
            <div className="flex flex-col">
              {services.map((s, idx) => (
                <div key={idx} className="group flex items-center justify-between py-12 border-b border-stone-100 hover:border-stone-900 transition-all duration-700 cursor-default">
                  <div className="flex items-center space-x-16">
                    <span className="text-stone-300 text-[10px] font-bold tracking-widest group-hover:text-stone-900 transition-colors">{s.number}</span>
                    <h3 className="text-3xl md:text-5xl font-bold uppercase tracking-widest group-hover:translate-x-4 transition-transform duration-700">{s.title}</h3>
                  </div>
                  <div className="w-12 h-12 rounded-full border border-stone-100 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
};

export default Services;
