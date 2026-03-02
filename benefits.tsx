"use client";
import React, { useEffect, useRef, useState } from "react";

/* ─── Line Chart Upward ──────────────────────────────────── */
function ConversionChart() {
  const [animated, setAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setAnimated(true); },
      { threshold: 0.2 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  // SVG line chart points (upward trend)
  const W = 240, H = 100;
  const points = [
    { x: 0,   y: 82 },
    { x: 48,  y: 70 },
    { x: 96,  y: 55 },
    { x: 144, y: 35 },
    { x: 192, y: 18 },
    { x: 240, y: 5  },
  ];

  const polyline = points.map(p => `${p.x},${p.y}`).join(" ");
  const area = `${points.map(p => `${p.x},${p.y}`).join(" ")} ${W},${H} 0,${H}`;

  return (
    <div ref={ref} className="w-full">
      <div className="relative w-full" style={{ height: 110 }}>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full"
          style={{ height: 100, overflow: "visible" }}
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00a3e0" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#00a3e0" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#0369a1" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            {/* mask for draw-on animation */}
            <mask id="drawMask">
              <rect
                x="0" y="0" width={W} height={H}
                fill="white"
                style={{
                  transformOrigin: "left center",
                  clipPath: animated ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)",
                  transition: animated ? "clip-path 1.8s cubic-bezier(0.16,1,0.3,1)" : "none",
                }}
              />
            </mask>
          </defs>

          {/* Grid lines */}
          {[25, 50, 75].map(y => (
            <line key={y} x1="0" y1={y} x2={W} y2={y}
              stroke="rgba(0,163,224,0.08)" strokeWidth="1" strokeDasharray="4,4" />
          ))}

          {/* Area fill */}
          <polygon
            points={area}
            fill="url(#chartGrad)"
            style={{
              opacity: animated ? 1 : 0,
              transition: "opacity 0.5s ease 0.3s",
            }}
          />

          {/* Animated line */}
          <polyline
            points={polyline}
            fill="none"
            stroke="url(#lineGrad)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#glow)"
            style={{
              strokeDasharray: 600,
              strokeDashoffset: animated ? 0 : 600,
              transition: animated ? "stroke-dashoffset 1.8s cubic-bezier(0.16,1,0.3,1)" : "none",
            }}
          />

          {/* Dots on each point */}
          {points.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r="3.5"
              fill="#020617" stroke="#00a3e0" strokeWidth="2"
              filter="url(#glow)"
              style={{
                opacity: animated ? 1 : 0,
                transition: `opacity 0.3s ease ${0.3 + i * 0.25}s`,
              }}
            />
          ))}

          {/* Moving dot at the end */}
          {animated && (
            <circle cx={points[points.length - 1].x} cy={points[points.length - 1].y} r="5"
              fill="#38bdf8"
              style={{ animation: "pulsePoint 1.5s ease-in-out infinite" }}
            />
          )}
        </svg>

        {/* Labels */}
        <div className="flex justify-between mt-1 px-0.5">
          {["Ene","Feb","Mar","Abr","May","Jun"].map(l => (
            <span key={l} className="text-[9px] text-[#334155] font-medium">{l}</span>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between mt-3">
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-[#38bdf8]" style={{ animation: "pulsePoint 1.5s ease-in-out infinite" }} />
          <span className="text-[10px] text-[#38bdf8] font-semibold">Con IA</span>
        </div>
        <span className="text-[11px] font-bold text-[#00a3e0]">+300% conversión</span>
      </div>

      <style jsx>{`
        @keyframes pulsePoint {
          0%, 100% { r: 5; opacity: 1; }
          50% { r: 8; opacity: 0.6; }
        }
      `}</style>
    </div>
  );
}

/* ─── Single-hand spinning clock ────────────────────────── */
function SpinningClock() {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative" style={{ width: 130, height: 130 }}>
        {/* Outer glow */}
        <div className="absolute inset-0 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(0,163,224,0.18) 0%, transparent 70%)", animation: "glowPulse 3s ease-in-out infinite" }} />

        <svg width="130" height="130" className="relative z-10">
          {/* Outer ring */}
          <circle cx="65" cy="65" r="60" fill="rgba(0,10,30,0.6)"
            stroke="rgba(0,163,224,0.25)" strokeWidth="1.5" />
          {/* Inner ring */}
          <circle cx="65" cy="65" r="52" fill="none"
            stroke="rgba(0,163,224,0.08)" strokeWidth="1" />

          {/* Hour markers */}
          {[...Array(12)].map((_, i) => {
            const angle = (i * 30 - 90) * (Math.PI / 180);
            const isMajor = i % 3 === 0;
            const r1 = isMajor ? 44 : 47;
            const r2 = 54;
            return (
              <line key={i}
                x1={65 + r1 * Math.cos(angle)} y1={65 + r1 * Math.sin(angle)}
                x2={65 + r2 * Math.cos(angle)} y2={65 + r2 * Math.sin(angle)}
                stroke={isMajor ? "#00a3e0" : "rgba(0,163,224,0.3)"}
                strokeWidth={isMajor ? 2 : 1}
              />
            );
          })}

          {/* Single spinning hand — pure CSS rotation */}
          <g style={{ transformOrigin: "65px 65px", animation: "spinHand 4s linear infinite" }}>
            {/* Long needle */}
            <line x1="65" y1="65" x2="65" y2="18"
              stroke="#00a3e0" strokeWidth="2.5" strokeLinecap="round"
              style={{ filter: "drop-shadow(0 0 4px #00a3e0)" }} />
            {/* Short tail */}
            <line x1="65" y1="65" x2="65" y2="78"
              stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" />
          </g>

          {/* Center dot */}
          <circle cx="65" cy="65" r="4" fill="#00a3e0" style={{ filter: "drop-shadow(0 0 4px #00a3e0)" }} />
          <circle cx="65" cy="65" r="2" fill="#f0f9ff" />
        </svg>
      </div>

      <div className="text-center space-y-1">
        <div className="text-xs text-[#00a3e0] font-semibold tracking-widest uppercase">Operativo 24/7</div>
        <div className="text-[10px] text-[#334155]">Sin parar, sin descanso</div>
      </div>

      <style jsx>{`
        @keyframes spinHand {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes glowPulse {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50%       { opacity: 1;   transform: scale(1.08); }
        }
      `}</style>
    </div>
  );
}

