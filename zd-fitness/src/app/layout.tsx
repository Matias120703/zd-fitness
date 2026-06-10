import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

export const metadata: Metadata = {
  title: "ZD FITNESS | Entrenamiento Personalizado de Alto Nivel",
  description:
    "Transformá tu físico con un sistema de entrenamiento profesional. Más de 10 años de experiencia, +200 alumnos y +100 transformaciones reales. Planes personalizados online.",
  keywords: [
    "entrenamiento personalizado",
    "fitness online",
    "nutrición deportiva",
    "transformación física",
    "Danny ZD FITNESS",
    "entrenador personal Paraguay",
  ],
  authors: [{ name: "Danny - ZD FITNESS" }],
  openGraph: {
    title: "ZD FITNESS | Entrenamiento Personalizado de Alto Nivel",
    description:
      "Transformá tu físico con un sistema de entrenamiento profesional.",
    type: "website",
    locale: "es_PY",
  },
  twitter: {
    card: "summary_large_image",
    title: "ZD FITNESS | Entrenamiento Personalizado de Alto Nivel",
    description:
      "Transformá tu físico con un sistema de entrenamiento profesional.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${geist.variable} scroll-smooth`}>
      <body className="bg-[#050505] text-white antialiased overflow-x-hidden">
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
