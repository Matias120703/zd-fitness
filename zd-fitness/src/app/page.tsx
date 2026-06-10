import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Plans from "@/components/sections/Plans";
import Clarification from "@/components/sections/Clarification";
import Services from "@/components/sections/Services";
import Nutrition from "@/components/sections/Nutrition";
import NutritionTeam from "@/components/sections/NutritionTeam";
import TrainingTeam from "@/components/sections/TrainingTeam";
import HowItWorks from "@/components/sections/HowItWorks";
import Results from "@/components/sections/Results";
import Platform from "@/components/sections/Platform";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import CTAFinal from "@/components/sections/CTAFinal";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Plans />
        <Clarification />
        <Services />
        <Nutrition />
        <NutritionTeam />
        <TrainingTeam />
        <HowItWorks />
        <Results />
        <Platform />
        <Testimonials />
        <FAQ />
        <CTAFinal />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
