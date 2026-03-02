"use client";

import React, { useState, useEffect, useRef } from "react";
import { Mail, Phone, MapPin, ChevronDown, Loader2, CheckCircle2, AlertCircle } from "lucide-react";

type FormData = {
  nombre: string;
  empresa: string;
  email: string;
  telefono: string;
  pais: string;
  interes: string;
  inversion: string;
  privacidad: boolean;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

const COUNTRIES = [
  { code: "ES", name: "España", prefix: "+34", flag: "🇪🇸" },
  { code: "MX", name: "México", prefix: "+52", flag: "🇲🇽" },
  { code: "CO", name: "Colombia", prefix: "+57", flag: "🇨🇴" },
  { code: "AR", name: "Argentina", prefix: "+54", flag: "🇦🇷" },
  { code: "CL", name: "Chile", prefix: "+56", flag: "🇨🇱" },
  { code: "PE", name: "Perú", prefix: "+51", flag: "🇵🇪" },
  { code: "EC", name: "Ecuador", prefix: "+593", flag: "🇪🇨" },
  { code: "VE", name: "Venezuela", prefix: "+58", flag: "🇻🇪" },
  { code: "UY", name: "Uruguay", prefix: "+598", flag: "🇺🇾" },
  { code: "PY", name: "Paraguay", prefix: "+595", flag: "🇵🇾" },
  { code: "BO", name: "Bolivia", prefix: "+591", flag: "🇧🇴" },
  { code: "CR", name: "Costa Rica", prefix: "+506", flag: "🇨🇷" },
  { code: "PA", name: "Panamá", prefix: "+507", flag: "🇵🇦" },
  { code: "DO", name: "Rep. Dominicana", prefix: "+1", flag: "🇩🇴" },
  { code: "GT", name: "Guatemala", prefix: "+502", flag: "🇬🇹" },
  { code: "HN", name: "Honduras", prefix: "+504", flag: "🇭🇳" },
  { code: "SV", name: "El Salvador", prefix: "+503", flag: "🇸🇻" },
  { code: "NI", name: "Nicaragua", prefix: "+505", flag: "🇳🇮" },
  { code: "US", name: "USA", prefix: "+1", flag: "🇺🇸" },
  { code: "AD", name: "Andorra", prefix: "+376", flag: "🇦🇩" },
  { code: "PT", name: "Portugal", prefix: "+351", flag: "🇵🇹" },
  { code: "FR", name: "Francia", prefix: "+33", flag: "🇫🇷" },
  { code: "IT", name: "Italia", prefix: "+39", flag: "🇮🇹" },
  { code: "DE", name: "Alemania", prefix: "+49", flag: "🇩🇪" },
  { code: "GB", name: "Reino Unido", prefix: "+44", flag: "🇬🇧" },
];

const INVESTMENT_RANGES = [
  { value: "starter", label: "Starter (1.000 - 3.000 USD)" },
  { value: "growth", label: "Growth (3.000 - 5.000 USD)" },
  { value: "premium", label: "Premium (5.000 - 10.000 USD)" },
];

const INITIAL: FormData = {
  nombre: "",
  empresa: "",
  email: "",
  telefono: "",
  pais: "ES",
  interes: "",
  inversion: "",
  privacidad: false,
};

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {};
  if (!data.nombre.trim()) errors.nombre = "El nombre es obligatorio.";
  if (!data.empresa.trim()) errors.empresa = "La empresa es obligatoria.";
  if (!data.email.trim()) {
    errors.email = "El email es obligatorio.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Introduce un email válido.";
  }
  if (!data.telefono.trim()) errors.telefono = "El teléfono es obligatorio.";
  if (!data.interes.trim()) errors.interes = "Este campo es obligatorio.";
  if (!data.inversion) errors.inversion = "Selecciona un rango de inversión.";
  if (!data.privacidad) errors.privacidad = "Debes aceptar la política de privacidad.";
  return errors;
}

const inputBase =
  "w-full bg-[#0a0f1e] border border-[#1e2a3a] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#00a3e0]/50 focus:ring-1 focus:ring-[#00a3e0]/20 transition-all placeholder:text-[#2a3a4a] text-[#e2e8f0] disabled:opacity-50";

