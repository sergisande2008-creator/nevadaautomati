import React from 'react';
import { 
  Calculator, 
  Calendar, 
  FileText, 
  Inbox, 
  Mail, 
  Instagram, 
  Phone, 
  Globe 
} from 'lucide-react';

const serviceItems = [
  {
    icon: <Calculator className="w-5 h-5 sm:w-6 sm:h-6 text-white" />,
    title: "Chatbot generador de presupuestos automatizado."
  },
  {
    icon: <Calendar className="w-5 h-5 sm:w-6 sm:h-6 text-white" />,
    title: "Chatbots para agendar y calificar citas de forma automática."
  },
  {
    icon: <FileText className="w-5 h-5 sm:w-6 sm:h-6 text-white" />,
    title: "Chatbots que generan facturas de manera automática."
  },
  {
    icon: <Inbox className="w-5 h-5 sm:w-6 sm:h-6 text-white" />,
    title: "Flujo automatizado para organizar y clasificar facturas."
  },
  {
    icon: <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-white" />,
    title: "Automatización inteligente para ordenar y clasificar automáticamente los correos entrantes en Gmail."
  },
  {
    icon: <Instagram className="w-5 h-5 sm:w-6 sm:h-6 text-white" />,
    title: "Automatización de mensajes directos en Instagram."
  },
  {
    icon: <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-white" />,
    title: "Agentes telefónicos automatizados para agendar y calificar prospectos."
  },
  {
    icon: <Globe className="w-5 h-5 sm:w-6 sm:h-6 text-white" />,
    title: "Chatbots personalizados para tu sitio web."
  }
];

const ServicePortfolioCard = ({ icon, title }: { icon: React.ReactNode, title: string }) => {
  return (
    <div 
      className="group p-5 sm:p-6 bg-gradient-to-br from-[#121c3d] to-[#0a0f24] border border-[#1e2952] hover:from-[#16224d] hover:to-[#0e142e] transition-all duration-300 rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl hover:shadow-primary/10 cursor-default flex flex-col gap-6"
      style={{
        // Using specified OKLCH approximations for the gradient effect
        backgroundImage: 'linear-gradient(to bottom right, oklch(0.28 0.08 260), oklch(0.22 0.06 260))',
        borderColor: 'oklch(0.35 0.10 260)'
      }}
    >
      <div className="flex items-start gap-3 sm:gap-4">
        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-white/5 backdrop-blur-sm flex items-center justify-center flex-shrink-0 group-hover:bg-white/10 transition-colors">
          {icon}
        </div>
        <h3 className="text-sm sm:text-base md:text-lg font-semibold text-white leading-snug pt-1 sm:pt-2">
          {title}
        </h3>
      </div>
    </div>
  );
};

export default function ServicePortfolio() {
  return (
    <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0a11281a] to-[#020617]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-[#0ea5e9] to-[#0ea5e9b3] bg-clip-text text-transparent px-2">
            Nuestro Portafolio de Servicios Incluye:
          </h2>
          <div className="w-16 sm:w-20 h-1 bg-gradient-to-r from-transparent via-[#0ea5e9] to-transparent mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 max-w-6xl mx-auto">
          {serviceItems.map((item, index) => (
            <div key={index}>
              <ServicePortfolioCard icon={item.icon} title={item.title} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}