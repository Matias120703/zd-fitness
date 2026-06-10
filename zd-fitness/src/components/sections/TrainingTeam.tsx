"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Dumbbell } from "lucide-react";

// Team member data — replace `photo` with an import path when real images are available
const trainers = [
  { name: "Prof. Benicio Noguera", initials: "BN", specialty: "Fuerza y acondicionamiento" },
  { name: "Prof. Laura Sanabria", initials: "LS", specialty: "Fitness femenino y funcional" },
  { name: "Mario Núñez", initials: "MN", specialty: "Hipertrofia y musculación" },
  { name: "Yessica Piris", initials: "YP", specialty: "Cardio y pérdida de grasa" },
  { name: "Prof. Fernando Sánchez", initials: "FS", specialty: "Preparación atlética" },
];

/**
 * TrainerCard — to add a real photo later, replace the avatar div with:
 * <Image src={member.photo} alt={member.name} fill className="object-cover" />
 * inside the relative container that currently holds the avatar.
 */
function TrainerCard({
  member,
  delay,
  isInView,
}: {
  member: (typeof trainers)[0];
  delay: number;
  isInView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay, ease: "easeOut" as const }}
      className="glass-card rounded-3xl p-6 flex flex-col items-center text-center group hover:border-gold/30 transition-all duration-300"
    >
      {/* Photo container — replace inner content with <Image> when photo is available */}
      <div className="relative w-24 h-24 rounded-full mb-5 flex-shrink-0 overflow-hidden">
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: "linear-gradient(135deg, rgba(212,175,55,0.3) 0%, rgba(212,175,55,0.05) 100%)",
            border: "2px solid rgba(212,175,55,0.25)",
          }}
        />
        {/* Avatar initials — remove this when adding real photo */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xl font-black text-gradient-gold">{member.initials}</span>
        </div>
      </div>

      <div className="w-8 h-8 rounded-xl bg-gold/10 flex items-center justify-center mb-3 group-hover:bg-gold/20 transition-colors">
        <Dumbbell size={15} className="text-gold" />
      </div>

      <h3 className="text-base font-bold text-white mb-1.5">{member.name}</h3>
      <p className="text-xs text-white/45 leading-relaxed">{member.specialty}</p>
    </motion.div>
  );
}

export default function TrainingTeam() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="equipo-entrenadores" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-[#080808]" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 50% 100%, rgba(212,175,55,0.04) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-7xl mx-auto relative" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-3">
            Nuestro equipo
          </p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight mb-4">
            Entrenadores{" "}
            <span className="text-gradient-gold">Certificados</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Profesores y entrenadores certificados con metodología ZD FITNESS
            y experiencia en alto rendimiento.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {trainers.map((member, i) => (
            <TrainerCard
              key={member.name}
              member={member}
              delay={0.1 + i * 0.08}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
