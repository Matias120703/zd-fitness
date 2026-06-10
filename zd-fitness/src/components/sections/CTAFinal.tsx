"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MessageCircle } from "lucide-react";

const WA_URL =
  "https://wa.me/595985498522?text=Hola%20Danny%2C%20vi%20tu%20p%C3%A1gina%20web%20y%20me%20gustar%C3%ADa%20recibir%20informaci%C3%B3n%20sobre%20tus%20planes%20de%20entrenamiento.";

export default function CTAFinal() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="contacto"
      className="relative py-28 sm:py-36 px-6 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[#050505]" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(212,175,55,0.1) 0%, transparent 65%)",
        }}
      />

      {/* Decorative top line */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      <div className="max-w-4xl mx-auto relative text-center" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-6">
            El momento es ahora
          </p>

          <h2 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[1.05] mb-6">
            Tu mejor versión{" "}
            <span className="text-gradient-gold">empieza hoy.</span>
          </h2>

          <p className="text-lg sm:text-xl text-white/50 mb-10 max-w-xl mx-auto leading-relaxed">
            Más de 10 años ayudando personas a conseguir resultados reales.
            No lo dejes para después.
          </p>

          <motion.a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-3 btn-primary relative z-[1] px-10 py-5 rounded-full text-base font-black overflow-hidden"
          >
            <MessageCircle size={20} className="relative z-10" />
            <span className="relative z-10">Hablar con Danny ahora</span>
          </motion.a>

          <p className="mt-6 text-xs text-white/25 font-medium">
            Respuesta en menos de 24 horas · Sin compromiso
          </p>
        </motion.div>

        {/* Bottom social proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-6 sm:gap-10"
        >
          {[
            { n: "+200", l: "Alumnos" },
            { n: "+100", l: "Transformaciones" },
            { n: "+10", l: "Años" },
            { n: "100%", l: "Personalizado" },
          ].map((stat) => (
            <div key={stat.l} className="text-center">
              <p className="text-2xl font-black text-gradient-gold">{stat.n}</p>
              <p className="text-xs text-white/30 uppercase tracking-widest font-medium mt-1">
                {stat.l}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
