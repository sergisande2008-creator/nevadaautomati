import React from "react";
import { GitBranch, Bot, Brain, CircleCheckBig } from "lucide-react";

const services = [
  {
    icon: GitBranch,
    tag: "Automatización",
    title: "Optimización de procesos empresariales",
    description:
      "Transformamos operaciones manuales en flujos inteligentes que funcionan solos. Implementamos sistemas que eliminan tareas repetitivas y maximizan la eficiencia con Make, n8n y ManyChat.",
    listTitle: "Beneficios clave:",
    items: [
      "Elimina errores operativos y aumenta la precisión en cada tarea crítica",
      "Multiplica tu capacidad productiva sin incrementar costos de personal",
      "Recupera tiempo valioso para estrategias que impulsan el crecimiento",
      "Escala operaciones rápidamente sin comprometer calidad ni control",
    ],
  },
  {
    icon: Bot,
    tag: "IA Conversacional",
    title: "Agentes conversacionales con IA avanzada",
    description:
      "Diseñamos asistentes virtuales que dialogan naturalmente con tus clientes en tu web, apps o plataformas de mensajería. Comprenden contexto, responden consultas complejas y ejecutan acciones específicas.",
    listTitle: "Transforma tu atención al cliente:",
    items: [
      "Respuestas inmediatas y personalizadas las 24 horas del día",
      "Expande tu alcance de mercado y mejora tu presencia digital",
      "Optimiza costos mientras aceleras los tiempos de respuesta",
      "Diferénciate con tecnología que aporta valor real a cada interacción",
    ],
  },
  {
    icon: Brain,
    tag: "Soluciones Enterprise",
    title: "Soluciones empresariales con inteligencia artificial",
    description:
      "Implementamos IA que potencia tu capacidad de decisión e impulsa la innovación. Machine learning, NLP y visión computacional para sistemas predictivos y generadores de contenido automatizado.",
    listTitle: "Ventajas estratégicas:",
    items: [
      "Convierte datos masivos en insights accionables para decisiones estratégicas",
      "Conexiones personalizadas con cada cliente a través de interacciones naturales",
      "Automatiza procesos complejos con soluciones que se adaptan a cada escenario",
      "Posiciónate como referente tecnológico en tu industria",
    ],
  },
];

export default function ServicesDetails() {
  return (
    <section
      id="servicios"
      className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 relative"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="section-label mb-4">SERVICIOS PRINCIPALES</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#f8fafc] mb-5">
            Soluciones que{" "}
            <span className="bg-gradient-to-r from-[#00a3e0] to-[#38bdf8] bg-clip-text text-transparent">
              Transforman
            </span>{" "}
            tu Negocio
          </h2>
          <p className="text-base sm:text-lg text-[#64748b] max-w-2xl mx-auto font-light">
            Implementamos tecnología de IA que potencia cada aspecto de tu operación empresarial.
          </p>
        </div>

        {/* Service blocks */}
        <div className="space-y-16 md:space-y-24">
          {services.map((s, i) => (
            <div key={i} className="fade-up">
              {/* Title row */}
              <div className="flex items-start sm:items-center gap-4 mb-8">
                <div className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-[#00a3e0]/20 to-[#00a3e0]/5 border border-[#00a3e0]/20 flex items-center justify-center">
                  <s.icon className="w-6 h-6 text-[#00a3e0]" strokeWidth={1.5} />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#00a3e0]/70 block mb-1">
                    {s.tag}
                  </span>
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#f8fafc] leading-tight">
                    {s.title}
                  </h3>
                </div>
              </div>

              {/* Card */}
              <div className="glass-card p-8 sm:p-10 md:p-12">
                <p className="text-base sm:text-lg text-[#64748b] leading-relaxed mb-8 font-light max-w-4xl">
                  {s.description}
                </p>
                <h4 className="text-base font-semibold text-[#94a3b8] mb-5 uppercase tracking-wider text-sm">
                  {s.listTitle}
                </h4>
                <ul className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                  {s.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 group">
                      <CircleCheckBig className="w-5 h-5 text-[#00a3e0] flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                      <span className="text-sm text-[#64748b] leading-relaxed group-hover:text-[#94a3b8] transition-colors">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
