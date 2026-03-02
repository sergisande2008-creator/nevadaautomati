import React from 'react';
import { Brain, Target, Rocket, Users, Wrench, BarChart3 } from 'lucide-react';

const featureCards = [
  {
    icon: Brain,
    title: "Innovación Tecnológica Constante",
    description: "Implementamos IA conversacional de última generación con capacidad de comprender contextos avanzados y mantener diálogos naturales que realmente funcionan.",
  },
  {
    icon: BarChart3,
    title: "ROI Comprobable y Medible",
    description: "Genera incrementos significativos en conversión, reduce tiempos de respuesta drásticamente y optimiza la eficiencia del agendamiento automático.",
  },
  {
    icon: Rocket,
    title: "Despliegue Acelerado",
    description: "Lanzamos soluciones funcionales en días, no en trimestres. Configuración ágil que se integra perfectamente con tus sistemas actuales.",
  },
  {
    icon: Users,
    title: "Acompañamiento Técnico Continuo",
    description: "Equipo experto comprometido con optimizar, escalar y evolucionar tus asistentes virtuales conforme tu negocio crece.",
  },
  {
    icon: Wrench,
    title: "Desarrollo a Medida",
    description: "Cada asistente virtual se configura específicamente para tu sector, adaptándose a tu embudo de ventas y objetivos comerciales únicos.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-background relative overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-primary/10 rounded-full blur-[120px]"
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16 sm:mb-20">
          <p className="text-[14px] font-semibold uppercase tracking-[0.2em] text-primary mb-4">
            POR QUÉ ELEGIRNOS
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 tracking-tight text-foreground">
            El Diferencial Nevada Automations
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground font-light max-w-3xl mx-auto leading-relaxed px-4">
            Soluciones de automatización diseñadas específicamente para maximizar conversiones y eficiencia.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
          {featureCards.map((feature, index) => (
            <div 
              key={index}
              className="flex flex-col p-8 sm:p-10 rounded-[1.5rem] bg-card/40 backdrop-blur-sm border border-border/50 transition-all duration-300 hover:bg-card/60 hover:border-primary/40 group h-full"
            >
              <div className="mb-8">
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center transition-colors group-hover:bg-primary/20">
                  <feature.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                </div>
              </div>
              
              <h3 className="text-xl sm:text-[1.5rem] font-semibold text-foreground mb-4 leading-tight">
                {feature.title}
              </h3>
              
              <p className="text-base sm:text-[1.125rem] text-muted-foreground font-light leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}

          {/* Special Empty slot or call to action for the 6th card if needed, 
              but based on content we have 5 items in the 3x2 grid layout 
              from the screenshot and instruction */}
          <div className="hidden lg:flex flex-col p-8 sm:p-10 rounded-[1.5rem] bg-gradient-to-br from-primary/5 to-transparent border border-dashed border-border/40 items-center justify-center text-center">
            <div className="w-16 h-1 w-full bg-gradient-to-r from-transparent via-primary/20 to-transparent mb-4" />
            <p className="text-sm text-muted-foreground italic">Potenciando el futuro de tu negocio con IA</p>
            <div className="w-16 h-1 w-full bg-gradient-to-r from-transparent via-primary/20 to-transparent mt-4" />
          </div>
        </div>
      </div>
    </section>
  );
}