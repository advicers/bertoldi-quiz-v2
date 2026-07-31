"use client";

import { useState, useEffect, useRef } from "react";

// ─── TYPES ────────────────────────────────────────────────────────────────────
type Step = 0 | 1 | 2 | 3 | 4 | 5 | 6;

interface FormData {
  nombre: string;
  ciudad: string;
  whatsapp: string;
  instagram: string;
  tiktok: string;
  youtube: string;
  comoLlegaste: string;
  tipoContenido: string[];
  vozEnOff: string;
  editaVideos: string;
  subtitulos: string;
  trabajoMarcas: string;
  marcasPrevias: string;
  linksVideos: string;
  ideaVideo: string;
  estiloVisual: string[];
  espacioGrabacion: string;
  modalidadTrabajo: string;
  tiempoEntrega: string;
  porQueQuieres: string;
  honeypot: string;
}

// ─── CONSTANTS ────────────────────────────────────────────────────────────────
const TOTAL_STEPS = 5;

const TIPO_CONTENIDO_OPTIONS = [
  "Rutinas de cabello", "Tutoriales de peinado", "Reviews de productos",
  "Transformaciones / antes y después", "Lifestyle / cotidiano",
  "Moda y belleza", "Maternidad / familia", "Humor", "Otro"
];

const COMO_LLEGO_OPTIONS = [
  "Me lo recomendaron", "Vi un anuncio", "Buscando productos profesionales",
  "Vi a otro creador/a", "Vi una influencer", "Ya conocía Bertoldi",
  "Compré y me gustó", "Otro"
];

const ESTILO_VISUAL_OPTIONS = [
  "Minimalista", "Cálido / hogareño", "Moderno", "Descontracturado",
  "Estético / aspiracional", "Real y cotidiano", "Ultra pulido", "Otro"
];

const MODALIDAD_OPTIONS = ["Solo canje", "Solo pago fijo", "Canje + pago"];
const TIEMPO_OPTIONS = ["3 a 5 días", "5 a 7 días", "7 a 10 días", "Más de 10 días"];

// ─── HELPERS ──────────────────────────────────────────────────────────────────
function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

// ─── COMPONENTS ───────────────────────────────────────────────────────────────

function GoldDot() {
  return (
    <span className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--gold)] mb-0.5 mr-1" />
  );
}

