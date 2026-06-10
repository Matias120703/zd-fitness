"use client";

import { motion } from "framer-motion";

const WA_URL =
  "https://wa.me/595985498522?text=Hola%20Danny%2C%20vi%20tu%20p%C3%A1gina%20web%20y%20me%20gustar%C3%ADa%20recibir%20informaci%C3%B3n%20sobre%20tus%20planes%20de%20entrenamiento.";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[#050505]" />

      {/* Radial gold glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(212,175,55,0.08) 0%, transparent 70%)",
        }}
      />

      {/* Grid lines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Decorative circles */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{ border: "1px solid rgba(212,175,55,0.05)" }}
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full pointer-events-none"
        style={{ border: "1px solid rgba(212,175,55,0.03)" }}
      />

      {/* Content — shifted up 80px from center */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-5xl mx-auto px-6 text-center -translate-y-10"
      >
        {/* Brand name */}
        <motion.div variants={itemVariants} className="mb-6">
          <h1 className="text-7xl sm:text-8xl md:text-9xl font-black tracking-tight leading-none">
            <span className="text-gradient-gold">ZD</span>
            <span className="text-white"> FITNESS</span>
          </h1>
        </motion.div>

        {/* Main headline */}
        <motion.h2
          variants={itemVariants}
          className="text-2xl sm:text-3xl md:text-4xl font-bold text-white/90 leading-tight mb-6 max-w-3xl mx-auto"
        >
          Transformá tu físico con un{" "}
          <span className="text-gradient-gold">sistema de entrenamiento</span>{" "}
          profesional.
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="text-base sm:text-lg text-white/50 mb-10 max-w-xl mx-auto leading-relaxed"
        >
          Entrenamiento personalizado, seguimiento profesional y resultados reales.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary relative z-[1] px-8 py-4 rounded-full text-base font-bold overflow-hidden w-full sm:w-auto text-center"
          >
            <span className="relative z-10">Solicitar asesoría personalizada</span>
          </a>
          <button
            onClick={() => {
              const el = document.querySelector("#servicios");
              if (el) {
                const top = el.getBoundingClientRect().top + window.scrollY - 80;
                window.scrollTo({ top, behavior: "smooth" });
              }
            }}
            className="btn-ghost px-8 py-4 rounded-full text-base w-full sm:w-auto"
          >
            Ver programas
          </button>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          variants={itemVariants}
          className="mt-16 flex flex-wrap justify-center gap-8 sm:gap-12"
        >
          {[
            { value: "+250", label: "Alumnos" },
            { value: "10", label: "Países" },
            { value: "+10", label: "Años de exp." },
            { value: "+100", label: "Transformaciones" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl sm:text-3xl font-black text-gradient-gold">
                {stat.value}
              </p>
              <p className="text-xs text-white/40 font-medium tracking-widest uppercase mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
