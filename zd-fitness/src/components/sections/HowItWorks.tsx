"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ClipboardList, Target, Map, Rocket } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Completás tu evaluación",
    description:
      "Respondés un formulario detallado sobre tu historial, objetivos, disponibilidad y estilo de vida. Sin esto no hay plan efectivo.",
  },
  {
    number: "02",
    icon: Target,
    title: "Analizamos tu objetivo",
    description:
      "Danny analiza tu perfil en detalle y define la estrategia más efectiva para llevarte de donde estás a donde querés llegar.",
  },
  {
    number: "03",
    icon: Map,
    title: "Diseñamos tu plan",
    description:
      "Recibís tu programa 100% personalizado: rutinas, plan nutricional y protocolo de seguimiento adaptados a vos.",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Comenzás tu transformación",
    description:
      "Empezás a entrenar con soporte constante. Ajustes periódicos, análisis de progreso y motivación en cada paso del camino.",
  },
];

export default function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="como-funciona" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#080808]" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 100%, rgba(212,175,55,0.05) 0%, transparent 60%)",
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
            El proceso
          </p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight mb-4">
            Cómo{" "}
            <span className="text-gradient-gold">Funciona</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Un proceso simple, directo y efectivo para llevar tu físico al
            siguiente nivel.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.15, ease: "easeOut" }}
                  className="relative"
                >
                  {/* Step number + icon */}
                  <div className="flex lg:flex-col lg:items-start items-center gap-4 mb-5">
                    <div className="relative flex-shrink-0">
                      <div className="w-14 h-14 rounded-2xl glass-card-gold border-gold/20 flex items-center justify-center group">
                        <Icon size={22} className="text-gold" />
                      </div>
                      {/* Connector dot (desktop) */}
                      <div className="hidden lg:block absolute -bottom-[28px] left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-gold border-2 border-[#080808]" />
                    </div>
                    <span className="text-5xl font-black text-gold/10 lg:mt-4">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2 lg:mt-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-white/50 leading-relaxed">
                    {step.description}
                  </p>

                  {/* Mobile connector */}
                  {i < steps.length - 1 && (
                    <div className="lg:hidden absolute -bottom-4 left-7 w-px h-8 bg-gradient-to-b from-gold/30 to-transparent" />
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
