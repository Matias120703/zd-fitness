"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Lock } from "lucide-react";

function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

const WA_URL =
  "https://wa.me/595985498522?text=Hola%20Danny%2C%20vi%20tu%20p%C3%A1gina%20web%20y%20me%20gustar%C3%ADa%20recibir%20informaci%C3%B3n%20sobre%20tus%20planes%20de%20entrenamiento.";

const placeholders = [
  { label: "Transformación masculina", weeks: "12 semanas" },
  { label: "Definición y pérdida de grasa", weeks: "16 semanas" },
  { label: "Ganancia muscular", weeks: "20 semanas" },
  { label: "Transformación femenina", weeks: "12 semanas" },
  { label: "Preparación atlética", weeks: "24 semanas" },
  { label: "Recomposición corporal", weeks: "18 semanas" },
];

export default function Results() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="resultados" className="section-padding relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(212,175,55,0.04) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-7xl mx-auto relative" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-3">
            Resultados reales
          </p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight mb-4">
            Transformaciones{" "}
            <span className="text-gradient-gold">Reales</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Más de 100 transformaciones documentadas. Estos son los resultados
            de personas reales con el método ZD FITNESS.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {placeholders.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative aspect-[3/4] rounded-2xl overflow-hidden glass-card group cursor-default"
            >
              {/* Gradient background */}
              <div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(135deg,
                    hsl(${40 + i * 15}, 30%, 8%) 0%,
                    hsl(${40 + i * 15}, 15%, 5%) 100%
                  )`,
                }}
              />

              {/* Lock overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gold/10 border border-gold/20 flex items-center justify-center">
                  <Lock size={18} className="text-gold/60" />
                </div>
                <div className="text-center px-4">
                  <p className="text-xs font-bold text-white/40 tracking-widest uppercase">
                    Antes / Después
                  </p>
                </div>
              </div>

              {/* Bottom info */}
              <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-xs font-semibold text-white/80">{item.label}</p>
                <p className="text-xs text-gold/70 mt-0.5">{item.weeks}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="https://instagram.com/danny_dz10"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost flex items-center gap-2.5 px-6 py-3.5 rounded-full text-sm font-semibold"
          >
            <InstagramIcon size={16} />
            Ver más en Instagram
          </a>
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary relative z-[1] flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-bold overflow-hidden"
          >
            <span className="relative z-10">Empezar mi transformación</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
