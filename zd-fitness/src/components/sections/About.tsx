"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  GraduationCap,
  Award,
  Users,
  Clock,
  TrendingUp,
  CheckCircle2,
  Building2,
  Dumbbell,
  BookOpen,
} from "lucide-react";

const WA_URL =
  "https://wa.me/595985498522?text=Hola%20Danny%2C%20vi%20tu%20p%C3%A1gina%20web%20y%20me%20gustar%C3%ADa%20recibir%20informaci%C3%B3n%20sobre%20tus%20planes%20de%20entrenamiento.";

function useCounter(end: number, duration = 2000, started: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!started) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [started, end, duration]);
  return count;
}

const metrics = [
  { icon: Users, end: 200, prefix: "+", suffix: "", label: "Alumnos" },
  { icon: Clock, end: 10, prefix: "+", suffix: " años", label: "De experiencia" },
  { icon: TrendingUp, end: 100, prefix: "+", suffix: "", label: "Transformaciones reales" },
];

const academic = [
  { text: "Lic. en Fisioterapia y Kinesiología" },
  { text: "Posgrado en Didáctica Universitaria" },
  { text: "Diplomado en Evaluación de Tesis" },
];

const certifications = [
  { text: "Personal Trainer (BOPE)" },
  { text: "Cinesiología y Biomecánica (BOPE)" },
  { text: "Entrenador Avanzado IFBB" },
  { text: "Entrenador Internacional Joe Weider Olympia" },
  { text: "ISAK II" },
];

const experience = [
  {
    year: "2014",
    role: "Fisioterapeuta",
    org: "Club 3 de Febrero",
    icon: Building2,
  },
  {
    year: "2014",
    role: "Fundador y Director",
    org: "DZ Fitness Club",
    icon: Dumbbell,
  },
  {
    year: "Actual",
    role: "Docente Universitario",
    org: "Universidad Privada del Este",
    icon: BookOpen,
  },
  {
    year: "2018",
    role: "Preparador de Atletas",
    org: "Competencias IFBB & Federadas",
    icon: Award,
  },
  {
    year: "2021",
    role: "Docente",
    org: "Instituto Técnico Superior Invictus",
    icon: GraduationCap,
  },
  {
    year: "Hoy",
    role: "+200 Alumnos",
    org: "Transformaciones y acompañamiento profesional",
    icon: Users,
  },
];

