
import React, { useState, useMemo } from 'react';
import ScrollReveal from './ScrollReveal';

interface Project {
  id: number;
  title: string;
  year: number;
  image: string;
}

const PROJECTS_DATA: Project[] = [
  { id: 40, title: "Torre Nucleus", year: 2024, image: "" },
  { id: 39, title: "Residencia Bruma", year: 2024, image: "" },
  { id: 38, title: "Pabellón Aire", year: 2024, image: "" },
  { id: 37, title: "Centro Axis", year: 2024, image: "" },
  { id: 36, title: "Villa Horizonte", year: 2023, image: "" },
  { id: 35, title: "Museo Tektón", year: 2023, image: "" },
  { id: 34, title: "Puente Prisma", year: 2023, image: "" },
  { id: 33, title: "Atrio Luz", year: 2023, image: "" },
  { id: 32, title: "Casa Patio", year: 2023, image: "" },
  { id: 31, title: "Estructura S7", year: 2022, image: "" },
  { id: 30, title: "Muelle Zenith", year: 2022, image: "" },
  { id: 29, title: "Laboratorio F", year: 2022, image: "" },
  { id: 28, title: "Vivienda S3", year: 2022, image: "" },
  { id: 27, title: "Galería Aura", year: 2021, image: "" },
  { id: 26, title: "Pabellón X", year: 2021, image: "" },
  { id: 25, title: "Residencia L1", year: 2021, image: "" },
  { id: 24, title: "Nave Beta", year: 2021, image: "" },
  { id: 23, title: "Estudio Mar", year: 2020, image: "" },
  { id: 22, title: "Torre Gris", year: 2020, image: "" },
  { id: 21, title: "Cúpula Cristal", year: 2020, image: "" },
  { id: 20, title: "Vivienda Minimal", year: 2020, image: "" },
  { id: 19, title: "Refugio Roca", year: 2019, image: "" },
  { id: 18, title: "Módulo 02", year: 2019, image: "" },
  { id: 17, title: "Primer Trazado", year: 2019, image: "" },
  { id: 16, title: "Observatorio N", year: 2018, image: "" },
  { id: 15, title: "Edificio Zenit", year: 2018, image: "" },
  { id: 14, title: "Vía Magna", year: 2018, image: "" },
  { id: 13, title: "Portal 03", year: 2017, image: "" },
  { id: 12, title: "Nave Sigma", year: 2017, image: "" },
  { id: 11, title: "Raíz Cero", year: 2017, image: "" },
];

const Projects: React.FC = () => {
  const [projects] = useState<Project[]>(PROJECTS_DATA);

  const layoutItems = useMemo(() => {
    const sorted = [...projects].sort((a, b) => b.id - a.id);
    const itemsWithSpans: { project: Project; classes: string }[] = [];
    
    sorted.forEach((p, index) => {
      const cycleIndex = index % 7;
      let spanClass = "";

      if (cycleIndex < 3) {
        spanClass = "lg:col-span-4";
      } else if (cycleIndex === 3) {
        spanClass = "lg:col-span-8";
      } else if (cycleIndex === 4) {
        spanClass = "lg:col-span-4";
      } else if (cycleIndex === 5) {
        spanClass = "lg:col-span-4";
      } else if (cycleIndex === 6) {
        spanClass = "lg:col-span-8";
      }

      itemsWithSpans.push({ project: p, classes: spanClass });
    });

    return itemsWithSpans;
  }, [projects]);

  return (
    <div className="h-full w-full overflow-y-auto custom-scroll bg-[#f8f7f4] relative">
      {/* Cabecera unificada con el fondo general */}
      <div className="pt-40 pb-24 w-full">
        <div className="w-full px-10 lg:px-[100px]">
          <ScrollReveal animation="reveal-left">
            <h2 className="text-4xl md:text-5xl lg:text-[5rem] font-condensed font-extrabold text-stone-900 leading-none tracking-tighter uppercase whitespace-nowrap">
              Portfolio
            </h2>
            <div className="w-full h-px bg-stone-900 mt-10 opacity-20"></div>
          </ScrollReveal>
        </div>
      </div>

      <div className="max-w-full mx-auto flex flex-col pt-16">
        <div className="w-full px-4 lg:px-[100px]">
          <ScrollReveal animation="reveal" threshold={0.01}>
            <div 
              className="grid grid-cols-1 lg:grid-cols-12 gap-1"
              style={{ 
                gridAutoFlow: 'dense',
                gridAutoRows: '300px' 
              }}
            >
              {layoutItems.map((item) => (
                <div 
                  key={item.project.id} 
                  className={`group relative overflow-hidden bg-stone-950 transition-all duration-700 ${item.classes}`}
                >
                  <div className="w-full h-full relative overflow-hidden">
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-700 bg-stone-900/40 flex flex-col justify-end p-8">
                       <div className="transform translate-y-6 group-hover:translate-y-0 transition-transform duration-700">
                          <span className="text-[10px] text-white/40 uppercase tracking-[0.6em] font-extrabold block mb-2">
                            {item.project.year} — FSL.{item.project.id.toString().padStart(3, '0')}
                          </span>
                          <h3 className="text-white text-2xl md:text-3xl font-bold uppercase tracking-tighter leading-none">
                            {item.project.title}
                          </h3>
                       </div>
                    </div>

                    <div className="absolute top-6 left-6 w-10 h-10 opacity-0 group-hover:opacity-100 transition-opacity duration-1000">
                      <div className="absolute top-0 left-0 w-full h-px bg-white/10"></div>
                      <div className="absolute top-0 left-0 w-px h-full bg-white/10"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
      <div className="h-40"></div>
    </div>
  );
};

export default Projects;
