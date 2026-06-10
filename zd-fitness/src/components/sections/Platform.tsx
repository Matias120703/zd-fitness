"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Dumbbell,
  Camera,
  MessageCircle,
  BarChart3,
  Video,
  Trophy,
} from "lucide-react";

const features = [
  { icon: Dumbbell, label: "Rutinas personalizadas", desc: "Tus entrenamientos diarios" },
  { icon: BarChart3, label: "Seguimiento de progreso", desc: "Métricas en tiempo real" },
  { icon: Camera, label: "Registro de fotos", desc: "Tu evolución visual" },
  { icon: Video, label: "Biblioteca de videos", desc: "Técnica para cada ejercicio" },
  { icon: MessageCircle, label: "Chat directo con Danny", desc: "Soporte continuo" },
  { icon: Trophy, label: "Logros y metas", desc: "Celebra cada avance" },
];

export default function Platform() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="plataforma" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-[#080808]" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 60% at 100% 50%, rgba(212,175,55,0.06) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-7xl mx-auto relative" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: text + features */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase text-gold border border-gold/20 bg-gold/5 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-gold" />
              Próximamente
            </span>

            <h2 className="text-4xl sm:text-5xl font-black tracking-tight mb-4">
              Plataforma{" "}
              <span className="text-gradient-gold">Exclusiva</span>{" "}
              ZD FITNESS
            </h2>
            <p className="text-white/60 text-base leading-relaxed mb-10">
              Todos tus entrenamientos y seguimiento en una plataforma exclusiva.
              Diseñada para maximizar tu experiencia y tus resultados desde
              cualquier dispositivo.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((f, i) => {
                const Icon = f.icon;
                return (
                  <motion.div
                    key={f.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.1 + i * 0.07 }}
                    className="flex items-center gap-3 group"
                  >
                    <div className="w-9 h-9 rounded-xl bg-gold/10 border border-gold/15 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/20 transition-colors">
                      <Icon size={16} className="text-gold" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white/90">{f.label}</p>
                      <p className="text-xs text-white/40">{f.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right: App mockup */}
          <motion.div
            initial={{ opacity: 0, x: 30, scale: 0.95 }}
            animate={isInView ? { opacity: 1, x: 0, scale: 1 } : {}}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
            className="relative"
          >
            {/* Glow behind mockup */}
            <div
              className="absolute inset-0 blur-3xl opacity-20 rounded-3xl"
              style={{ background: "linear-gradient(135deg, #D4AF37, #B8941F)" }}
            />

            {/* Phone/app frame */}
            <div className="relative rounded-3xl overflow-hidden glass-card-gold border-gold/20 p-1">
              <div className="rounded-2xl overflow-hidden bg-[#0A0A0A]">
                {/* App header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-md bg-gold/20 flex items-center justify-center">
                      <span className="text-[9px] font-black text-gold">ZD</span>
                    </div>
                    <span className="text-xs font-bold text-white">ZD FITNESS App</span>
                  </div>
                  <div className="flex gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-white/10" />
                    <div className="w-2 h-2 rounded-full bg-white/10" />
                    <div className="w-2 h-2 rounded-full bg-gold/40" />
                  </div>
                </div>

                {/* Sidebar + content */}
                <div className="flex">
                  {/* Sidebar */}
                  <div className="w-28 border-r border-white/5 p-3 flex flex-col gap-1">
                    {["Rutinas", "Nutrición", "Progreso", "Fotos", "Videos", "Chat"].map(
                      (item, i) => (
                        <div
                          key={item}
                          className={`flex items-center gap-2 px-2.5 py-2 rounded-lg text-[10px] font-medium cursor-default transition-colors ${
                            i === 0
                              ? "bg-gold/15 text-gold"
                              : "text-white/40 hover:text-white/60"
                          }`}
                        >
                          <div
                            className={`w-1.5 h-1.5 rounded-full ${
                              i === 0 ? "bg-gold" : "bg-white/20"
                            }`}
                          />
                          {item}
                        </div>
                      )
                    )}
                  </div>

                  {/* Main content */}
                  <div className="flex-1 p-4">
                    <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-3">
                      Mi Progreso
                    </p>

                    {/* Mini chart */}
                    <div className="flex items-end gap-1 h-16 mb-4">
                      {[40, 55, 45, 70, 60, 80, 75, 90].map((h, i) => (
                        <div
                          key={i}
                          className="flex-1 rounded-sm"
                          style={{
                            height: `${h}%`,
                            background:
                              i === 7
                                ? "linear-gradient(to top, #D4AF37, #E8CC6A)"
                                : "rgba(255,255,255,0.08)",
                          }}
                        />
                      ))}
                    </div>

                    <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-2">
                      Esta semana
                    </p>
                    <div className="flex gap-1.5">
                      {["L", "M", "X", "J", "V", "S", "D"].map((d, i) => (
                        <div
                          key={d}
                          className={`flex-1 rounded-md py-1.5 flex items-center justify-center text-[9px] font-bold ${
                            i < 4
                              ? "bg-gold/20 text-gold"
                              : i === 4
                              ? "bg-gold/10 text-gold/50 border border-gold/20"
                              : "bg-white/5 text-white/20"
                          }`}
                        >
                          {i < 4 ? "✓" : d}
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <div>
                        <p className="text-xs font-black text-white">4/7</p>
                        <p className="text-[9px] text-white/30">Entrenamientos</p>
                      </div>
                      <div>
                        <p className="text-xs font-black text-gradient-gold">+2.1kg</p>
                        <p className="text-[9px] text-white/30">Músculo ganado</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom nav */}
                <div className="flex border-t border-white/5">
                  {[Dumbbell, BarChart3, Camera, MessageCircle].map((Icon, i) => (
                    <button
                      key={i}
                      className={`flex-1 flex items-center justify-center py-3 transition-colors ${
                        i === 0 ? "text-gold" : "text-white/20"
                      }`}
                    >
                      <Icon size={14} />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating badges */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-4 -right-4 glass-card-gold rounded-2xl px-4 py-2.5 border-gold/20"
            >
              <p className="text-[10px] font-bold text-gold">🔥 Semana 8</p>
              <p className="text-xs font-black text-white">+5.2kg músculo</p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 4, repeat: Infinity, delay: 1.5 }}
              className="absolute -bottom-4 -left-4 glass-card rounded-2xl px-4 py-2.5 border-gold/10"
            >
              <p className="text-[10px] font-bold text-white/50">Progreso global</p>
              <p className="text-xs font-black text-gradient-gold">87% completado ✓</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