/* ─── Lead Qualification ─────────────────────────────────── */
function QualificationRadar() {
  const [animated, setAnimated] = useState(false);
  const [tick, setTick] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setAnimated(true); },
      { threshold: 0.2 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const t = setInterval(() => setTick(x => x + 1), 2000);
    return () => clearInterval(t);
  }, []);

  const leads = [
    { label: "Budget",   score: 92, color: "#00a3e0" },
    { label: "Urgencia", score: 85, color: "#38bdf8" },
    { label: "Decisor",  score: 78, color: "#7dd3fc" },
    { label: "Fit",      score: 96, color: "#00a3e0" },
  ];

  const scanning = tick % leads.length;

  return (
    <div ref={ref} className="w-full space-y-3">
      <div className="flex items-center gap-2 mb-1">
        <div className="w-2 h-2 rounded-full bg-green-400"
          style={{ animation: "ping 1.5s cubic-bezier(0,0,0.2,1) infinite" }} />
        <span className="text-[10px] text-green-400 font-semibold uppercase tracking-wider">
          Analizando en tiempo real
        </span>
      </div>

      {leads.map((lead, i) => {
        const isScanning = scanning === i;
        return (
          <div key={i} className="space-y-1">
            <div className="flex justify-between items-center">
              <span className="text-[11px] text-[#94a3b8] font-medium">{lead.label}</span>
              <div className="flex items-center gap-1.5">
                {isScanning && <span className="text-[9px] text-yellow-400 animate-pulse">◉ scan</span>}
                <span className="text-[11px] font-bold tabular-nums" style={{ color: lead.color }}>
                  {animated ? lead.score : 0}%
                </span>
              </div>
            </div>
            <div className="h-1.5 rounded-full bg-[#0f172a] overflow-hidden">
              <div
                className="h-full rounded-full relative overflow-hidden"
                style={{
                  width: animated ? `${lead.score}%` : "0%",
                  background: `linear-gradient(90deg, ${lead.color}66, ${lead.color})`,
                  transition: `width 1s cubic-bezier(0.16,1,0.3,1) ${i * 150}ms`,
                  boxShadow: isScanning ? `0 0 8px ${lead.color}` : "none",
                }}
              >
                {isScanning && (
                  <div className="absolute inset-0"
                    style={{
                      background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)",
                      animation: "shimmer 1s infinite",
                    }} />
                )}
              </div>
            </div>
          </div>
        );
      })}

      <div className="mt-3 p-3 rounded-xl border border-green-500/20 bg-green-500/5 flex items-center gap-2">
        <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
          <svg className="w-3 h-3 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <div>
          <div className="text-[10px] text-green-400 font-bold">Lead calificado detectado</div>
          <div className="text-[9px] text-[#475569]">Enviando a tu equipo de ventas...</div>
        </div>
        <div className="ml-auto text-[10px] font-mono text-[#475569]">0.3s</div>
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0%   { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
        @keyframes ping {
          0%    { transform: scale(1);   opacity: 1; }
          75%, 100% { transform: scale(2); opacity: 0; }
        }
      `}</style>
    </div>
  );
}

/* ─── Main ───────────────────────────────────────────────── */
export default function Benefits() {
  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Ambient glows */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(0,163,224,0.05) 0%, transparent 70%)" }} />
      <div className="absolute top-1/2 right-1/4 translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(56,189,248,0.04) 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-14 fade-up">
          <span className="section-label mb-4">BENEFICIOS</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#f8fafc] mb-5">
            Convierte Más,{" "}
            <span className="bg-gradient-to-r from-[#00a3e0] to-[#38bdf8] bg-clip-text text-transparent">
              Trabaja Menos
            </span>
          </h2>
          <p className="text-base sm:text-lg text-[#64748b] max-w-2xl mx-auto font-light">
            Automatiza tu proceso de calificación y agendamiento para enfocarte en cerrar ventas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="group fade-up glass-card p-8 flex flex-col" style={{ transitionDelay: "0ms" }}>
            <div className="flex items-center justify-between mb-6">
              <div className="w-10 h-10 rounded-xl bg-[#00a3e0]/10 border border-[#00a3e0]/20 flex items-center justify-center">
                <svg className="w-5 h-5 text-[#00a3e0]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <span className="text-3xl font-black text-[#00a3e0]">+300%</span>
            </div>
            <h3 className="text-xl font-bold text-[#f8fafc] mb-2 group-hover:text-[#00a3e0] transition-colors">
              Más Conversiones
            </h3>
            <p className="text-sm text-[#64748b] leading-relaxed font-light mb-6">
              Respuestas instantáneas y disponibilidad 24/7 disparan la tasa de conversión.
            </p>
            <div className="mt-auto">
              <ConversionChart />
            </div>
          </div>

          {/* Card 2 */}
          <div className="group fade-up glass-card p-8 flex flex-col items-center" style={{ transitionDelay: "100ms" }}>
            <div className="flex items-center justify-between w-full mb-6">
              <div className="w-10 h-10 rounded-xl bg-[#00a3e0]/10 border border-[#00a3e0]/20 flex items-center justify-center">
                <svg className="w-5 h-5 text-[#00a3e0]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span className="text-3xl font-black text-[#00a3e0]">24/7</span>
            </div>
            <h3 className="text-xl font-bold text-[#f8fafc] mb-2 group-hover:text-[#00a3e0] transition-colors self-start">
              Disponibilidad Total
            </h3>
            <p className="text-sm text-[#64748b] leading-relaxed font-light mb-8 self-start">
              Tus agentes de IA trabajan sin descanso, cualifican leads y agendan citas a cualquier hora.
            </p>
            <div className="mt-auto">
              <SpinningClock />
            </div>
          </div>

          {/* Card 3 */}
          <div className="group fade-up glass-card p-8 flex flex-col" style={{ transitionDelay: "200ms" }}>
            <div className="flex items-center justify-between mb-6">
              <div className="w-10 h-10 rounded-xl bg-[#00a3e0]/10 border border-[#00a3e0]/20 flex items-center justify-center">
                <svg className="w-5 h-5 text-[#00a3e0]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" />
                </svg>
              </div>
              <span className="text-3xl font-black text-[#00a3e0]">100%</span>
            </div>
            <h3 className="text-xl font-bold text-[#f8fafc] mb-2 group-hover:text-[#00a3e0] transition-colors">
              Calificación Automática
            </h3>
            <p className="text-sm text-[#64748b] leading-relaxed font-light mb-6">
              Solo los leads calificados llegan a tu equipo. IA filtra por budget, urgencia y perfil.
            </p>
            <div className="mt-auto">
              <QualificationRadar />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
