"use client";

import React from "react";
import { ArrowDown, Zap } from "lucide-react";

export default function HeroSection() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-transparent"
    >
      {/* Grid lines overlay */}
      <div className="absolute inset-0 pointer-events-none flex justify-around opacity-15">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="h-full w-px bg-gradient-to-b from-transparent via-[#00a3e0]/30 to-transparent" />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-32 pb-16 md:pt-40 md:pb-24">

        {/* Badge */}
        <div className="inline-flex items-center gap-2.5 bg-[#00a3e0]/8 border border-[#00a3e0]/25 rounded-full px-5 py-2 mb-10 animate-fade-in">
          <Zap className="w-3.5 h-3.5 text-[#00a3e0]" />
          <span className="text-xs sm:text-sm text-[#00a3e0] font-semibold tracking-wider uppercase">
            Automatización con IA · Resultados Reales
          </span>
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00a3e0] opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00a3e0]" />
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] xl:text-[5rem] font-black mb-6 leading-[1.05] tracking-tight text-[#f8fafc]">
          Convierte Más Clientes{" "}
          <br className="hidden sm:block" />
          <span className="bg-gradient-to-r from-[#00a3e0] via-[#38bdf8] to-[#00a3e0] bg-[length:200%_100%] bg-clip-text text-transparent animate-[gradient_4s_ease_infinite]">
            Mientras Duermes
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl md:text-2xl text-[#94a3b8] max-w-3xl mx-auto mb-4 font-light leading-relaxed">
          Automatizamos tus ventas y atención al cliente con{" "}
          <span className="text-[#e2e8f0] font-medium">Inteligencia Artificial</span>{" "}
          para que tu negocio crezca sin parar.
        </p>
        <p className="text-sm sm:text-base text-[#475569] max-w-2xl mx-auto mb-12 font-light">
          Agentes conversacionales · Flujos inteligentes · Soluciones empresariales a medida
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => scrollTo("contacto")}
            className="group relative bg-[#00a3e0] hover:bg-[#0090c5] text-white font-bold px-9 py-4 rounded-2xl text-base sm:text-lg transition-colors duration-200 cursor-pointer"
            style={{ boxShadow: "0 0 24px rgba(0,163,224,0.45), 0 4px 24px rgba(0,163,224,0.25)" } as React.CSSProperties}
          >
            Rellenar formulario de contacto
          </button>
          <button
            onClick={() => scrollTo("portafolio")}
            className="text-[#64748b] hover:text-[#f8fafc] font-medium px-7 py-4 rounded-2xl border border-[#1e293b] hover:border-[#00a3e0]/30 transition-all duration-300 text-base sm:text-lg bg-transparent hover:bg-[#00a3e0]/5"
          >
            Ver Servicios →
          </button>
        </div>

        {/* Stats */}
        <div className="mt-18 pt-14 border-t border-[#1e293b]/60 grid grid-cols-3 gap-6 max-w-md mx-auto">
          {[
            { value: "24/7",  label: "Disponibilidad" },
            { value: "+300%", label: "Conversiones" },
            { value: "48h",   label: "Implementación" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-black text-[#00a3e0] mb-1 tabular-nums">{s.value}</div>
              <div className="text-xs text-[#475569] font-medium uppercase tracking-wider">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => scrollTo("servicios")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#00a3e0]/40 hover:text-[#00a3e0]/80 transition-colors duration-300 animate-bounce"
        aria-label="Scroll"
      >
        <ArrowDown className="w-6 h-6" />
      </button>
    </section>
  );
}
