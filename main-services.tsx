import React from 'react';
import { GitBranch, Bot, Brain, CircleCheckBig } from 'lucide-react';

const MainServices = () => {
  const services = [
    {
      id: "optimización-de-procesos",
      title: "Optimización de procesos empresariales",
      icon: <GitBranch className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-primary" />,
      description: "Transformamos operaciones manuales en flujos inteligentes que funcionan por sí solos. Implementamos sistemas que eliminan tareas repetitivas, maximizando la eficiencia operativa de tu empresa. Nuestras soluciones integran las mejores plataformas de automatización como Make, n8n y ManyChat, creando ecosistemas personalizados que trabajan 24/7.",
      benefitTitle: "Beneficios clave de optimizar tus procesos con IA:",
      benefits: [
        "Elimina errores operativos y aumenta la precisión en cada tarea crítica",
        "Multiplica tu capacidad productiva sin incrementar costos de personal",
        "Recupera tiempo valioso para estrategias que realmente impulsan el crecimiento",
        "Escala operaciones rápidamente sin comprometer calidad ni control"
      ]
    },
    {
      id: "agentes-conversacionales",
      title: "Desarrollo de agentes conversacionales con IA avanzada",
      icon: <Bot className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-primary" />,
      description: "Diseñamos asistentes virtuales que dialogan naturalmente con tus clientes en tu web, apps o plataformas de mensajería. Estos sistemas comprenden contexto, responden consultas complejas, ejecutan acciones específicas y generan contenido relevante, operando como extensiones inteligentes de tu equipo comercial y de servicio.",
      benefitTitle: "Transforma tu atención al cliente con IA conversacional:",
      benefits: [
        "Eleva la experiencia del usuario con respuestas inmediatas y personalizadas",
        "Expande tu alcance de mercado y mejora tu presencia digital",
        "Optimiza costos operativos mientras aceleras tiempos de respuesta",
        "Diferénciate con tecnología que aporta valor real a cada interacción"
      ]
    },
    {
      id: "soluciones-empresariales",
      title: "Soluciones empresariales con inteligencia artificial",
      icon: <Brain className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-primary" />,
      description: "Implementamos tecnología de IA que potencia tu capacidad de decisión, impulsa la innovación y fortalece tu posición competitiva. Utilizamos machine learning, procesamiento de lenguaje natural y visión computacional para crear sistemas predictivos, asistentes especializados y generadores de contenido automatizado específicos para tu sector.",
      benefitTitle: "Ventajas estratégicas de integrar IA en tu negocio:",
      benefits: [
        "Convierte datos masivos en insights accionables que guían decisiones estratégicas",
        "Establece conexiones personalizadas con cada cliente a través de interacciones naturales",
        "Automatiza procesos complejos con soluciones que se adaptan a cada escenario",
        "Posiciónate como referente tecnológico en tu industria con ventaja competitiva real"
      ]
    }
  ];

  return (
    <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 lg:px-8 relative bg-gradient-to-b from-background to-card/10">
      <div className="max-w-7xl mx-auto space-y-16 sm:space-y-24 md:space-y-32">
        {/* Section Header */}
          <div className="text-center mb-8 sm:mb-12 md:mb-16">
            <p className="text-xs sm:text-sm uppercase tracking-widest text-primary mb-3 sm:mb-4 font-semibold">
              SERVICIOS PRINCIPALES
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 px-2 text-foreground">
              Soluciones que <span className="text-primary">Transforman</span> tu Negocio
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto font-light px-4">
              Implementamos tecnología de IA que potencia cada aspecto de tu operación empresarial.
            </p>
          </div>

          {/* Service Cards Container */}
          <div className="space-y-20 sm:space-y-24 md:space-y-32">
            {services.map((service) => (
              <div key={service.id} className="space-y-6 sm:space-y-8">
                {/* Card Heading with Icon */}
                <div className="flex items-start sm:items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-xl bg-[#0a1128] border border-primary/40 flex items-center justify-center flex-shrink-0">
                    {service.icon}
                  </div>
                  <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-primary leading-tight">
                    {service.title}
                  </h2>
                </div>

              {/* Main Card */}
              <div className="text-card-foreground flex flex-col gap-6 border p-6 sm:p-8 md:p-10 lg:p-14 bg-card/40 backdrop-blur-sm border-border/50 rounded-2xl sm:rounded-[2.5rem] shadow-lg transition-all hover:bg-card/50 hover:border-primary/30">
                <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed mb-6 sm:mb-8 md:mb-10 font-light">
                  {service.description}
                </p>

                <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-6 sm:mb-8 text-foreground">
                  {service.benefitTitle}
                </h3>

                <ul className="space-y-3 sm:space-y-4 md:space-y-5">
                  {service.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3 sm:gap-4">
                      <CircleCheckBig className="w-5 h-5 sm:w-6 sm:h-6 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                        {benefit}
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
};

export default MainServices;