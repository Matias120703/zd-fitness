"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

const WA_URL =
  "https://wa.me/595985498522?text=Hola%20Danny%2C%20vi%20tu%20p%C3%A1gina%20web%20y%20me%20gustar%C3%ADa%20recibir%20informaci%C3%B3n%20sobre%20tus%20planes%20de%20entrenamiento.";

const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Sobre Danny", href: "#sobre-danny" },
  { label: "Servicios", href: "#servicios" },
  { label: "Cómo funciona", href: "#como-funciona" },
  { label: "Planes", href: "#planes" },
  { label: "FAQ", href: "#faq" },
];

const handleNavClick = (href: string) => {
  const el = document.querySelector(href);
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: "smooth" });
  }
};

export default function Footer() {
  return (
    <footer className="relative bg-[#030303] border-t border-white/5 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 100% at 50% 100%, rgba(212,175,55,0.04) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 py-14 relative">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-1 mb-4">
              <span className="text-2xl font-black text-gradient-gold">ZD</span>
              <span className="text-2xl font-black text-white"> FITNESS</span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-sm">
              Entrenamiento personalizado de alto nivel. Más de 10 años
              transformando vidas con método, ciencia y dedicación real.
            </p>

            {/* Socials */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-white/50 hover:text-[#25D366] hover:border-[#25D366]/30 transition-all duration-200"
                aria-label="WhatsApp"
              >
                <MessageCircle size={16} />
              </a>
              <a
                href="https://instagram.com/danny_dz10"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-white/50 hover:text-pink-400 hover:border-pink-400/30 transition-all duration-200"
                aria-label="Instagram"
              >
                <InstagramIcon size={16} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-xs font-bold tracking-widest uppercase text-white/30 mb-5">
              Navegación
            </p>
            <ul className="flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-sm text-white/50 hover:text-white transition-colors duration-200 text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-bold tracking-widest uppercase text-white/30 mb-5">
              Contacto
            </p>
            <div className="flex flex-col gap-4">
              <div>
                <p className="text-xs text-white/30 mb-1">WhatsApp</p>
                <a
                  href={WA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/70 hover:text-gold transition-colors font-medium"
                >
                  +595 985 498 522
                </a>
              </div>
              <div>
                <p className="text-xs text-white/30 mb-1">Instagram</p>
                <a
                  href="https://instagram.com/danny_dz10"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/70 hover:text-gold transition-colors font-medium"
                >
                  @danny_dz10
                </a>
              </div>
              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 btn-primary relative z-[1] px-5 py-2.5 rounded-full text-xs font-bold overflow-hidden text-center"
              >
                <span className="relative z-10">Solicitar asesoría</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/20">
            © {new Date().getFullYear()} ZD FITNESS. Todos los derechos reservados.
          </p>
          <p className="text-xs text-white/15">
            Entrenamiento personalizado de alto nivel
          </p>
        </div>
      </div>
    </footer>
  );
}
