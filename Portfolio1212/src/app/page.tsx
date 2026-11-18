"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { FeatureCards } from "@/components/FeatureCards";
import { AboutSection } from "@/components/AboutSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { LeavesBackground } from "@/components/LeavesBackground";
import { DynamicSidebar } from "@/components/DynamicSidebar";
import { CursorGlow } from "@/components/CursorGlow";
import { SoundEffects } from "@/components/SoundEffects";
import { IntroAnimation } from "@/components/IntroAnimation";

export default function Home() {
  const [isIntroRunning, setIsIntroRunning] = useState(false);

  return (
    <div className="relative min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-main)] selection:bg-[var(--accent-leaf)] selection:text-white bg-texture-grid overflow-x-hidden">
      {/* Short, quiet, professional click sound synthesizer for primary mouse clicks */}
      <SoundEffects />

      {/* Subtle, soft pointer-following glow (fine pointer only, disabled on touch/reduced-motion) */}
      <CursorGlow />

      {/* One-time entry animation (aria-hidden, non-blocking, skipped for reduced motion) */}
      <IntroAnimation onIntroStateChange={setIsIntroRunning} />

      {/* Dynamic drifting leaves & glowing spores canvas */}
      <LeavesBackground />

      {/* Atmospheric ambient glows */}
      <div className="ambient-glow-1" aria-hidden="true" />
      <div className="ambient-glow-2" aria-hidden="true" />

      {/* Floating Dynamic Sidebar Dock */}
      <DynamicSidebar />

      {/* Page Content: gracefully fades in while the entry animation smoothly transitions to the hero heading */}
      <div
        className={`relative z-10 flex flex-col min-h-screen transition-opacity duration-700 ease-out ${
          isIntroRunning ? "page-intro-fade" : "opacity-100"
        }`}
      >
        <Navbar />
        <main id="main-content" className="flex-1">
          <Hero isIntroRunning={isIntroRunning} />
          <FeatureCards />
          <AboutSection />
          <ProjectsSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </div>
  );
}
