import React from "react";
import HeroSection from "@/components/sections/HeroSection";
import ServicesSection from "@/components/sections/ServicesSection";
import LoanSimulatorSection from "@/components/sections/LoanSimulatorSection";
import HowItWorksSection from "@/components/sections/HowItWorksSection";
import WhyChooseUsSection from "@/components/sections/WhyChooseUsSection";
import AboutUsSection from "@/components/sections/AboutUsSection";
import FaqSection from "@/components/sections/FaqSection";
import OfficeLocationSection from "@/components/sections/FinalCtaSection";
import LocalSection from "@/components/sections/LocalSection";
import EditorialMotion from "@/components/ui/EditorialMotion";
import CapitalStory from "@/components/sections/CapitalStory";

export default function HomePage() {
  return (
    <>
      <EditorialMotion />
      {/* SECCIÓN 1 — HERO */}
      <HeroSection />

      {/* SECCIÓN 2 — SOLUCIONES DE FINANCIAMIENTO */}
      <ServicesSection />

      {/* SIMULADOR PARA PRESTATARIOS */}
      <LoanSimulatorSection />

      <CapitalStory />

      {/* SECCIÓN 3 — ¿CÓMO FUNCIONA? */}
      <HowItWorksSection />

      <LocalSection />

      {/* SECCIÓN 4 — ¿POR QUÉ BREICORP CAPITAL? */}
      <WhyChooseUsSection />

      {/* SECCIÓN INSTITUCIONAL — QUIÉNES SOMOS */}
      <AboutUsSection />

      {/* PREGUNTAS FRECUENTES (COMPACTAS) */}
      <FaqSection />

      <OfficeLocationSection />
    </>
  );
}
