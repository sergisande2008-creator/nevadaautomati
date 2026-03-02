"use client";

import React, { useState, useEffect } from "react";
import { Cookie } from "lucide-react";

/**
 * CookieBanner component for Nevada Automations.
 * This component handles the sticky bottom cookie consent with a dark glassmorphism theme.
 */
export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  // Show the banner with a slight delay if it hasn't been accepted yet
  useEffect(() => {
    const hasConsent = localStorage.getItem("cookieConsent");
    if (!hasConsent) {
      const timer = setTimeout(() => setIsVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookieConsent", "true");
    setIsVisible(false);
  };

  const handleDecline = () => {
    // In a real app, you might disable non-essential cookies here
    localStorage.setItem("cookieConsent", "false");
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[100] p-4 sm:p-6 md:p-8 flex justify-center pointer-events-none">
      <div 
        className="max-w-4xl w-full glass-card pointer-events-auto shadow-2xl animate-in fade-in slide-in-from-bottom-5 duration-500"
        style={{
          background: "rgba(10, 17, 40, 0.9)", // Darker glass for better contrast
          backdropFilter: "blur(16px)",
          border: "1px solid rgba(30, 41, 59, 0.8)",
          padding: "1.5rem 2rem",
          display: "flex",
          flexDirection: "column",
          gap: "1.5rem"
        }}
      >
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          {/* Icon Container */}
          <div className="hidden sm:flex shrink-0 w-12 h-12 rounded-full bg-primary/10 border border-primary/20 items-center justify-center">
            <Cookie className="w-6 h-6 text-primary" />
          </div>

          {/* Text Content */}
          <div className="flex-1 space-y-2">
            <h3 
              className="text-lg font-bold text-foreground"
              style={{ fontSize: "1.125rem", margin: 0 }}
            >
              Uso de Cookies
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed font-light">
              Utilizamos cookies para mejorar tu experiencia en nuestro sitio web, analizar el tráfico y personalizar el contenido. 
              Al hacer clic en &quot;Aceptar&quot;, aceptas el uso de todas las cookies. Puedes consultar más información en nuestra{" "}
              <a 
                href="/cookies" 
                className="text-primary hover:underline transition-all font-medium"
              >
                Política de Cookies
              </a>.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 w-full md:w-auto mt-2 md:mt-0">
            <button
              onClick={handleDecline}
              className="flex-1 md:flex-none px-6 py-2.5 rounded-xl text-sm font-medium border border-border hover:bg-secondary transition-colors"
              style={{
                backgroundColor: "transparent",
                color: "#94a3b8"
              }}
            >
              Rechazar
            </button>
            <button
              onClick={handleAccept}
              className="flex-1 md:flex-none px-8 py-2.5 rounded-xl text-sm font-semibold bg-primary text-primary-foreground btn-glow"
              style={{
                backgroundColor: "#00a3e0"
              }}
            >
              Aceptar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}