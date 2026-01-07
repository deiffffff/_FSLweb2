
import React from 'react';
import ScrollReveal from './ScrollReveal';

const Studio: React.FC = () => {
  return (
    <div className="h-full w-full flex items-start pt-40 px-10 md:px-20 overflow-y-auto custom-scroll">
      <div className="max-w-7xl mx-auto flex flex-col space-y-20 w-full pb-20">
        {/* Encabezado Maestro - Stacked */}
        <div className="w-full">
          <ScrollReveal animation="reveal-left">
            <h2 className="text-4xl md:text-5xl lg:text-[5rem] font-condensed font-extrabold text-stone-900 leading-none tracking-tighter uppercase whitespace-nowrap">
              El Estudio
            </h2>
            <div className="w-full h-px bg-stone-900 mt-10 opacity-20"></div>
          </ScrollReveal>
        </div>
        
        {/* Contenido - Estructurado en columnas bajo el título */}
        <div className="w-full">
          <ScrollReveal animation="reveal" delay="reveal-delay-2">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              <div className="space-y-8">
                <p className="text-3xl font-condensed font-bold uppercase tracking-tight text-stone-900 leading-tight">
                  FSL ES UN LABORATORIO DE INGENIERÍA ESTRUCTURAL DEDICADO A LA EXCELENCIA TÉCNICA Y LA INTEGRACIÓN ARQUITECTÓNICA.
                </p>
                <div className="w-12 h-px bg-stone-200"></div>
              </div>
              
              <div className="space-y-12">
                <p className="text-stone-500 text-lg uppercase tracking-tight font-light leading-relaxed">
                  Desde nuestra sede en Madrid, colaboramos con arquitectos de vanguardia para transformar conceptos audaces en realidades tangibles. Creemos que la estructura es el alma invisible de cada proyecto, y su optimización es nuestra mayor disciplina. Nuestra filosofía une el rigor matemático con la sensibilidad estética.
                </p>

                <div className="grid grid-cols-2 gap-12 pt-12 border-t border-stone-100">
                  <div>
                    <span className="block font-condensed font-extrabold text-stone-300 text-[10px] tracking-[0.4em] mb-4 uppercase">Visión</span>
                    <p className="text-stone-900 font-bold uppercase text-sm tracking-widest">Precisión Absoluta</p>
                  </div>
                  <div>
                    <span className="block font-condensed font-extrabold text-stone-300 text-[10px] tracking-[0.4em] mb-4 uppercase">Método</span>
                    <p className="text-stone-900 font-bold uppercase text-sm tracking-widest">Cálculo Avanzado</p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
};

export default Studio;
