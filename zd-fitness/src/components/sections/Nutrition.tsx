"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { CheckCircle2, Scale, Camera, FileText, Pill, BookOpen, Smartphone, Ruler, ClipboardList } from "lucide-react";

const WA_URL =
  "https://wa.me/595985498522?text=Hola%20Danny%2C%20vi%20tu%20p%C3%A1gina%20web%20y%20me%20gustar%C3%ADa%20recibir%20informaci%C3%B3n%20sobre%20la%20Consultor%C3%ADa%20Nutricional.";

const services = [
  { icon: Ruler, label: "Medidas de circunferencias" },
  { icon: Scale, label: "Evaluación de peso corporal" },
  { icon: ClipboardList, label: "Anamnesis completa" },
  { icon: Camera, label: "Registro fotográfico" },
  { icon: FileText, label: "Plan nutricional personalizado" },
  { icon: Pill, label: "Protocolo de suplementación" },
  { icon: BookOpen, label: "Recetario personalizado" },
  { icon: Smartphone, label: "Seguimiento online continuo" },
];

export default function Nutrition() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="nutricion" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-[#080808]" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 100% 50%, rgba(212,175,55,0.06) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-7xl mx-auto relative" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-3">
            Servicio especializado
          </p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight mb-4">
            Consultoría{" "}
            <span className="text-gradient-gold">Nutricional</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Un análisis profesional completo y un plan diseñado exclusivamente
            para tu cuerpo, objetivos y estilo de vida.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-center">
          {/* Services list — takes 3 cols */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" as const }}
            className="lg:col-span-3"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {services.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 16 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{
                      duration: 0.4,
                      delay: 0.15 + i * 0.06,
                      ease: "easeOut" as const,
                    }}
                    className="flex items-center gap-3 glass-card rounded-xl px-4 py-3.5 group hover:border-gold/25 transition-all duration-300"
                  >
                    <div className="w-8 h-8 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/20 transition-colors">
                      <Icon size={15} className="text-gold" />
                    </div>
                    <span className="text-sm font-medium text-white/80 group-hover:text-white transition-colors">
                      {item.label}
                    </span>
                    <CheckCircle2 size={14} className="text-gold/60 ml-auto flex-shrink-0" />
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Price card — takes 2 cols */}
          <motion.div
            initial={{ opacity: 0, x: 24, scale: 0.97 }}
            animate={isInView ? { opacity: 1, x: 0, scale: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" as const }}
            className="lg:col-span-2"
          >
            <div className="relative rounded-3xl overflow-hidden">
              {/* Glow */}
              <div
                className="absolute inset-0 blur-2xl opacity-30 rounded-3xl"
                style={{ background: "linear-gradient(135deg, #D4AF37, #B8941F)" }}
              />

              <div className="relative glass-card-gold rounded-3xl p-8 border-gold/30">
                <p className="text-xs font-bold tracking-widest uppercase text-gold/70 mb-5">
                  Inversión única
                </p>

                {/* Price PYG */}
                <div className="mb-2">
                  <p className="text-white/40 text-xs font-medium mb-1">Precio en Guaraníes</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-sm font-bold text-white/50">Gs</span>
                    <span className="text-4xl sm:text-5xl font-black text-gradient-gold">
                      375.000
                    </span>
                  </div>
                </div>

                {/* Divider */}
                <div className="flex items-center gap-3 my-4">
                  <div className="flex-1 h-px bg-white/10" />
                  <span className="text-xs text-white/30 font-medium">ó</span>
                  <div className="flex-1 h-px bg-white/10" />
                </div>

                {/* Price USD */}
                <div className="mb-7">
                  <p className="text-white/40 text-xs font-medium mb-1">Precio en dólares</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-sm font-bold text-white/50">USD</span>
                    <span className="text-4xl sm:text-5xl font-black text-gradient-gold">
                      60
                    </span>
                  </div>
                </div>

                {/* CTA */}
                <a
                  href={WA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center btn-primary relative z-[1] px-6 py-4 rounded-2xl text-sm font-bold overflow-hidden w-full"
                >
                  <span className="relative z-10">Solicitar Consultoría →</span>
                </a>

                <p className="mt-4 text-center text-xs text-white/30">
                  Consulta inicial sin compromiso
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
