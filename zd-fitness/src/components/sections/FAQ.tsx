"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "¿Cómo funcionan los planes de entrenamiento?",
    a: "Comenzás con una evaluación inicial donde analizamos tu perfil, objetivos, disponibilidad y nivel. A partir de ahí, Danny diseña tu plan personalizado de entrenamiento y nutrición. El seguimiento se realiza semanalmente con ajustes según tu progreso.",
  },
  {
    q: "¿Necesito experiencia previa para empezar?",
    a: "No. El método ZD FITNESS se adapta a cualquier nivel, desde principiantes hasta deportistas avanzados. Cada plan se diseña desde cero según tu punto de partida, sin importar si nunca entrenaste antes.",
  },
  {
    q: "¿El plan incluye nutrición?",
    a: "Depende del plan elegido. El plan Starter incluye una guía nutricional básica, mientras que Premium y Elite incluyen un plan nutricional completo y detallado con ajustes periódicos según tu evolución.",
  },
  {
    q: "¿Cuánto dura el seguimiento?",
    a: "El seguimiento es continuo durante todo el tiempo que estés en el programa. No hay una duración fija: permanecés hasta alcanzar tu objetivo. Se realizan revisiones y ajustes periódicos para garantizar que siempre estés progresando.",
  },
  {
    q: "¿Puedo entrenar desde casa?",
    a: "Absolutamente. Los programas se adaptan tanto a gimnasio como a entrenamiento en casa, con o sin equipamiento. Danny diseña las rutinas según los recursos que tenés disponibles.",
  },
  {
    q: "¿Cómo me comunico con Danny durante el plan?",
    a: "La comunicación es por WhatsApp. Tenés acceso directo a Danny para consultas, dudas sobre técnica, ajustes de plan y motivación. La frecuencia de comunicación varía según el plan elegido.",
  },
  {
    q: "¿En cuánto tiempo veo resultados?",
    a: "Los primeros cambios visibles suelen aparecer entre las semanas 4 y 8, dependiendo del objetivo y el punto de partida. Resultados significativos y sostenibles se logran en 3 a 6 meses de trabajo consistente.",
  },
];

function FAQItem({
  faq,
  index,
  isOpen,
  onToggle,
}: {
  faq: { q: string; a: string };
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className={`rounded-2xl transition-all duration-300 overflow-hidden ${
        isOpen
          ? "glass-card-gold border-gold/25"
          : "glass-card hover:border-white/15"
      }`}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-5 text-left group"
        aria-expanded={isOpen}
      >
        <span
          className={`text-base font-semibold transition-colors duration-200 ${
            isOpen ? "text-white" : "text-white/80 group-hover:text-white"
          }`}
        >
          {faq.q}
        </span>
        <span
          className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ml-4 transition-all duration-300 ${
            isOpen ? "bg-gold text-[#050505]" : "bg-white/8 text-white/50"
          }`}
        >
          {isOpen ? <Minus size={14} /> : <Plus size={14} />}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <p className="px-6 pb-5 text-sm text-white/60 leading-relaxed">
              {faq.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section-padding relative">
      <div className="absolute inset-0 bg-[#080808]" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 40% 50% at 0% 50%, rgba(212,175,55,0.04) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-3xl mx-auto relative" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-3">
            Respuestas
          </p>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight mb-4">
            Preguntas{" "}
            <span className="text-gradient-gold">Frecuentes</span>
          </h2>
          <p className="text-white/50 text-base">
            Todo lo que necesitás saber antes de empezar.
          </p>
        </motion.div>

        {/* Accordion */}
        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <FAQItem
              key={faq.q}
              faq={faq}
              index={i}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
