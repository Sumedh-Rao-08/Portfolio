"use client";

import { personalInfo } from "@/data/portfolioData";
import { ArrowDown, Mail, Code2, Compass } from "lucide-react";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative pt-12 pb-16 sm:pt-20 sm:pb-24 lg:pt-28 lg:pb-32 overflow-hidden"
    >
      {/* Decorative ambient nature glow (subtle, non-distracting) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 -z-10 w-[600px] h-[340px] max-w-full rounded-full bg-gradient-to-tr from-[var(--accent-leaf-subtle)] via-transparent to-[var(--accent-warm-subtle)] opacity-70 blur-3xl"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
        {/* Glassy interactive pill badge */}
        <div className="glass-badge animate-badge-pulse px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium text-[var(--text-muted)] mb-6 cursor-default">
          <span className="w-2 h-2 rounded-full bg-[var(--accent-leaf)] animate-pulse mr-2" aria-hidden="true" />
          <span>1st Sem CS Undergraduate</span>
          <span className="text-[var(--text-subtle)] mx-2">•</span>
          <span>Bengaluru, India</span>
        </div>

        {/* Big Name with cyclical glassy flash and interactive hover shadow */}
        <div className="mb-4">
          <h1
            id="hero-heading"
            className="glassy-name-title text-6xl sm:text-8xl lg:text-9xl xl:text-[9.5rem] font-serif font-bold tracking-tight leading-none"
          >
            {personalInfo.name}
          </h1>
        </div>

        {/* Tagline */}
        <p className="text-xl sm:text-2xl lg:text-3xl font-serif italic text-[var(--accent-forest)] dark:text-[var(--accent-forest)] mb-6 sm:mb-8 tracking-wide">
          {personalInfo.tagline}
        </p>

        {/* Expanded natural introduction (~80-120 words) */}
        <div className="max-w-3xl glass-panel rounded-2xl p-6 sm:p-8 mb-8 sm:mb-10 text-left border-l-4 border-l-[var(--accent-leaf)]">
          <p className="text-base sm:text-lg leading-relaxed text-[var(--text-main)] font-normal">
            {personalInfo.introduction}
          </p>
        </div>

        {/* Quick action buttons & anchor jumps */}
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 sm:gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--accent-forest)] text-white dark:bg-[var(--accent-forest)] dark:text-[#0c1410] font-medium text-sm sm:text-base hover:opacity-95 shadow-md hover:shadow-lg focus-ring transition-all"
          >
            <Code2 className="w-4 h-4" aria-hidden="true" />
            <span>Explore Projects</span>
            <ArrowDown className="w-4 h-4" aria-hidden="true" />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-main)] hover:bg-[var(--bg-surface-hover)] font-medium text-sm sm:text-base shadow-sm focus-ring transition-all"
          >
            <Mail className="w-4 h-4 text-[var(--accent-leaf)]" aria-hidden="true" />
            <span>Get in Touch</span>
          </a>

          <a
            href="#about"
            className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-[var(--text-muted)] hover:text-[var(--text-main)] text-sm sm:text-base focus-ring transition-colors"
          >
            <Compass className="w-4 h-4 text-[var(--accent-sage)]" aria-hidden="true" />
            <span>Academic Background</span>
          </a>
        </div>
      </div>
    </section>
  );
}
