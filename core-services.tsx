import React from 'react';
import { GitBranch, Bot, Brain, CircleCheckBig } from 'lucide-react';

const services = [
  {
    icon: GitBranch,
    title: "Optimización de procesos empresariales",
    description: "Transformamos operaciones manuales en flujos inteligentes que funcionan por sí solos. Implementamos sistemas que eliminan tareas repetitivas, maximizando la eficiencia operativa de tu empresa. Nuestras soluciones integran las mejores plataformas de automatización como Make, n8n y ManyChat, creando ecosistemas personalizados que trabajan 24/7.",
    listTitle: "Beneficios clave de optimizar tus procesos con IA:",
    features: [
      "Elimina errores operativos y aumenta la precisión en cada tarea crítica",
      "Multiplica tu capacidad productiva sin incrementar costos de personal",
      "Recupera tiempo valioso para estrategias que realmente impulsan el crecimiento",
      "Escala operaciones rápidamente sin comprometer calidad ni control"
    ]
  },
  {
    icon: Bot,
    title: "Desarrollo de agentes conversacionales con IA avanzada",
    description: "Diseñamos asistentes virtuales que dialogan naturalmente con tus clientes en tu web, apps o plataformas de mensajería. Estos sistemas comprenden contexto, responden consultas complejas, ejecutan acciones específicas y generan contenido relevante, operando como extensiones inteligentes de tu equipo comercial y de servicio.",
    listTitle: "Transforma tu atención al cliente con IA conversacional:",
    features: [
      "Eleva la experiencia del usuario con respuestas inmediatas y personalizadas",
      "Expande tu alcance de mercado y mejora tu presencia digital",
      "Optimiza costos operativos mientras aceleras tiempos de respuesta",
      "Diferénciate con tecnología que aporta valor real a cada interacción"
    ]
  },
  {
    icon: Brain,
    title: "Soluciones empresariales con inteligencia artificial",
    description: "Implementamos tecnología de IA que potencia tu capacidad de decisión, impulsa la innovación y fortalece tu posición competitiva. Utilizamos machine learning, procesamiento de lenguaje natural y visión computacional para crear sistemas predictivos, asistentes especializados y generadores de contenido automatizado específicos para tu sector.",
    listTitle: "Ventajas estratégicas de integrar IA en tu negocio:",
    features: [
      "Convierte datos masivos en insights accionables que guían decisiones estratégicas",
      "Establece conexiones personalizadas con cada cliente a través de interacciones naturales",
      "Automatiza procesos complejos con soluciones que se adaptan a cada escenario",
      "Posiciónate como referente tecnológico en tu industria con ventaja competitiva real"
    ]
  }
];

export default function CoreServices() {
  return (
    <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 lg:px-8 relative bg-gradient-to-b from-background to-card/10">
      <div className="max-w-7xl mx-auto space-y-16 sm:y-24 md:space-y-32">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-primary mb-3 sm:mb-4 font-semibold">
            SERVICIOS PRINCIPALES
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 px-2 text-foreground">
            Soluciones que Transforman tu Negocio
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto font-light px-4 leading-relaxed">
            Implementamos tecnología de IA que potencia cada aspecto de tu operación empresarial.
          </p>
        </div>

        {/* Service Cards */}
        <div className="space-y-20 sm:space-y-28 md:space-y-36">
          {services.map((service, index) => (
            <div key={index} className="space-y-6 sm:space-y-8">
              {/* Service Title Area */}
              <div className="flex items-start sm:items-center gap-4 sm:gap-6 mb-8 sm:mb-10">
                <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20 flex items-center justify-center flex-shrink-0">
                  <service.icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-primary" strokeWidth={1.5} />
                </div>
                <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent leading-[1.2] tracking-tight">
                  {service.title}
                </h2>
              </div>

              {/* Glass Card Content */}
              <div className="glass-card p-6 sm:p-10 md:p-12 lg:p-14 shadow-2xl relative overflow-hidden group">
                {/* Subtle internal gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                
                <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed mb-8 sm:mb-10 md:mb-12 font-light max-w-4xl">
                  {service.description}
                </p>

                <div className="relative">
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-6 sm:mb-8 text-foreground tracking-tight">
                    {service.listTitle}
                  </h3>
                  
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-12 sm:gap-y-6">
                    {service.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-start gap-3 sm:gap-4">
                        <CircleCheckBig className="w-5 h-5 sm:w-6 sm:h-6 text-primary flex-shrink-0 mt-0.5" strokeWidth={2} />
                        <span className="text-sm sm:text-base text-muted-foreground leading-relaxed font-light">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}