function MetricCard({
  metric,
  started,
  delay,
}: {
  metric: (typeof metrics)[0];
  started: boolean;
  delay: number;
}) {
  const count = useCounter(metric.end, 2000, started);
  const Icon = metric.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={started ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay, ease: "easeOut" as const }}
      className="glass-card rounded-xl px-4 py-3.5 flex items-center gap-4 group hover:border-gold/30 transition-all duration-300"
    >
      <div className="w-9 h-9 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/20 transition-colors">
        <Icon size={17} className="text-gold" />
      </div>
      <div>
        <p className="text-2xl font-black text-gradient-gold leading-none">
          {metric.prefix}{count}{metric.suffix}
        </p>
        <p className="text-xs text-white/50 font-medium mt-1 leading-tight">{metric.label}</p>
      </div>
    </motion.div>
  );
}

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="sobre-danny" className="section-padding bg-[#050505] relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 0% 50%, rgba(212,175,55,0.04) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-7xl mx-auto relative" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-3">
            Quién es Danny
          </p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight">
            Lic. Daniel{" "}
            <span className="text-gradient-gold">Domínguez</span>
          </h2>
        </motion.div>

        {/* Top grid: stats left · photo right */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14 mb-14 items-stretch">
          {/* Left (2 cols): bio + compact stats */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" as const }}
            className="lg:col-span-2 flex flex-col justify-center gap-6"
          >
            <div>
              <p className="text-white/75 text-base leading-relaxed mb-3">
                Licenciado en Fisioterapia y Kinesiología, Danny Domínguez es fundador de{" "}
                <span className="text-white font-semibold">DZ Fitness Club</span> (2014) y una
                de las referencias más sólidas del fitness de alto rendimiento en Paraguay.
              </p>
              <p className="text-white/60 text-base leading-relaxed">
                Su formación académica universitaria y certificaciones internacionales lo
                posicionan como un referente del entrenamiento personalizado de alto nivel.
              </p>
            </div>

            {/* Compact vertical stats */}
            <div className="flex flex-col gap-3">
              {metrics.map((metric, i) => (
                <MetricCard
                  key={metric.label}
                  metric={metric}
                  started={isInView}
                  delay={0.2 + i * 0.1}
                />
              ))}
            </div>
          </motion.div>

          {/* Right (3 cols): large portrait photo */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" as const }}
            className="lg:col-span-3"
          >
            {/* Photo placeholder — replace inner content with <Image> when photo is available */}
            <div className="relative rounded-3xl overflow-hidden glass-card flex items-center justify-center min-h-[420px] lg:min-h-[520px] h-full">
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(160deg, rgba(212,175,55,0.1) 0%, rgba(5,5,5,0.9) 100%)",
                }}
              />
              {/* Gold accent lines */}
              <div className="absolute top-0 left-0 w-24 h-px bg-gradient-to-r from-gold/50 to-transparent" />
              <div className="absolute top-0 left-0 w-px h-24 bg-gradient-to-b from-gold/50 to-transparent" />
              <div className="absolute bottom-0 right-0 w-24 h-px bg-gradient-to-l from-gold/30 to-transparent" />
              <div className="absolute bottom-0 right-0 w-px h-24 bg-gradient-to-t from-gold/30 to-transparent" />

              <div className="relative z-10 text-center px-8">
                <div className="w-28 h-28 rounded-full bg-gold/20 border-2 border-gold/40 mx-auto mb-5 flex items-center justify-center">
                  <span className="text-5xl font-black text-gradient-gold">DD</span>
                </div>
                <p className="text-white/40 text-sm font-medium">
                  Foto profesional próximamente
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Credentials + Experience */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Formación y Certificaciones */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" as const }}
          >
            {/* Academic */}
            <div className="mb-8">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-7 h-7 rounded-lg bg-gold/15 flex items-center justify-center">
                  <GraduationCap size={14} className="text-gold" />
                </div>
                <p className="text-xs font-bold tracking-widest uppercase text-gold">
                  Formación Académica
                </p>
              </div>
              <ul className="flex flex-col gap-2.5">
                {academic.map((item) => (
                  <li
                    key={item.text}
                    className="flex items-start gap-3 glass-card rounded-xl px-4 py-3"
                  >
                    <CheckCircle2 size={15} className="text-gold mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-white/80 font-medium">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Certifications */}
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-7 h-7 rounded-lg bg-gold/15 flex items-center justify-center">
                  <Award size={14} className="text-gold" />
                </div>
                <p className="text-xs font-bold tracking-widest uppercase text-gold">
                  Certificaciones Internacionales
                </p>
              </div>
              <ul className="flex flex-col gap-2.5">
                {certifications.map((item) => (
                  <li
                    key={item.text}
                    className="flex items-start gap-3 glass-card rounded-xl px-4 py-3"
                  >
                    <CheckCircle2 size={15} className="text-gold mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-white/80 font-medium">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Experience Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" as const }}
          >
            <div className="flex items-center gap-2.5 mb-6">
              <div className="w-7 h-7 rounded-lg bg-gold/15 flex items-center justify-center">
                <Clock size={14} className="text-gold" />
              </div>
              <p className="text-xs font-bold tracking-widest uppercase text-gold">
                Trayectoria Profesional
              </p>
            </div>

            <div className="relative pl-6">
              {/* Timeline line */}
              <div className="absolute left-0 top-2 bottom-2 w-px bg-gradient-to-b from-gold/40 via-gold/20 to-transparent" />

              <div className="flex flex-col gap-5">
                {experience.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={`${item.year}-${item.role}`}
                      initial={{ opacity: 0, x: 16 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{
                        duration: 0.4,
                        delay: 0.4 + i * 0.08,
                        ease: "easeOut" as const,
                      }}
                      className="relative"
                    >
                      {/* Timeline dot */}
                      <div className="absolute -left-[28px] top-3 w-5 h-5 rounded-full bg-[#050505] border border-gold/40 flex items-center justify-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                      </div>

                      <div className="glass-card rounded-2xl px-4 py-3.5 group hover:border-gold/25 transition-all duration-300">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <p className="text-sm font-bold text-white leading-tight">{item.role}</p>
                          <span className="text-[10px] font-bold text-gold bg-gold/10 px-2 py-0.5 rounded-full whitespace-nowrap flex-shrink-0">
                            {item.year}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Icon size={12} className="text-white/30 flex-shrink-0" />
                          <p className="text-xs text-white/50">{item.org}</p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Quote + CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 glass-card-gold rounded-3xl p-7 sm:p-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
        >
          <div>
            <p className="text-lg font-medium text-white/90 leading-relaxed italic max-w-xl">
              &ldquo;Combino ciencia del ejercicio, biomecánica clínica y metodología
              internacional para llevar a cada alumno a resultados que antes creía
              imposibles.&rdquo;
            </p>
            <p className="mt-3 text-gold text-sm font-semibold">
              — Lic. Danny Domínguez · ZD FITNESS
            </p>
          </div>
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary relative z-[1] px-7 py-3.5 rounded-full text-sm font-bold overflow-hidden whitespace-nowrap flex-shrink-0"
          >
            <span className="relative z-10">Trabajar con Danny →</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
