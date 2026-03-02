import React from "react";
import { GitBranch, Bot, Brain, CircleCheckBig } from "lucide-react";

const ServicesIntro = () => {
  return (
    <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 lg:px-8 relative bg-gradient-to-b from-[#020617] to-[rgba(10,17,40,0.1)]">
      <div className="max-w-7xl mx-auto space-y-16 sm:space-y-24 md:space-y-32">
        {/* Header Section */}
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <p className="text-xs sm:text-sm uppercase tracking-[0.15em] text-[#00a3e0] mb-3 sm:mb-4 font-semibold">
            SERVICIOS PRINCIPALES
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 px-2 text-white">
            Soluciones que Transforman tu Negocio
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-[#94a3b8] max-w-3xl mx-auto font-light px-4">
            Implementamos tecnología de IA que potencia cada aspecto de tu operación empresarial.
          </p>
        </div>

        {/* Service Block 1: Optimización */}
        <div className="space-y-6 sm:space-y-8">
          <div className="flex items-start sm:items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
            <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-xl sm:rounded-2xl bg-gradient-to-br from-[#00a3e0]/20 to-[#00a3e0]/5 border border-[#00a3e0]/20 flex items-center justify-center flex-shrink-0">
              <GitBranch className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-[#00a3e0]" />
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold bg-gradient-to-r from-[#00a3e0] to-[#00a3e0]/70 bg-clip-text text-transparent leading-tight">
              Optimización de procesos empresariales
            </h2>
          </div>
          <div className="bg-[#0a1128]/40 backdrop-blur-sm border border-[#1e293b]/50 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 lg:p-14 shadow-lg">
            <p className="text-sm sm:text-base md:text-lg text-[#94a3b8] leading-relaxed mb-6 sm:mb-8 md:mb-10 font-light">
              Transformamos operaciones manuales en flujos inteligentes que funcionan por sí solos. Implementamos sistemas que eliminan tareas repetitivas, maximizando la eficiencia operativa de tu empresa. Nuestras soluciones integran las mejores plataformas de automatización como Make, n8n y ManyChat, creando ecosistemas personalizados que trabajan 24/7.
            </p>
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-6 sm:mb-8 text-white">
              Beneficios clave de optimizar tus procesos con IA:
            </h3>
            <ul className="space-y-3 sm:space-y-4 md:space-y-5">
              {[
                "Elimina errores operativos y aumenta la precisión en cada tarea crítica",
                "Multiplica tu capacidad productiva sin incrementar costos de personal",
                "Recupera tiempo valioso para estrategias que realmente impulsan el crecimiento",
                "Escala operaciones rápidamente sin comprometer calidad ni control",
              ].map((benefit, index) => (
                <li key={index} className="flex items-start gap-3 sm:gap-4">
                  <CircleCheckBig className="w-5 h-5 sm:w-6 sm:h-6 text-[#00a3e0] flex-shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base text-[#94a3b8] leading-relaxed">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Service Block 2: Agentes Conversacionales */}
        <div className="space-y-6 sm:space-y-8">
          <div className="flex items-start sm:items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
            <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-xl sm:rounded-2xl bg-gradient-to-br from-[#00a3e0]/20 to-[#00a3e0]/5 border border-[#00a3e0]/20 flex items-center justify-center flex-shrink-0">
              <Bot className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-[#00a3e0]" />
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold bg-gradient-to-r from-[#00a3e0] to-[#00a3e0]/70 bg-clip-text text-transparent leading-tight">
              Desarrollo de agentes conversacionales con IA avanzada
            </h2>
          </div>
          <div className="bg-[#0a1128]/40 backdrop-blur-sm border border-[#1e293b]/50 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 lg:p-14 shadow-lg">
            <p className="text-sm sm:text-base md:text-lg text-[#94a3b8] leading-relaxed mb-6 sm:mb-8 md:mb-10 font-light">
              Diseñamos asistentes virtuales que dialogan naturalmente con tus clientes en tu web, apps o plataformas de mensajería. Estos sistemas comprenden contexto, responden consultas complejas, ejecutan acciones específicas y generan contenido relevante, operando como extensiones inteligentes de tu equipo comercial y de servicio.
            </p>
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-6 sm:mb-8 text-white">
              Transforma tu atención al cliente con IA conversacional:
            </h3>
            <ul className="space-y-3 sm:space-y-4 md:space-y-5">
              {[
                "Eleva la experiencia del usuario con respuestas inmediatas y personalizadas",
                "Expande tu alcance de mercado y mejora tu presencia digital",
                "Optimiza costos operativos mientras aceleras tiempos de respuesta",
                "Diferénciate con tecnología que aporta valor real a cada interacción",
              ].map((benefit, index) => (
                <li key={index} className="flex items-start gap-3 sm:gap-4">
                  <CircleCheckBig className="w-5 h-5 sm:w-6 sm:h-6 text-[#00a3e0] flex-shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base text-[#94a3b8] leading-relaxed">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Service Block 3: Soluciones Empresariales */}
        <div className="space-y-6 sm:space-y-8">
          <div className="flex items-start sm:items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
            <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-xl sm:rounded-2xl bg-gradient-to-br from-[#00a3e0]/20 to-[#00a3e0]/5 border border-[#00a3e0]/20 flex items-center justify-center flex-shrink-0">
              <Brain className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-[#00a3e0]" />
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold bg-gradient-to-r from-[#00a3e0] to-[#00a3e0]/70 bg-clip-text text-transparent leading-tight">
              Soluciones empresariales con inteligencia artificial
            </h2>
          </div>
          <div className="bg-[#0a1128]/40 backdrop-blur-sm border border-[#1e293b]/50 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 lg:p-14 shadow-lg">
            <p className="text-sm sm:text-base md:text-lg text-[#94a3b8] leading-relaxed mb-6 sm:mb-8 md:mb-10 font-light">
              Implementamos tecnología de IA que potencia tu capacidad de decisión, impulsa la innovación y fortalece tu posición competitiva. Utilizamos machine learning, procesamiento de lenguaje natural y visión computacional para crear sistemas predictivos, asistentes especializados y generadores de contenido automatizado específicos para tu sector.
            </p>
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-6 sm:mb-8 text-white">
              Ventajas estratégicas de integrar IA en tu negocio:
            </h3>
            <ul className="space-y-3 sm:space-y-4 md:space-y-5">
              {[
                "Convierte datos masivos en insights accionables que guían decisiones estratégicas",
                "Establece conexiones personalizadas con cada cliente a través de interacciones naturales",
                "Automatiza procesos complejos con soluciones que se adaptan a cada escenario",
                "Posiciónate como referente tecnológico en tu industria con ventaja competitiva real",
              ].map((benefit, index) => (
                <li key={index} className="flex items-start gap-3 sm:gap-4">
                  <CircleCheckBig className="w-5 h-5 sm:w-6 sm:h-6 text-[#00a3e0] flex-shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base text-[#94a3b8] leading-relaxed">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesIntro;