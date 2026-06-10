"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  MonitorSmartphone,
  Apple,
  BarChart3,
  ScanLine,
  Dumbbell,
} from "lucide-react";

const WA_URL =
  "https://wa.me/595985498522?text=Hola%20Danny%2C%20vi%20tu%20p%C3%A1gina%20web%20y%20me%20gustar%C3%ADa%20recibir%20informaci%C3%B3n%20sobre%20tus%20planes%20de%20entrenamiento.";

const services = [
  {
    icon: MonitorSmartphone,
    title: "Entrenamiento Online",
    description:
      "Rutinas completamente personalizadas diseñadas según tus objetivos, disponibilidad y equipamiento. Seguimiento semanal y ajustes en tiempo real.",
    highlight: true,
  },
  {
    icon: Apple,
    title: "Nutrición Personalizada",
    description:
      "Plan nutricional adaptado a tu metabolismo, objetivos y preferencias. Sin dietas genéricas: alimentación que funciona y que podés mantener.",
    highlight: false,
  },
  {
    icon: BarChart3,
    title: "Seguimiento Profesional",
    description:
      "Monitoreo continuo de tu progreso con métricas reales. Ajustes periódicos para garantizar que siempre estés avanzando hacia tu meta.",
    highlight: false,
  },
  {
    icon: ScanLine,
    title: "Corrección Técnica",
    description:
      "Análisis de tu ejecución para prevenir lesiones y maximizar resultados. Feedback en video para cada ejercicio de tu programa.",
    highlight: false,
  },
  {
    icon: Dumbbell,
    title: "Preparación Física",
    description:
      "Programas de rendimiento atlético para deportistas que buscan llevar su desempeño al siguiente nivel con metodología de élite.",
    highlight: false,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="servicios" className="section-padding relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 100% 50%, rgba(212,175,55,0.04) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-7xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-3">
            Lo que ofrezco
          </p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight mb-4">
            Mis <span className="text-gradient-gold">Servicios</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Cada servicio está diseñado para maximizar tus resultados con un
            enfoque científico y personalizado.
          </p>
        </motion.div>

        {/* Cards grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                variants={cardVariants}
                className={`group relative rounded-3xl p-7 cursor-default transition-all duration-300 ${
                  service.highlight
                    ? "glass-card-gold border-gold/20 hover:border-gold/40"
                    : "glass-card hover:border-white/15"
                } ${i === 0 ? "md:col-span-2 lg:col-span-1" : ""}`}
              >
                {service.highlight && (
                  <span className="absolute top-5 right-5 text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full bg-gold/15 text-gold border border-gold/20">
                    Popular
                  </span>
                )}

                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 transition-all duration-300 ${
                    service.highlight
                      ? "bg-gold/15 group-hover:bg-gold/25"
                      : "bg-white/5 group-hover:bg-gold/10"
                  }`}
                >
                  <Icon
                    size={22}
                    className={`transition-colors duration-300 ${
                      service.highlight
                        ? "text-gold"
                        : "text-white/60 group-hover:text-gold"
                    }`}
                  />
                </div>

                <h3 className="text-lg font-bold text-white mb-3 group-hover:text-white transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-white/50 leading-relaxed group-hover:text-white/70 transition-colors">
                  {service.description}
                </p>

                {/* Bottom arrow on hover */}
                <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-gold/0 group-hover:text-gold transition-all duration-300">
                  <span>Saber más</span>
                  <span className="translate-x-0 group-hover:translate-x-1 transition-transform duration-300">
                    →
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex btn-primary relative z-[1] px-8 py-4 rounded-full text-sm font-bold overflow-hidden"
          >
            <span className="relative z-10">Consultar disponibilidad</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
