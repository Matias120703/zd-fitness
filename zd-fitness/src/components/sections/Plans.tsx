"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Check, Zap } from "lucide-react";

const WA_URL =
  "https://wa.me/595985498522?text=Hola%20Danny%2C%20vi%20tu%20p%C3%A1gina%20web%20y%20me%20gustar%C3%ADa%20recibir%20informaci%C3%B3n%20sobre%20tus%20planes%20de%20entrenamiento.";

const plans = [
  {
    id: "start",
    name: "START",
    tagline: "Para comenzar tu transformación",
    featured: false,
    priceLocal: "Gs 375.000",
    priceUSD: "USD 60",
    period: "/ mes",
    features: [
      "Rutina de entrenamiento personalizada",
      "Plan nutricional básico",
      "Seguimiento semanal",
      "Soporte por WhatsApp",
      "Acceso a plataforma ZD FITNESS",
    ],
  },
  {
    id: "ejecutivo",
    name: "EJECUTIVO",
    tagline: "Para resultados consistentes",
    featured: false,
    priceLocal: "Gs 600.000",
    priceUSD: "USD 100",
    period: "/ mes",
    features: [
      "Todo lo del plan Start",
      "Nutrición avanzada + ajustes periódicos",
      "Seguimiento 2 veces por semana",
      "Corrección técnica en video",
      "Prioridad de respuesta",
      "Análisis de progreso mensual",
    ],
  },
  {
    id: "premium",
    name: "PREMIUM",
    tagline: "Máximo nivel, resultados garantizados",
    featured: true,
    priceLocal: null,
    priceUSD: "USD 450",
    period: "/ 3 meses",
    badge: "Inversión única",
    features: [
      "Todo lo del plan Ejecutivo",
      "Seguimiento diario personalizado",
      "Acceso directo a Danny",
      "Preparación para competencia IFBB",
      "Plan de suplementación completo",
      "Sesión de estrategia mensual",
      "Acceso prioritario a plataforma",
    ],
  },
];

export default function Plans() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="planes" className="section-padding relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 50%, rgba(212,175,55,0.05) 0%, transparent 65%)",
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
            Inversión en vos
          </p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight mb-4">
            Elige Tu <span className="text-gradient-gold">Plan</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Planes con seguimiento profesional de Danny. Sin contratos ni cargos
            automáticos.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className={`relative flex flex-col rounded-3xl p-7 transition-all duration-300 ${
                plan.featured
                  ? "glass-card-gold border-gold/35 scale-[1.03] shadow-[0_0_60px_rgba(212,175,55,0.18)]"
                  : "glass-card hover:border-white/15"
              }`}
            >
              {plan.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase bg-gold text-[#050505]">
                    <Zap size={10} />
                    Más popular
                  </span>
                </div>
              )}

              {/* Plan name */}
              <div className="mb-5">
                <p className="text-xs font-semibold tracking-widest uppercase text-white/35 mb-1">
                  Plan
                </p>
                <h3
                  className={`text-2xl font-black tracking-tight ${
                    plan.featured ? "text-gradient-gold" : "text-white"
                  }`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`text-sm font-medium mt-1 ${
                    plan.featured ? "text-gold/65" : "text-white/40"
                  }`}
                >
                  {plan.tagline}
                </p>
              </div>

              {/* Divider */}
              <div
                className={`h-px mb-5 ${
                  plan.featured ? "bg-gold/20" : "bg-white/8"
                }`}
              />

              {/* Price block */}
              <div className="mb-6">
                {plan.badge && (
                  <span className="inline-block text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full bg-gold/15 text-gold border border-gold/20 mb-3">
                    {plan.badge}
                  </span>
                )}

                {/* USD price (always shown) */}
                <div className="flex items-baseline gap-1.5 mb-1.5">
                  <span className="text-3xl sm:text-4xl font-black text-gradient-gold">
                    {plan.priceUSD}
                  </span>
                  <span className="text-sm text-white/40 font-medium">{plan.period}</span>
                </div>

                {/* Local price (only for Start and Ejecutivo) */}
                {plan.priceLocal && (
                  <p className="text-sm text-white/40 font-medium">
                    o{" "}
                    <span className="text-white/60 font-semibold">{plan.priceLocal}</span>
                    {" "}{plan.period}
                  </p>
                )}
              </div>

              {/* Features */}
              <ul className="flex flex-col gap-2.5 flex-1 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div
                      className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        plan.featured ? "bg-gold/20" : "bg-white/8"
                      }`}
                    >
                      <Check
                        size={10}
                        className={plan.featured ? "text-gold" : "text-white/50"}
                      />
                    </div>
                    <span className="text-sm text-white/70">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`text-center py-3.5 px-6 rounded-full text-sm font-bold transition-all duration-300 ${
                  plan.featured
                    ? "btn-primary relative z-[1] overflow-hidden"
                    : "btn-ghost"
                }`}
              >
                <span className={plan.featured ? "relative z-10" : undefined}>
                  Solicitar información
                </span>
              </a>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-10 text-center text-xs text-white/25"
        >
          Los precios pueden ajustarse según el objetivo y la duración del plan.
          Consultá disponibilidad directamente con Danny.
        </motion.p>
      </div>
    </section>
  );
}
