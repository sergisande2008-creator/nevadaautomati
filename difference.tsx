import React from "react";
import { Brain, Target, Rocket, Users, Code } from "lucide-react";

const items = [
  {
    icon: Brain,
    title: "Innovación Tecnológica Constante",
    description:
      "Implementamos IA conversacional de última generación con capacidad de comprender contextos avanzados y mantener diálogos naturales que realmente funcionan.",
  },
  {
    icon: Target,
    title: "ROI Comprobable y Medible",
    description:
      "Generamos incrementos significativos en conversión, reducimos tiempos de respuesta drásticamente y optimizamos la eficiencia del agendamiento automático.",
  },
  {
    icon: Rocket,
    title: "Despliegue en 48 Horas",
    description:
      "Lanzamos soluciones funcionales en días, no trimestres. Configuración ágil que se integra perfectamente con tus sistemas actuales sin interrupciones.",
  },
  {
    icon: Users,
    title: "Acompañamiento Continuo",
    description:
      "Equipo experto comprometido con optimizar, escalar y evolucionar tus asistentes virtuales conforme tu negocio crece.",
  },
  {
    icon: Code,
    title: "Desarrollo 100% a Medida",
    description:
      "Cada solución se configura específicamente para tu sector, adaptándose a tu embudo de ventas y objetivos comerciales únicos.",
  },
];

export default function Difference() {
  return (
    <section       className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#00a3e0]/4 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#0369a1]/4 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-14">
          <span className="section-label mb-4">POR QUÉ ELEGIRNOS</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#f8fafc] mb-5">
            El Diferencial{" "}
            <span className="bg-gradient-to-r from-[#00a3e0] to-[#38bdf8] bg-clip-text text-transparent">
              Nevada Automations
            </span>
          </h2>
          <p className="text-base sm:text-lg text-[#64748b] max-w-2xl mx-auto font-light">
            Soluciones de automatización diseñadas específicamente para maximizar conversiones y eficiencia.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map(({ icon: Icon, title, description }, i) => (
            <div
              key={i}
              className={`group glass-card p-7 sm:p-8 flex flex-col fade-up ${
                i === 4 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="w-12 h-12 rounded-xl bg-[#00a3e0]/10 border border-[#00a3e0]/20 flex items-center justify-center mb-5 group-hover:bg-[#00a3e0]/20 transition-colors">
                <Icon className="w-6 h-6 text-[#00a3e0]" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-bold text-[#f8fafc] mb-3 leading-tight group-hover:text-[#00a3e0] transition-colors">
                {title}
              </h3>
              <p className="text-sm text-[#64748b] leading-relaxed font-light">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