function ProgressBar({ step, total }: { step: number; total: number }) {
  const pct = Math.round(((step - 1) / total) * 100);
  return (
    <div className="w-full h-px bg-[var(--muted)] relative overflow-hidden">
      <div
        className="progress-bar absolute left-0 top-0 h-full"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

function StepLabel({ step, total }: { step: number; total: number }) {
  return (
    <div className="flex items-center justify-between mb-3">
      <span
        className="text-[10px] tracking-[0.25em] uppercase"
        style={{ color: "var(--gold)", fontFamily: "var(--font-dm)" }}
      >
        Paso {step} de {total}
      </span>
      <span
        className="text-[10px] tracking-widest uppercase text-[#555]"
        style={{ fontFamily: "var(--font-dm)" }}
      >
        {Math.round(((step - 1) / total) * 100)}% completado
      </span>
    </div>
  );
}

function TextField({
  label, name, value, onChange, required, placeholder, type = "text"
}: {
  label: string; name: string; value: string;
  onChange: (v: string) => void; required?: boolean;
  placeholder?: string; type?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        className="text-xs tracking-[0.15em] uppercase text-[#888]"
        style={{ fontFamily: "var(--font-dm)" }}
      >
        {label} {required && <span style={{ color: "var(--gold)" }}>*</span>}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="bg-transparent border border-[rgba(201,168,76,0.2)] rounded-none px-4 py-3 text-sm text-[var(--cream)] placeholder-[#444] outline-none transition-all duration-300 focus:border-[var(--gold)] focus:bg-[rgba(201,168,76,0.04)]"
        style={{ fontFamily: "var(--font-dm)" }}
      />
    </div>
  );
}

function TextArea({
  label, name, value, onChange, required, placeholder, rows = 4
}: {
  label: string; name: string; value: string;
  onChange: (v: string) => void; required?: boolean;
  placeholder?: string; rows?: number;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        className="text-xs tracking-[0.15em] uppercase text-[#888]"
        style={{ fontFamily: "var(--font-dm)" }}
      >
        {label} {required && <span style={{ color: "var(--gold)" }}>*</span>}
      </label>
      <textarea
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        rows={rows}
        className="bg-transparent border border-[rgba(201,168,76,0.2)] rounded-none px-4 py-3 text-sm text-[var(--cream)] placeholder-[#444] outline-none transition-all duration-300 focus:border-[var(--gold)] focus:bg-[rgba(201,168,76,0.04)] resize-none"
        style={{ fontFamily: "var(--font-dm)" }}
      />
    </div>
  );
}

function OptionChip({
  label, selected, onClick
}: {
  label: string; selected: boolean; onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "option-card px-4 py-2.5 text-sm transition-all duration-200 text-left",
        selected && "selected"
      )}
      style={{
        fontFamily: "var(--font-dm)",
        color: selected ? "var(--gold)" : "#999",
        fontSize: "13px",
      }}
    >
      <span className="flex items-center gap-2">
        <span
          className={cn(
            "inline-flex items-center justify-center w-4 h-4 border flex-shrink-0 transition-all duration-200",
            selected
              ? "border-[var(--gold)] bg-[var(--gold)]"
              : "border-[#444]"
          )}
          style={{ borderRadius: "2px" }}
        >
          {selected && (
            <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
              <path d="M1 4L3.5 6.5L9 1" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </span>
        {label}
      </span>
    </button>
  );
}

function RadioOption({
  label, selected, onClick
}: {
  label: string; selected: boolean; onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn("option-card px-4 py-3 text-sm text-left", selected && "selected")}
      style={{
        fontFamily: "var(--font-dm)",
        color: selected ? "var(--gold)" : "#999",
        fontSize: "13px",
      }}
    >
      <span className="flex items-center gap-2.5">
        <span
          className={cn(
            "inline-flex items-center justify-center w-4 h-4 border rounded-full flex-shrink-0 transition-all duration-200",
            selected ? "border-[var(--gold)]" : "border-[#444]"
          )}
        >
          {selected && (
            <span className="w-2 h-2 rounded-full bg-[var(--gold)] block" />
          )}
        </span>
        {label}
      </span>
    </button>
  );
}

function YesNo({
  label, value, onChange, name
}: {
  label: string; value: string; onChange: (v: string) => void; name: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <span
        className="text-xs tracking-[0.15em] uppercase text-[#888]"
        style={{ fontFamily: "var(--font-dm)" }}
      >
        {label}
      </span>
      <div className="flex gap-2">
        {["Sí", "No"].map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className={cn(
              "flex-1 py-2.5 text-sm border transition-all duration-200",
              value === opt
                ? "border-[var(--gold)] bg-[rgba(201,168,76,0.1)] text-[var(--gold)]"
                : "border-[rgba(201,168,76,0.15)] text-[#666] hover:border-[rgba(201,168,76,0.4)] hover:text-[#aaa]"
            )}
            style={{ fontFamily: "var(--font-dm)", fontSize: "13px" }}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── LANDING PAGE ─────────────────────────────────────────────────────────────
function Landing({ onStart }: { onStart: () => void }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  return (
    <div className="min-h-screen flex flex-col radial-bg" style={{ fontFamily: "var(--font-dm)" }}>
      {/* Header line */}
      <div className="w-full h-px bg-[var(--border)]" />

      <div className="flex-1 flex flex-col items-center justify-center px-6 py-20 text-center">
        {/* Logo area */}
        <div
          className="transition-all duration-1000"
          style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)" }}
        >
          {/* Brand eyebrow */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="w-12 h-px bg-[var(--gold)] opacity-60" />
            <span className="text-[10px] tracking-[0.4em] uppercase text-[var(--gold)]">Bertoldi</span>
            <div className="w-12 h-px bg-[var(--gold)] opacity-60" />
          </div>

          {/* Main headline */}
          <h1
            className="text-5xl sm:text-6xl md:text-7xl font-bold leading-none mb-2"
            style={{ fontFamily: "var(--font-playfair)", letterSpacing: "-0.02em" }}
          >
            <span className="text-[var(--cream)]">Creators</span>
            <br />
            <span className="gold-shimmer">Club</span>
          </h1>

          <p
            className="mt-8 text-base text-[#777] max-w-md mx-auto leading-relaxed"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(10px)",
              transition: "all 1s ease 0.4s",
            }}
          >
            ¿Sos de las que muestran su rutina de cabello y la gente pregunta
            qué usás? Entonces queremos conocerte.
          </p>

          <p
            className="mt-4 text-sm text-[#555] max-w-sm mx-auto leading-relaxed"
            style={{
              opacity: visible ? 1 : 0,
              transition: "all 1s ease 0.6s",
            }}
          >
            Estamos armando una red de creadores UGC para campañas, lanzamientos
            y contenidos de producto en el mundo del cuidado capilar profesional.
          </p>

          {/* Details */}
          <div
            className="mt-10 flex items-center justify-center gap-6 text-xs text-[#555]"
            style={{
              opacity: visible ? 1 : 0,
              transition: "all 1s ease 0.8s",
            }}
          >
            <span className="flex items-center gap-1.5">
              <GoldDot />
              ~4 minutos
            </span>
            <span className="w-px h-3 bg-[#333]" />
            <span className="flex items-center gap-1.5">
              <GoldDot />
              5 secciones
            </span>
            <span className="w-px h-3 bg-[#333]" />
            <span className="flex items-center gap-1.5">
              <GoldDot />
              Solo 3 campos obligatorios
            </span>
          </div>

          {/* CTA */}
          <div
            className="mt-12"
            style={{
              opacity: visible ? 1 : 0,
              transition: "all 1s ease 1s",
            }}
          >
            <button
              onClick={onStart}
              className="btn-primary px-10 py-4 text-xs tracking-[0.2em] uppercase"
              style={{ fontFamily: "var(--font-dm)" }}
            >
              Quiero postularme →
            </button>
          </div>

          {/* Bottom note */}
          <p
            className="mt-6 text-[11px] text-[#444]"
            style={{
              opacity: visible ? 1 : 0,
              transition: "all 1s ease 1.2s",
            }}
          >
            Revisamos todas las postulaciones. Si hay match con una campaña activa, te contactamos.
          </p>
        </div>
      </div>

      {/* Decorative bottom */}
      <div className="w-full h-px bg-[var(--border)]" />
      <div className="py-4 text-center text-[10px] text-[#333] tracking-widest uppercase">
        Bertoldi — Profesionales del cuidado capilar
      </div>
    </div>
  );
}

// ─── STEP WRAPPER ─────────────────────────────────────────────────────────────
function StepWrapper({
  step, title, subtitle, children, onNext, onBack, canNext, isLast = false
}: {
  step: number; title: string; subtitle?: string; children: React.ReactNode;
  onNext: () => void; onBack: () => void; canNext: boolean; isLast?: boolean;
}) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTimeout(() => setVisible(true), 50);
    ref.current?.scrollTo({ top: 0, behavior: "smooth" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [step]);

  return (
    <div
      ref={ref}
      className="min-h-screen flex flex-col"
      style={{ fontFamily: "var(--font-dm)" }}
    >
      {/* Top bar */}
      <div className="sticky top-0 z-10 bg-[rgba(10,10,10,0.95)] backdrop-blur-md border-b border-[var(--border)] px-6 py-4">
        <div className="max-w-xl mx-auto">
          <StepLabel step={step} total={TOTAL_STEPS} />
          <ProgressBar step={step} total={TOTAL_STEPS} />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col justify-center px-6 py-12">
        <div
          className="max-w-xl mx-auto w-full"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(16px)",
            transition: "all 0.5s cubic-bezier(0.4,0,0.2,1)",
          }}
        >
          {/* Step number */}
          <div className="flex items-center gap-3 mb-6">
            <span
              className="text-[10px] tracking-[0.3em] uppercase"
              style={{ color: "var(--gold)", fontFamily: "var(--font-dm)" }}
            >
              0{step}
            </span>
            <div className="flex-1 h-px bg-[var(--border)]" />
          </div>

          {/* Title */}
          <h2
            className="text-3xl sm:text-4xl font-bold text-[var(--cream)] mb-2 leading-tight"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            {title}
          </h2>
          {subtitle && (
            <p className="text-sm text-[#555] mb-8 leading-relaxed">{subtitle}</p>
          )}

          {/* Fields */}
          <div className="flex flex-col gap-5 mt-8">
            {children}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-12 pt-8 border-t border-[var(--border)]">
            <button
              type="button"
              onClick={onBack}
              className="text-xs text-[#555] tracking-widest uppercase hover:text-[#888] transition-colors flex items-center gap-2"
              style={{ fontFamily: "var(--font-dm)" }}
            >
              ← Volver
            </button>

            <button
              type="button"
              onClick={onNext}
              disabled={!canNext}
              className={cn(
                "btn-primary px-8 py-3 text-xs tracking-[0.2em] uppercase",
                !canNext && "opacity-30 cursor-not-allowed"
              )}
              style={{ fontFamily: "var(--font-dm)" }}
            >
              {isLast ? "Enviar postulación →" : "Continuar →"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── SUCCESS SCREEN ───────────────────────────────────────────────────────────
function Success() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center radial-bg">
      <div
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(20px)",
          transition: "all 0.8s cubic-bezier(0.4,0,0.2,1)",
        }}
      >
        {/* Icon */}
        <div className="relative inline-flex items-center justify-center mb-8">
          <div className="absolute w-20 h-20 rounded-full border border-[var(--gold)] opacity-20 animate-ping" style={{ animationDuration: "2s" }} />
          <div className="w-16 h-16 rounded-full border border-[var(--gold)] flex items-center justify-center">
            <svg width="24" height="20" viewBox="0 0 24 20" fill="none">
              <path d="M2 10L8.5 16.5L22 2" stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="w-8 h-px bg-[var(--gold)] opacity-60" />
          <span className="text-[10px] tracking-[0.4em] uppercase text-[var(--gold)]">Postulación recibida</span>
          <div className="w-8 h-px bg-[var(--gold)] opacity-60" />
        </div>

        <h1
          className="text-4xl sm:text-5xl font-bold text-[var(--cream)] mb-4 leading-tight"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          ¡Gracias por
          <br />
          <span className="gold-shimmer">postularte!</span>
        </h1>

        <p className="text-sm text-[#666] max-w-sm mx-auto mt-4 leading-relaxed">
          Revisamos todas las postulaciones con atención. Si hay match con alguna campaña activa, te contactamos directamente por WhatsApp.
        </p>

        <div className="mt-10 result-card px-8 py-6 max-w-sm mx-auto">
          <p className="text-xs text-[#555] mb-2 tracking-widest uppercase" style={{ fontFamily: "var(--font-dm)" }}>Mientras tanto</p>
          <p className="text-sm text-[#888]">
            Seguinos en{" "}
            <a
              href="https://instagram.com/bertoldi.ok"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--gold)] hover:underline"
            >
              @bertoldi.ok
            </a>{" "}
            para estar al tanto de lanzamientos y campañas.
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
const INITIAL_FORM: FormData = {
  nombre: "", ciudad: "", whatsapp: "", instagram: "", tiktok: "", youtube: "",
  comoLlegaste: "", tipoContenido: [], vozEnOff: "", editaVideos: "",
  subtitulos: "", trabajoMarcas: "", marcasPrevias: "", linksVideos: "",
  ideaVideo: "", estiloVisual: [], espacioGrabacion: "", modalidadTrabajo: "",
  tiempoEntrega: "", porQueQuieres: "", honeypot: "",
};

