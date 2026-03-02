import React from 'react';

const steps = [
  {
    number: "01",
    title: "Análisis Estratégico Inicial",
  },
  {
    number: "02",
    title: "Arquitectura de la Solución",
  },
  {
    number: "03",
    title: "Implementación Sin Fricciones",
  },
  {
    number: "04",
    title: "Mejora y Escalamiento Continuo",
  },
];

const ProcessSection: React.FC = () => {
  return (
    <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16 md:mb-20">
          <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-primary mb-3 sm:mb-4 font-semibold">
            PROCESO
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 text-foreground tracking-tight">
            Nuestro Proceso de Implementación
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl mx-auto font-light leading-relaxed">
            Un enfoque probado que garantiza resultados rápidos y escalables.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative p-8 sm:p-10 rounded-2xl glass-card border border-border/50 bg-card/40 backdrop-blur-sm group hover:border-primary/40 transition-all duration-300"
            >
              <div className="flex flex-col h-full items-start justify-end">
                {/* Large Translucent Number */}
                <span className="absolute top-6 left-8 text-5xl md:text-6xl font-black text-primary/10 select-none group-hover:text-primary/20 transition-colors duration-300">
                  {step.number}
                </span>

                {/* Step Title */}
                <h3 className="text-lg sm:text-xl font-bold text-foreground leading-tight mt-12 sm:mt-16 group-hover:text-primary transition-colors duration-300">
                  {step.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;