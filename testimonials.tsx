"use client";

import React, { useEffect, useRef, useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Carlos Méndez",
    role: "CEO",
    company: "Inmobiliaria Méndez & Asociados",
    initials: "CM",
    rating: 5,
    text: "Implementamos el chatbot de calificación de leads y en el primer mes triplicamos las citas agendadas. El bot trabaja 24/7 y filtra perfectamente a los interesados reales. La mejor inversión del año.",
    result: "+320% citas agendadas",
    color: "from-[#00a3e0] to-[#0369a1]",
  },
  {
    name: "Laura Sánchez",
    role: "Directora de Marketing",
    company: "Clínica Dental Sánchez",
    initials: "LS",
    rating: 5,
    text: "Antes perdíamos clientes porque no podíamos responder fuera del horario laboral. Ahora nuestro agente de IA gestiona consultas, reservas y recordatorios sin intervención humana. Increíble.",
    result: "-70% llamadas perdidas",
    color: "from-[#0369a1] to-[#075985]",
  },
  {
    name: "Marcos Fernández",
    role: "Fundador",
    company: "EcomTech Solutions",
    initials: "MF",
    rating: 5,
    text: "La automatización de los DMs de Instagram nos cambió el juego. Pasamos de responder manualmente 200 mensajes diarios a tener todo automatizado. El equipo de Nevada fue excepcional.",
    result: "200+ mensajes/día automatizados",
    color: "from-[#0284c7] to-[#0369a1]",
  },
  {
    name: "Patricia Ruiz",
    role: "Gerente de Operaciones",
    company: "Consultoría HR Pro",
    initials: "PR",
    rating: 5,
    text: "El flujo de clasificación de facturas y correos nos ahorró más de 20 horas semanales de trabajo administrativo. La integración fue perfecta y en 48 horas estaba funcionando.",
    result: "20h/semana ahorradas",
    color: "from-[#00a3e0] to-[#38bdf8]",
  },
  {
    name: "Javier Torres",
    role: "Director Comercial",
    company: "AutoLux España",
    initials: "JT",
    rating: 5,
    text: "Nuestro bot generador de presupuestos transformó el proceso de ventas. Los clientes reciben su presupuesto en segundos y nosotros solo intervenimos cuando hay un lead listo para cerrar.",
    result: "+85% tasa de cierre",
    color: "from-[#0369a1] to-[#00a3e0]",
  },
  {
    name: "Ana García",
    role: "Propietaria",
    company: "Centro de Estética AnaG",
    initials: "AG",
    rating: 5,
    text: "No me imaginaba que un negocio pequeño como el mío pudiera beneficiarse tanto de la IA. El sistema de citas automático es tan intuitivo que mis clientas lo adoran y no pierdo una sola reserva.",
    result: "0% reservas perdidas",
    color: "from-[#38bdf8] to-[#0284c7]",
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent]       = useState(0);
  const [autoPlay, setAutoPlay]     = useState(true);
  const intervalRef                  = useRef<ReturnType<typeof setInterval> | null>(null);

  const startInterval = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCurrent((p) => (p + 1) % testimonials.length);
    }, 5500);
  };

  useEffect(() => {
    if (autoPlay) startInterval();
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [autoPlay]);

  const goTo = (i: number) => {
    setCurrent(i);
    setAutoPlay(false);
    if (intervalRef.current) clearInterval(intervalRef.current);
    setTimeout(() => setAutoPlay(true), 9000);
  };
  const prev = () => goTo((current - 1 + testimonials.length) % testimonials.length);
  const next = () => goTo((current + 1) % testimonials.length);

  const t = testimonials[current];

  return (
    <section
      id="testimonios"
        className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      {/* Glows */}
      <div className="absolute top-0 left-1/3 w-[600px] h-[400px] bg-[#00a3e0]/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#0369a1]/4 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="section-label mb-4">CLIENTES SATISFECHOS</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#f8fafc] mb-5">
            Resultados Reales,{" "}
            <span className="bg-gradient-to-r from-[#00a3e0] to-[#38bdf8] bg-clip-text text-transparent">
              Empresas Reales
            </span>
          </h2>
          <p className="text-base sm:text-lg text-[#64748b] max-w-2xl mx-auto font-light">
            Más de 50 empresas ya han transformado sus operaciones con nuestras soluciones de IA.
          </p>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto mb-14">
          {[
            { val: "50+",  label: "Clientes activos" },
            { val: "4.9★", label: "Valoración media" },
            { val: "98%",  label: "Satisfacción" },
          ].map((s) => (
            <div key={s.label} className="text-center glass-card py-4 px-3">
              <div className="text-xl sm:text-2xl font-black text-[#00a3e0] tabular-nums">{s.val}</div>
              <div className="text-[10px] sm:text-xs text-[#475569] font-medium mt-1 uppercase tracking-wider">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Main featured card */}
        <div className="relative max-w-4xl mx-auto mb-6">
          <div
            key={current}
            className="glass-card p-8 sm:p-10 md:p-14"
            style={{ animation: "fadeSlideIn 0.45s cubic-bezier(0.16,1,0.3,1)" }}
          >
            <Quote className="w-10 h-10 text-[#00a3e0]/20 mb-6" />

            {/* Stars */}
            <div className="flex gap-1 mb-6">
              {[...Array(t.rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-[#00a3e0] text-[#00a3e0]" />
              ))}
            </div>

            <blockquote className="text-lg sm:text-xl md:text-2xl text-[#e2e8f0] font-light leading-relaxed mb-8 italic">
              &ldquo;{t.text}&rdquo;
            </blockquote>

            {/* Result badge */}
            <div className="inline-flex items-center gap-2 bg-[#00a3e0]/10 border border-[#00a3e0]/25 rounded-full px-4 py-2 mb-8">
              <span className="w-2 h-2 rounded-full bg-[#00a3e0] flex-shrink-0" />
              <span className="text-sm font-bold text-[#00a3e0]">{t.result}</span>
            </div>

            {/* Author */}
            <div className="flex items-center gap-4">
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-black text-sm shadow-lg flex-shrink-0`}
              >
                {t.initials}
              </div>
              <div>
                <p className="font-bold text-[#f8fafc] text-base leading-tight">{t.name}</p>
                <p className="text-sm text-[#475569] mt-0.5">
                  {t.role} ·{" "}
                  <span className="text-[#64748b]">{t.company}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Arrows */}
          <button
            onClick={prev}
            aria-label="Anterior"
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 sm:-translate-x-6 w-10 h-10 rounded-xl bg-[#0a1128] border border-[#1e293b] hover:border-[#00a3e0]/40 text-[#64748b] hover:text-[#00a3e0] flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={next}
            aria-label="Siguiente"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 sm:translate-x-6 w-10 h-10 rounded-xl bg-[#0a1128] border border-[#1e293b] hover:border-[#00a3e0]/40 text-[#64748b] hover:text-[#00a3e0] flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mb-12">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Testimonio ${i + 1}`}
              className={`rounded-full transition-all duration-300 ${
                i === current ? "w-8 h-2.5 bg-[#00a3e0]" : "w-2.5 h-2.5 bg-[#1e293b] hover:bg-[#00a3e0]/40"
              }`}
            />
          ))}
        </div>

        {/* Desktop mini grid */}
        <div className="hidden lg:grid grid-cols-3 gap-4 max-w-4xl mx-auto">
          {testimonials
            .filter((_, i) => i !== current)
            .slice(0, 3)
            .map((test) => {
              const realIdx = testimonials.findIndex((x) => x.name === test.name);
              return (
                <button
                  key={test.name}
                  onClick={() => goTo(realIdx)}
                  className="text-left glass-card p-5 hover:border-[#00a3e0]/30 transition-all duration-300 group"
                >
                  <div className="flex gap-0.5 mb-3">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-[#00a3e0] text-[#00a3e0]" />
                    ))}
                  </div>
                  <p className="text-xs text-[#475569] leading-relaxed mb-4 line-clamp-2 italic group-hover:text-[#64748b] transition-colors">
                    &ldquo;{test.text}&rdquo;
                  </p>
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-7 h-7 rounded-lg bg-gradient-to-br ${test.color} flex items-center justify-center text-white font-bold text-xs flex-shrink-0`}
                    >
                      {test.initials}
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#94a3b8]">{test.name}</p>
                      <p className="text-[10px] text-[#475569]">{test.company}</p>
                    </div>
                  </div>
                </button>
              );
            })}
        </div>
      </div>
    </section>
  );
}
