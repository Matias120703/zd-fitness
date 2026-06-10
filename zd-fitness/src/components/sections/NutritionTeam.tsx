"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Apple } from "lucide-react";

// Team member data — replace `photo` with an import path when real images are available
const nutritionists = [
  { name: "Lic. Andrea Rivas", initials: "AR", specialty: "Nutrición clínica y deportiva" },
  { name: "Lic. Carlos Ayala", initials: "CA", specialty: "Nutrición para alto rendimiento" },
  { name: "Lic. Hugo Aranda", initials: "HA", specialty: "Nutrición y composición corporal" },
  { name: "Lic. Carola Galetto", initials: "CG", specialty: "Nutrición femenina y hormonal" },
  { name: "Lic. Rocío Villamayor", initials: "RV", specialty: "Nutrición y suplementación" },
];

/**
 * TeamCard — to add a real photo later, replace the avatar div with:
 * <Image src={member.photo} alt={member.name} fill className="object-cover" />
 * inside the relative container that currently holds the avatar.
 */
function NutritionistCard({
  member,
  delay,
  isInView,
}: {
  member: (typeof nutritionists)[0];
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
      {/* Photo container — replace inner content with <Image> when photo available */}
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
        <Apple size={15} className="text-gold" />
      </div>

      <h3 className="text-base font-bold text-white mb-1.5">{member.name}</h3>
      <p className="text-xs text-white/45 leading-relaxed">{member.specialty}</p>
    </motion.div>
  );
}

export default function NutritionTeam() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="equipo-nutricion" className="section-padding relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 50% 0%, rgba(212,175,55,0.04) 0%, transparent 60%)",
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
            Equipo de{" "}
            <span className="text-gradient-gold">Nutricionistas</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Profesionales licenciados especializados en nutrición deportiva y
            composición corporal.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {nutritionists.map((member, i) => (
            <NutritionistCard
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
