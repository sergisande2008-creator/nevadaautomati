import React from "react";
import { Search, Layers, Zap, BarChart3 } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Análisis Estratégico",
    description:
      "Estudiamos tu negocio, procesos y objetivos. Identificamos los puntos de mayor impacto donde la automatización generará retorno inmediato.",
  },
  {
    number: "02",
    icon: Layers,
    title: "Arquitectura de la Solución",
    description:
      "Diseñamos la solución a medida: flujos, integraciones, agentes de IA y dashboards, adaptados a tu stack tecnológico y modelo de negocio.",
  },
  {
    number: "03",
    icon: Zap,
    title: "Implementación en 48h",
    description:
      "Desplegamos con pruebas exhaustivas en tiempo récord. Tu equipo puede seguir operando sin interrupciones durante toda la transición.",
  },
  {
    number: "04",
    icon: BarChart3,
    title: "Optimización Continua",
    description:
      "Monitorizamos el rendimiento, optimizamos en base a datos reales y escalamos las soluciones conforme crece tu negocio.",
  },
];

export default function ImplementationProcess() {
  return (
    <section
      id="proceso"
      className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-transparent relative overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#00a3e0]/4 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-14">
          <span className="section-label mb-4">PROCESO</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#f8fafc] mb-5">
            Nuestro Proceso de{" "}
            <span className="bg-gradient-to-r from-[#00a3e0] to-[#38bdf8] bg-clip-text text-transparent">
              Implementación
            </span>
          </h2>
          <p className="text-base sm:text-lg text-[#64748b] max-w-2xl mx-auto font-light">
            Un enfoque probado que garantiza resultados rápidos y escalables en tiempo récord.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {steps.map(({ number, icon: Icon, title, description }, i) => (
              <div key={i} className="group relative fade-up" style={{ transitionDelay: `${i * 100}ms` }}>
                <div className="relative z-10 h-full border border-[#1e293b] bg-[#0a1128]/40 hover:bg-[#0a1128]/70 hover:border-[#00a3e0]/35 rounded-2xl p-7 transition-all duration-300 flex flex-col">
                {/* Faint bg number */}
                <div className="absolute top-4 right-4 text-6xl font-black text-[#00a3e0]/5 select-none pointer-events-none group-hover:text-[#00a3e0]/8 transition-all">
                  {number}
                </div>

                {/* Icon */}
                <div className="w-11 h-11 rounded-xl bg-[#00a3e0]/10 border border-[#00a3e0]/20 flex items-center justify-center mb-5 group-hover:bg-[#00a3e0]/20 transition-colors">
                  <Icon className="w-5 h-5 text-[#00a3e0]" strokeWidth={1.5} />
                </div>

                {/* Number */}
                <span className="text-3xl font-black text-[#00a3e0] mb-3 block tabular-nums">{number}</span>

                <h3 className="text-base font-bold text-[#f8fafc] leading-snug mb-3 group-hover:text-[#00a3e0] transition-colors">
                  {title}
                </h3>
                <p className="text-sm text-[#475569] font-light leading-relaxed group-hover:text-[#64748b] transition-colors">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
