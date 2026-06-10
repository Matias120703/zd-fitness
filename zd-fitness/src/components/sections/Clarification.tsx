"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const items = [
  "La evaluación que realizamos es Postural y Funcional",
  "La evaluación es hecha mediante fotos en traje de baño",
  "Anamnesis significa preguntas específicas sobre vos (ej: edad, historial de entrenamiento, objetivos)",
  "Las correcciones de los ejercicios son hechas mediante filmaciones de tus ejercicios",
];

export default function Clarification() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="relative px-6 pb-16 pt-0">
      <div className="max-w-3xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="glass-card rounded-2xl px-7 py-6"
        >
          <p className="text-xs font-bold tracking-widest uppercase text-gold/70 mb-4">
            Aclaración
          </p>
          <ul className="flex flex-col gap-3">
            {items.map((item, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -12 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.05 + i * 0.07, ease: "easeOut" as const }}
                className="flex items-start gap-3 text-sm text-white/65 leading-relaxed"
              >
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gold/50 flex-shrink-0" />
                {item}
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
