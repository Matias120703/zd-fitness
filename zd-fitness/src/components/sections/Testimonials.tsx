"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    name: "Martín G.",
    role: "Alumno hace 8 meses",
    avatar: "M",
    rating: 5,
    text: "Empecé sin saber nada de entrenamiento y hoy tengo una rutina estructurada, una alimentación que entiendo y resultados que nunca imaginé. Danny no solo te da el plan, te acompaña en cada paso.",
  },
  {
    name: "Camila R.",
    role: "Alumna hace 6 meses",
    avatar: "C",
    rating: 5,
    text: "Lo que más me sorprendió fue el seguimiento personalizado. Danny ajusta el plan constantemente y siempre está disponible para consultas. En 6 meses logré lo que no logré en 3 años por mi cuenta.",
  },
  {
    name: "Federico L.",
    role: "Alumno hace 1 año",
    avatar: "F",
    rating: 5,
    text: "La combinación de entrenamiento + nutrición fue clave. Perdí 15kg y gané masa muscular al mismo tiempo. El método de Danny es real, no hay magia, pero los resultados sí llegan.",
  },
  {
    name: "Valentina M.",
    role: "Alumna hace 4 meses",
    avatar: "V",
    rating: 5,
    text: "Venía de otras experiencias con entrenadores donde me daban un plan genérico. Con Danny todo es diferente: el plan es mío, diseñado para mí, y los resultados lo demuestran.",
  },
  {
    name: "Sebastián P.",
    role: "Alumno hace 10 meses",
    avatar: "S",
    rating: 5,
    text: "Preparación atlética de alto nivel. Mejoré mis marcas en todos los movimientos y mi composición corporal cambió radicalmente. 100% recomendado para atletas serios.",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          className={i < rating ? "text-gold fill-gold" : "text-white/20"}
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const go = (dir: number) => {
    setDirection(dir);
    setCurrent(
      (prev) => (prev + dir + testimonials.length) % testimonials.length
    );
  };

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 60 : -60,
      opacity: 0,
    }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({
      x: dir > 0 ? -60 : 60,
      opacity: 0,
    }),
  };

  return (
    <section id="testimonios" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-[#060606]" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(212,175,55,0.05) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-5xl mx-auto relative" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-3">
            Testimonios
          </p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight mb-4">
            Lo Que Dicen{" "}
            <span className="text-gradient-gold">Nuestros Alumnos</span>
          </h2>
        </motion.div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative"
        >
          {/* Main card */}
          <div className="relative overflow-hidden min-h-[280px]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="glass-card-gold rounded-3xl p-8 sm:p-10 border-gold/15"
              >
                {/* Quote mark */}
                <div
                  className="text-8xl font-serif text-gold/15 leading-none mb-2 -mt-4"
                  aria-hidden="true"
                >
                  &ldquo;
                </div>

                <p className="text-lg sm:text-xl text-white/85 leading-relaxed mb-8 -mt-6">
                  {testimonials[current].text}
                </p>

                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gold/20 border border-gold/30 flex items-center justify-center">
                      <span className="text-lg font-black text-gold">
                        {testimonials[current].avatar}
                      </span>
                    </div>
                    <div>
                      <p className="font-bold text-white">{testimonials[current].name}</p>
                      <p className="text-sm text-white/40">{testimonials[current].role}</p>
                    </div>
                  </div>
                  <StarRating rating={testimonials[current].rating} />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={() => go(-1)}
              className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-white/60 hover:text-white hover:border-white/20 transition-all"
              aria-label="Anterior"
            >
              <ChevronLeft size={18} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > current ? 1 : -1);
                    setCurrent(i);
                  }}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === current ? "w-8 bg-gold" : "w-1.5 bg-white/20"
                  }`}
                  aria-label={`Ir al testimonio ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() => go(1)}
              className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-white/60 hover:text-white hover:border-white/20 transition-all"
              aria-label="Siguiente"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