const Field = ({
  label,
  id,
  error,
  required,
  children,
}: {
  label: string;
  id: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) => (
  <div className="space-y-2">
    <label htmlFor={id} className="text-[13px] font-medium text-[#e2e8f0] flex items-center gap-1">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    {children}
    {error && (
      <p className="flex items-center gap-1 text-xs text-red-400 font-medium">
        <AlertCircle className="w-3 h-3" /> {error}
      </p>
    )}
  </div>
);

const infoItems = [
  {
    icon: Mail,
    label: "EMAIL",
    value: "sande@infonevadaautomations.com",
    href: "mailto:sande@infonevadaautomations.com",
  },
  {
    icon: Phone,
    label: "WHATSAPP",
    value: "+34 678 116 047",
    href: "https://api.whatsapp.com/send/?phone=34678116047&text=Hola%2C+me+interesa+conocer+c%C3%B3mo+Nevada+Automations+puede+transformar+mi+empresa+con+IA&type=phone_number&app_absent=0",
  },
  {
    icon: MapPin,
    label: "UBICACIÓN",
    value: "Granollers, Barcelona",
  },
];

const expectItems = [
  "Respuesta en menos de 24 horas",
  "Te contactaremos para agendar una cita",
  "Análisis inicial sin costo",
  "Propuesta a medida",
  "Sin compromiso",
];

export default function ContactSection() {
  const [form, setForm] = useState<FormData>(INITIAL);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [showCountries, setShowCountries] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowCountries(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const set = (field: keyof FormData, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const n = { ...prev };
        delete n[field];
        return n;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setStatus("loading");
    try {
      const country = COUNTRIES.find((c) => c.code === form.pais);
      const fullPhone = country ? `${country.prefix} ${form.telefono}` : form.telefono;
      const inversionLabel = INVESTMENT_RANGES.find((r) => r.value === form.inversion)?.label || form.inversion;

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          telefonoFull: fullPhone,
          inversionLabel: inversionLabel,
          timestamp: new Date().toISOString(),
          source: window.location.href,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.details || errorData.error || "Webhook failed");
      }

      setStatus("success");
      setForm(INITIAL);
    } catch (error: any) {
      console.error("Error sending to webhook:", error);
      setErrorMessage(error.message);
      setStatus("error");
    }
  };

  return (
    <section id="contacto" className="px-4 sm:px-6 lg:px-8 py-24 md:py-32 bg-transparent relative">
      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Slogan above the form */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight">
            ¿Listo para llevar tu negocio <br className="hidden sm:block" /> 
            al <span className="text-[#00a3e0]">siguiente nivel</span>?
          </h2>
          <p className="text-[#94a3b8] text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed">
            Completa el formulario y descubre cómo la IA de Nevada Automations puede transformar tus resultados hoy mismo.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6">

          {/* ── LEFT: Form ── */}
          <div className="relative group overflow-hidden rounded-2xl bg-[#07111f] p-[2px]">
            {/* Moving Neon Line Perimeter */}
            <div 
              className="absolute inset-0 pointer-events-none z-0" 
              style={{
                maskImage: 'linear-gradient(black, black), linear-gradient(black, black)',
                maskClip: 'content-box, border-box',
                maskComposite: 'exclude',
                padding: '2px',
                borderRadius: 'inherit'
              }}
            >
                <div 
                  className="absolute w-[400px] h-[400px] bg-gradient-to-r from-transparent via-[#00a3e0] via-40% via-[#00cfff] to-transparent animate-border-beam-fast blur-[2px]" 
                  style={{
                    offsetPath: 'rect(0 auto auto 0 round 1rem)',
                  }}
                />
            </div>

            <div className="relative z-10 p-5 sm:p-8 border border-[#1a2535] rounded-2xl h-full bg-[#07111f]">
              {status === "success" ? (
                <div className="flex flex-col items-center justify-center py-20 text-center space-y-6">
                  <div className="w-20 h-20 rounded-full bg-[#00a3e0]/10 border border-[#00a3e0]/30 flex items-center justify-center">
                    <CheckCircle2 className="w-10 h-10 text-[#00a3e0]" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-white">¡Solicitud Recibida!</h3>
                    <p className="text-[#94a3b8] max-w-sm mx-auto">
                      Nos pondremos en contacto contigo en menos de 24h.
                    </p>
                  </div>
                  <button
                    onClick={() => setStatus("idle")}
                    className="text-sm font-semibold text-[#00a3e0] hover:underline"
                  >
                    Enviar otro mensaje
                  </button>
                </div>
              ) : (
                <form className="space-y-5" onSubmit={handleSubmit} noValidate>
                  <Field label="Nombre y Apellidos" id="nombre" error={errors.nombre} required>
                    <input
                      id="nombre"
                      type="text"
                      value={form.nombre}
                      onChange={(e) => set("nombre", e.target.value)}
                      placeholder="Nombre y Apellidos"
                      disabled={status === "loading"}
                      className={`${inputBase} ${errors.nombre ? "border-red-500/40" : ""}`}
                    />
                  </Field>

                  <Field label="Empresa" id="empresa" error={errors.empresa} required>
                    <input
                      id="empresa"
                      type="text"
                      value={form.empresa}
                      onChange={(e) => set("empresa", e.target.value)}
                      placeholder="Empresa"
                      disabled={status === "loading"}
                      className={`${inputBase} ${errors.empresa ? "border-red-500/40" : ""}`}
                    />
                  </Field>

                  <Field label="Email" id="email" error={errors.email} required>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => set("email", e.target.value)}
                      placeholder="Email"
                      disabled={status === "loading"}
                      className={`${inputBase} ${errors.email ? "border-red-500/40" : ""}`}
                    />
                  </Field>

                  <Field label="Teléfono con WhatsApp" id="telefono" error={errors.telefono} required>
                    <div
                      className={`flex items-center bg-[#0a0f1e] border rounded-lg focus-within:border-[#00a3e0]/50 focus-within:ring-1 focus-within:ring-[#00a3e0]/20 transition-all ${
                        errors.telefono ? "border-red-500/40" : "border-[#1e2a3a]"
                      }`}
                    >
                      {/* Custom country dropdown */}
                      <div className="relative flex-shrink-0" ref={dropdownRef}>
                        <button
                          type="button"
                          onClick={() => setShowCountries(!showCountries)}
                          className="flex items-center gap-2 px-4 py-3 select-none hover:bg-white/5 transition-colors h-full"
                        >
                          <span className="text-xl leading-none">{COUNTRIES.find((c) => c.code === form.pais)?.flag}</span>
                          <span className="text-sm font-bold text-[#e2e8f0]">
                            {COUNTRIES.find((c) => c.code === form.pais)?.prefix}
                          </span>
                          <ChevronDown className={`w-3.5 h-3.5 text-[#3a5070] transition-transform ${showCountries ? 'rotate-180' : ''}`} />
                        </button>
                        
                        {showCountries && (
                          <div className="absolute top-full left-0 mt-2 w-[240px] max-h-[300px] overflow-y-auto bg-[#07111f] border border-[#1a2535] rounded-xl z-50 shadow-2xl py-2 custom-scrollbar animate-in fade-in slide-in-from-top-2 duration-200">
                            {COUNTRIES.map((c) => (
                              <button
                                key={c.code}
                                type="button"
                                onClick={() => {
                                  set("pais", c.code);
                                  setShowCountries(false);
                                }}
                                className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-white/5 transition-colors text-left"
                              >
                                <span className="text-xl leading-none">{c.flag}</span>
                                <span className="text-sm text-[#e2e8f0] flex-grow">{c.name}</span>
                                <span className="text-xs font-mono text-[#3a5070]">{c.prefix}</span>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>

                      <input
                        id="telefono"
                        type="tel"
                        value={form.telefono}
                        onChange={(e) => {
                          const val = e.target.value.replace(/[^\d\s-]/g, "");
                          if (val.length <= 15) set("telefono", val);
                        }}
                        disabled={status === "loading"}
                        placeholder="678 116 047"
                        autoComplete="off"
                        className="w-full !bg-transparent focus:outline-none px-4 py-3 text-sm !text-white placeholder:text-[#3a5070] rounded-r-lg"
                      />
                    </div>
                  </Field>

                  <Field label="¿En qué estás interesado/a?" id="interes" error={errors.interes} required>
                    <input
                      id="interes"
                      type="text"
                      value={form.interes}
                      onChange={(e) => set("interes", e.target.value)}
                      placeholder="Escribe en qué estás interesado/a..."
                      disabled={status === "loading"}
                      className={`${inputBase} ${errors.interes ? "border-red-500/40" : ""}`}
                    />
                  </Field>

                  <Field label="Elige tu rango de inversión" id="inversion" error={errors.inversion} required>
                    <div className="relative">
                      <select
                        id="inversion"
                        value={form.inversion}
                        onChange={(e) => set("inversion", e.target.value)}
                        disabled={status === "loading"}
                        className={`${inputBase} appearance-none cursor-pointer pr-10 ${
                          errors.inversion ? "border-red-500/40" : ""
                        } ${!form.inversion ? "text-[#2a3a4a]" : ""}`}
                      >
                        <option value="" disabled hidden>
                          Selecciona tu rango de inversión...
                        </option>
                        {INVESTMENT_RANGES.map((r) => (
                          <option key={r.value} value={r.value}>
                            {r.label}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#3a5070] pointer-events-none" />
                    </div>
                  </Field>

                  {/* Privacy */}
                  <div className="flex items-start gap-3 bg-[#0a0f1e] border border-[#1e2a3a] rounded-lg p-4">
                    <input
                      id="privacidad"
                      type="checkbox"
                      checked={form.privacidad}
                      onChange={(e) => set("privacidad", e.target.checked)}
                      className="mt-0.5 w-4 h-4 rounded border-[#1e2a3a] bg-transparent accent-[#00a3e0] cursor-pointer flex-shrink-0"
                    />
                    <div>
                      <label htmlFor="privacidad" className="text-[13px] text-[#94a3b8] cursor-pointer">
                        He leído y acepto la{" "}
                        <a href="/privacidad" className="text-[#00a3e0] font-medium hover:underline">
                          Política de Privacidad
                        </a>
                      </label>
                      {errors.privacidad && (
                        <p className="text-xs text-red-400 mt-1">{errors.privacidad}</p>
                      )}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full bg-gradient-to-r from-[#00a3e0] to-[#007fb0] hover:from-[#00b4f8] hover:to-[#00a3e0] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 text-base shadow-[0_0_20px_rgba(0,163,224,0.3)] hover:shadow-[0_0_30px_rgba(0,163,224,0.5)] hover:scale-[1.02] active:scale-[0.98]"
                  >
                    {status === "loading" ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      "Enviar Mensaje"
                    )}
                  </button>

                  {status === "error" && (
                    <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 space-y-2">
                      <p className="text-center text-red-400 text-sm font-medium">
                        {errorMessage || "Hubo un error al enviar. Inténtalo de nuevo."}
                      </p>
                      {errorMessage.includes("not registered") && (
                        <p className="text-center text-red-400/70 text-xs">
                          Nota: Asegúrate de que el workflow en n8n esté "Activo".
                        </p>
                      )}
                    </div>
                  )}
                </form>
              )}
            </div>
          </div>

          {/* ── RIGHT: Info panels ── */}
          <div className="flex flex-col gap-4">
            {/* Contact info */}
            <div className="bg-[#07111f] border border-[#1a2535] rounded-2xl p-6 space-y-5">
              {infoItems.map(({ icon: Icon, label, value, href }) => {
                const content = (
                  <div className="flex items-center gap-4 group/item">
                    <div className="w-10 h-10 rounded-xl bg-[#0e1e33] border border-[#1a2f4a] flex items-center justify-center flex-shrink-0 group-hover/item:border-[#00a3e0]/40 transition-colors">
                      <Icon className="w-4 h-4 text-[#00a3e0]" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold tracking-widest text-[#3a6080] uppercase mb-0.5">
                        {label}
                      </p>
                      <p className="text-sm font-medium text-[#e2e8f0] group-hover/item:text-[#00a3e0] transition-colors">{value}</p>
                    </div>
                  </div>
                );

                if (href) {
                  return (
                    <a 
                      key={label} 
                      href={href} 
                      target={label === "WHATSAPP" ? "_blank" : undefined}
                      rel={label === "WHATSAPP" ? "noopener noreferrer" : undefined}
                      className="block no-underline"
                    >
                      {content}
                    </a>
                  );
                }

                return <div key={label}>{content}</div>;
              })}
            </div>

            {/* What to expect */}
            <div className="bg-[#07111f] border border-[#1a2535] rounded-2xl p-6">
              <h3 className="text-base font-bold text-white mb-4">¿QUÉ ESPERAR?</h3>
              <ul className="space-y-3">
                {expectItems.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#94a3b8]">
                    <svg
                      className="w-4 h-4 text-[#00a3e0] flex-shrink-0 mt-0.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
