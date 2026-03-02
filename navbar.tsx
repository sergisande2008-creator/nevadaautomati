"use client";

import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { CalInit, CalButton } from "@/components/cal-modal";

export default function Navbar() {
  const [open, setOpen]       = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goHome = (e: React.MouseEvent) => {
    if (window.location.pathname === "/") {
      e.preventDefault();
      setOpen(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setOpen(false);
    }
  };

  return (
    <>
      <CalInit />
        <nav
          className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
            scrolled
              ? "bg-[#020617]/95 backdrop-blur-2xl border-b border-[#1e293b]/70 shadow-2xl shadow-black/30"
              : "bg-transparent"
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-24 md:h-32">

              {/* Logo */}
              <a href="/" onClick={goHome} className="flex-shrink-0 group">
                <div className="relative">
                  <Image
                    src="https://v3b.fal.media/files/b/tiger/qez6Lf9wm8CQAm5vABT7p.jpg"
                    alt="Nevada Automations"
                    width={320}
                    height={110}
                    className="h-16 md:h-22 w-auto object-contain transition-all duration-300 rounded-2xl md:rounded-[26px] shadow-xl border border-white/10 bg-[#0a1128] group-hover:scale-105 group-hover:border-primary/40"
                    unoptimized
                  />
                  <div className="absolute inset-0 rounded-2xl md:rounded-[26px] bg-gradient-to-tr from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </div>
            </a>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-2">
              <a
                href="/"
                onClick={goHome}
                className="text-sm font-medium px-4 py-2 text-[#94a3b8] hover:text-white transition-colors duration-200"
              >
                Inicio
              </a>
              <a
                href="/privacidad"
                className="text-sm font-medium px-4 py-2 text-[#94a3b8] hover:text-white transition-colors duration-200"
              >
                Política de Privacidad
              </a>
              <CalButton
                className="ml-2 bg-[#00a3e0] hover:bg-[#0090c5] text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-all duration-200 cursor-pointer"
                style={{ boxShadow: "0 0 18px rgba(0,163,224,0.35)" } as React.CSSProperties}
              >
                Agendar Reunión
              </CalButton>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setOpen((p) => !p)}
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl text-[#94a3b8] hover:text-white hover:bg-white/5 transition-all"
              aria-label="Abrir menú"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            open ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-[#020617]/98 backdrop-blur-2xl border-b border-[#1e293b] px-4 pb-6 pt-2 space-y-1">
            <a
              href="/"
              onClick={goHome}
              className="flex px-4 py-3 rounded-xl text-sm font-medium text-[#94a3b8] hover:text-white hover:bg-white/5 transition-all"
            >
              Inicio
            </a>
            <a
              href="/privacidad"
              className="flex px-4 py-3 rounded-xl text-sm font-medium text-[#94a3b8] hover:text-white hover:bg-white/5 transition-all"
            >
              Política de Privacidad
            </a>
            <CalButton
              className="w-full mt-2 bg-[#00a3e0] hover:bg-[#0090c5] text-white font-semibold px-5 py-3 rounded-xl text-sm transition-colors duration-200 cursor-pointer"
            >
              Agendar Reunión
            </CalButton>
          </div>
        </div>
      </nav>
    </>
  );
}
