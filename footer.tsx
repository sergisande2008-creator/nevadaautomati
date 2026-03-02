"use client";

import React from "react";
import Image from "next/image";

const WA_PATH = "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z";

export default function Footer() {
  const goHome = (e: React.MouseEvent) => {
    if (window.location.pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.location.href = "/";
    }
  };

  const scrollToContact = (e: React.MouseEvent) => {
    if (window.location.pathname === "/") {
      e.preventDefault();
      document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = "/#contacto";
    }
  };

  return (
    <footer className="relative border-t border-[#1e293b]/60">
      {/* Bottom bar — centered */}
      <div className="max-w-5xl mx-auto px-4 py-16 flex flex-col items-center gap-7">

          <a href="/" onClick={goHome}>
            <Image
              src="https://v3b.fal.media/files/b/tiger/qez6Lf9wm8CQAm5vABT7p.jpg"
              alt="Nevada Automations"
              width={240}
              height={80}
              className="h-20 w-auto object-contain rounded-2xl cursor-pointer hover:scale-105 transition-transform duration-300"
              unoptimized
            />
          </a>

        {/* Links */}
          <div className="flex items-center gap-6 text-sm flex-wrap justify-center">
            <a
              href="/"
              onClick={goHome}
              className="text-[#64748b] hover:text-[#00a3e0] transition-colors font-medium cursor-pointer"
            >
              Inicio
            </a>
            <span className="text-[#1e293b]">|</span>
            <a
              href="/privacidad"
              className="text-[#64748b] hover:text-[#00a3e0] transition-colors font-medium"
            >
              Política de Privacidad
            </a>
            <span className="text-[#1e293b]">|</span>
            <a
              href="/cookies"
              className="text-[#64748b] hover:text-[#00a3e0] transition-colors font-medium"
            >
              Política de Cookies
            </a>
          </div>

        {/* CTA */}
        <a
          href="/#contacto"
          onClick={scrollToContact}
          className="flex items-center gap-2 bg-[#00a3e0] hover:bg-[#0090c5] text-white font-bold px-8 py-3.5 rounded-2xl text-sm transition-all duration-200 cursor-pointer"
          style={{ boxShadow: "0 0 22px rgba(0,163,224,0.4)" } as React.CSSProperties}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          Contactar ahora
        </a>

        {/* Copyright */}
        <p className="text-xs text-[#334155] text-center pb-2">
          © Copyright 2026. Nevada Automations. Todos los derechos reservados.
        </p>
      </div>

      {/* Floating WhatsApp pill */}
      <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50">
        <a
          href="https://api.whatsapp.com/send/?phone=34678116047&text=Hola%2C+me+interesa+conocer+c%C3%B3mo+Nevada+Automations+puede+transformar+mi+empresa+con+IA&type=phone_number&app_absent=0"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2.5 md:gap-3 text-white pl-2.5 md:pl-3 pr-4 md:pr-5 py-2 md:py-2.5 rounded-full transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl"
          style={{
            background: "linear-gradient(135deg, #0a2540 0%, #0d3260 100%)",
            boxShadow: "0 0 0 1.5px rgba(0,163,224,0.45), 0 8px 32px rgba(0,163,224,0.3)",
          }}
        >
          <div className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-[#00a3e0] flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#00a3e0]/30">
            <svg viewBox="0 0 24 24" fill="white" className="w-4 h-4 md:w-5 md:h-5">
              <path d={WA_PATH} />
            </svg>
          </div>
          <div className="flex flex-col leading-tight md:leading-snug">
            <span className="text-[10px] md:text-[12px] font-bold text-[#00cfff] tracking-wide whitespace-nowrap">Asesoría Nevada Express</span>
            <span className="text-[8px] md:text-[10px] text-[#8bb8d4] font-light whitespace-nowrap">Transforma tu empresa con IA</span>
          </div>
        </a>
      </div>
    </footer>
  );
}