export default function BertoldiCreatorsClub() {
  const [step, setStep] = useState<Step>(0);
  const [form, setForm] = useState<FormData>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const update = (field: keyof FormData) => (val: string) =>
    setForm((f) => ({ ...f, [field]: val }));

  const toggleMulti = (field: "tipoContenido" | "estiloVisual", val: string) =>
    setForm((f) => {
      const arr = f[field] as string[];
      return {
        ...f,
        [field]: arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val],
      };
    });

  const goNext = () => {
    if (step < 5) setStep((s) => (s + 1) as Step);
    else handleSubmit();
  };

  const goBack = () => {
    if (step === 1) setStep(0);
    else if (step > 0) setStep((s) => (s - 1) as Step);
  };

  const handleSubmit = async () => {
    if (form.honeypot) return; // bot check
    // Here: send to your backend / Formspree / etc.
    console.log("Form submitted:", form);
    setSubmitted(true);
  };

  const canGoNext: Record<number, boolean> = {
    1: !!(form.nombre && form.ciudad && form.whatsapp),
    2: true,
    3: true,
    4: !!(form.modalidadTrabajo && form.tiempoEntrega),
    5: !!form.porQueQuieres,
  };

  if (submitted) return <Success />;

  // Landing
  if (step === 0) return <Landing onStart={() => setStep(1)} />;

  // STEP 1 — Datos básicos
  if (step === 1)
    return (
      <StepWrapper
        step={1} title="Datos básicos"
        subtitle="Solo para poder contactarte si hay match."
        onNext={goNext} onBack={goBack}
        canNext={canGoNext[1]}
      >
        <TextField label="Nombre y apellido" name="nombre" value={form.nombre} onChange={update("nombre")} required placeholder="Tu nombre completo" />
        <TextField label="Ciudad donde vivís" name="ciudad" value={form.ciudad} onChange={update("ciudad")} required placeholder="Ej: Córdoba, Buenos Aires..." />
        <TextField label="WhatsApp" name="whatsapp" value={form.whatsapp} onChange={update("whatsapp")} required placeholder="+54 9 351..." type="tel" />
        <TextField label="Instagram" name="instagram" value={form.instagram} onChange={update("instagram")} placeholder="@tuusuario" />
        <TextField label="TikTok" name="tiktok" value={form.tiktok} onChange={update("tiktok")} placeholder="@tuusuario" />
        <TextField label="YouTube (opcional)" name="youtube" value={form.youtube} onChange={update("youtube")} placeholder="tu canal" />

        <div className="flex flex-col gap-2">
          <span className="text-xs tracking-[0.15em] uppercase text-[#888]">¿Cómo llegaste a Bertoldi?</span>
          <div className="grid grid-cols-2 gap-2">
            {COMO_LLEGO_OPTIONS.map((opt) => (
              <RadioOption key={opt} label={opt} selected={form.comoLlegaste === opt} onClick={() => update("comoLlegaste")(opt)} />
            ))}
          </div>
        </div>

        {/* Honeypot — hidden */}
        <input
          type="text" name="_trap" value={form.honeypot}
          onChange={(e) => update("honeypot")(e.target.value)}
          className="hidden" tabIndex={-1} aria-hidden="true" autoComplete="off"
        />
      </StepWrapper>
    );

  // STEP 2 — Tu mundo como creador/a
  if (step === 2)
    return (
      <StepWrapper
        step={2} title="Tu mundo como creador/a"
        subtitle="Contanos cómo es tu forma de crear. No buscamos perfectos, buscamos auténticos."
        onNext={goNext} onBack={goBack}
        canNext={canGoNext[2]}
      >
        <div className="flex flex-col gap-2">
          <span className="text-xs tracking-[0.15em] uppercase text-[#888]">
            ¿Qué tipo de contenido hacés?
            <span className="ml-2 text-[#444] normal-case tracking-normal">Podés elegir más de una.</span>
          </span>
          <div className="grid grid-cols-2 gap-2">
            {TIPO_CONTENIDO_OPTIONS.map((opt) => (
              <OptionChip key={opt} label={opt} selected={form.tipoContenido.includes(opt)} onClick={() => toggleMulti("tipoContenido", opt)} />
            ))}
          </div>
        </div>

        <YesNo label="¿Podés grabar voz en off?" value={form.vozEnOff} onChange={update("vozEnOff")} name="vozEnOff" />
        <YesNo label="¿Editás tus propios videos?" value={form.editaVideos} onChange={update("editaVideos")} name="editaVideos" />
        <YesNo label="¿Podés entregar videos con subtítulos?" value={form.subtitulos} onChange={update("subtitulos")} name="subtitulos" />
        <YesNo label="¿Ya trabajaste creando contenido para marcas?" value={form.trabajoMarcas} onChange={update("trabajoMarcas")} name="trabajoMarcas" />

        {form.trabajoMarcas === "Sí" && (
          <TextField label="¿Para qué marcas?" name="marcasPrevias" value={form.marcasPrevias} onChange={update("marcasPrevias")} placeholder="Ej: L'Oréal, Dove, marca local..." />
        )}

        <TextArea
          label="Links a 2 o 3 videos tuyos"
          name="linksVideos" value={form.linksVideos} onChange={update("linksVideos")}
          placeholder="Pegá los links acá (Instagram, TikTok, YouTube...). Que sientas que representan tu estilo."
          rows={3}
        />
      </StepWrapper>
    );

  // STEP 3 — La parte creativa
  if (step === 3)
    return (
      <StepWrapper
        step={3} title="La parte importante"
        subtitle="Acá es donde se nota si esto es para vos."
        onNext={goNext} onBack={goBack}
        canNext={canGoNext[3]}
      >
        <TextArea
          label="Si tuvieras un producto Bertoldi en tus manos, ¿qué video harías?"
          name="ideaVideo" value={form.ideaVideo} onChange={update("ideaVideo")}
          placeholder="Pensalo como si ya lo tuvieras en casa. ¿Qué mostrarías? ¿Cómo lo contarías? ¿Qué haría que alguien diga: 'necesito esto para mi cabello'?"
          rows={5}
          required
        />

        <div className="flex flex-col gap-2">
          <span className="text-xs tracking-[0.15em] uppercase text-[#888]">
            ¿Cómo describirías tu estilo visual?
            <span className="ml-2 text-[#444] normal-case tracking-normal">Podés elegir más de una.</span>
          </span>
          <div className="grid grid-cols-2 gap-2">
            {ESTILO_VISUAL_OPTIONS.map((opt) => (
              <OptionChip key={opt} label={opt} selected={form.estiloVisual.includes(opt)} onClick={() => toggleMulti("estiloVisual", opt)} />
            ))}
          </div>
        </div>

        <YesNo
          label="¿Tenés un espacio donde puedas grabar contenido con buena luz?"
          value={form.espacioGrabacion} onChange={update("espacioGrabacion")} name="espacioGrabacion"
        />
      </StepWrapper>
    );

  // STEP 4 — Condiciones
  if (step === 4)
    return (
      <StepWrapper
        step={4} title="Condiciones de colaboración"
        subtitle="Para entender cómo trabajar juntos desde el inicio."
        onNext={goNext} onBack={goBack}
        canNext={canGoNext[4]}
      >
        <div className="flex flex-col gap-2">
          <span className="text-xs tracking-[0.15em] uppercase text-[#888]">
            ¿Trabajás por canje, pago fijo o ambas? <span style={{ color: "var(--gold)" }}>*</span>
          </span>
          <div className="flex flex-col gap-2">
            {MODALIDAD_OPTIONS.map((opt) => (
              <RadioOption key={opt} label={opt} selected={form.modalidadTrabajo === opt} onClick={() => update("modalidadTrabajo")(opt)} />
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-xs tracking-[0.15em] uppercase text-[#888]">
            ¿Cuánto tiempo necesitás para entregar el contenido desde que recibís el producto? <span style={{ color: "var(--gold)" }}>*</span>
          </span>
          <div className="grid grid-cols-2 gap-2">
            {TIEMPO_OPTIONS.map((opt) => (
              <RadioOption key={opt} label={opt} selected={form.tiempoEntrega === opt} onClick={() => update("tiempoEntrega")(opt)} />
            ))}
          </div>
        </div>
      </StepWrapper>
    );

  // STEP 5 — Por qué Bertoldi
  if (step === 5)
    return (
      <StepWrapper
        step={5} title="Última y no menos importante"
        subtitle="Esta es la que más leemos."
        onNext={goNext} onBack={goBack}
        canNext={canGoNext[5]}
        isLast
      >
        <TextArea
          label="¿Por qué te gustaría crear contenido para Bertoldi?"
          name="porQueQuieres" value={form.porQueQuieres} onChange={update("porQueQuieres")}
          placeholder="Contanos qué te conecta con la marca, con el mundo del cuidado capilar profesional, o con la forma en que Bertoldi muestra sus productos. No hay respuesta correcta, queremos leer tu voz."
          rows={6}
          required
        />

        <div className="result-card p-5 mt-2">
          <p className="text-xs text-[#666] leading-relaxed">
            <span className="text-[var(--gold)]">→</span> Revisamos todas las postulaciones personalmente. Si hay match con una campaña activa, te contactamos por WhatsApp con una propuesta concreta.
          </p>
        </div>
      </StepWrapper>
    );

  return null;
}
