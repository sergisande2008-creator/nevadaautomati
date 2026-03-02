import React from "react";
import {
  Calculator,
  Calendar,
  FileText,
  Inbox,
  Mail,
  Instagram,
  Phone,
  Globe,
  Monitor,
  LayoutDashboard,
} from "lucide-react";

const items = [
  { icon: Calculator,       text: "Chatbot generador de presupuestos automatizado" },
  { icon: Calendar,         text: "Chatbots para agendar y calificar citas automáticamente" },
  { icon: FileText,         text: "Chatbots que generan facturas de manera automática" },
  { icon: Inbox,            text: "Flujo automatizado para organizar y clasificar facturas" },
  { icon: Mail,             text: "Automatización inteligente de correos entrantes en Gmail" },
  { icon: Instagram,        text: "Automatización de mensajes directos en Instagram" },
  { icon: Phone,            text: "Agentes telefónicos para agendar y calificar prospectos" },
  { icon: Globe,            text: "Chatbots personalizados para tu sitio web" },
  { icon: Monitor,          text: "Páginas web profesionales a medida para tu negocio" },
  { icon: LayoutDashboard,  text: "CRM personalizados para gestionar clientes y ventas" },
];

export default function PortfolioGrid() {
  return (
    <section id="portafolio" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-transparent">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="section-label mb-4">PORTAFOLIO</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#f8fafc] mb-4">
            Nuestro Portafolio de{" "}
            <span className="bg-gradient-to-r from-[#00a3e0] to-[#38bdf8] bg-clip-text text-transparent">
              Servicios
            </span>
          </h2>
          <p className="text-base text-[#64748b] max-w-xl mx-auto font-light">
            Soluciones listas para implementar en 48 horas en cualquier sector.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 max-w-5xl mx-auto">
          {items.map(({ icon: Icon, text }, i) => (
            <div
              key={i}
              className="group flex items-center gap-4 p-5 sm:p-6 rounded-2xl bg-[#0a1128]/50 border border-[#1e293b] hover:border-[#00a3e0]/30 hover:bg-[#0a1128]/80 transition-all duration-300 fade-up"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-[#00a3e0]/8 border border-[#00a3e0]/15 flex items-center justify-center group-hover:bg-[#00a3e0]/15 group-hover:border-[#00a3e0]/30 transition-all duration-300">
                <Icon className="w-5 h-5 text-[#00a3e0]" strokeWidth={1.5} />
              </div>
              <span className="text-sm sm:text-base text-[#94a3b8] font-medium leading-snug group-hover:text-[#f8fafc] transition-colors duration-300">
                {text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
