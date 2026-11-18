"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";
import { SoundToggle } from "./SoundToggle";
import { Menu, X, Leaf } from "lucide-react";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "bg-[var(--bg-canvas)]/85 backdrop-blur-md border-b border-[var(--border-subtle)] shadow-sm"
          : "bg-[var(--bg-canvas)]/60 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo / Name on left */}
          <Link
            href="#"
            className="group flex items-center gap-2.5 font-bold text-xl sm:text-2xl tracking-tight text-[var(--text-main)] focus-ring rounded-lg px-2 py-1 -ml-2 transition-colors interactive-hover-shadow"
            aria-label="Sumedh Portfolio Home"
          >
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[var(--accent-leaf-subtle)] text-[var(--accent-leaf)] border border-[var(--border-subtle)] group-hover:scale-105 motion-safe:transition-transform">
              <Leaf className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className="font-serif tracking-normal text-[var(--text-main)] group-hover:text-[var(--accent-forest)] transition-colors">
              Sumedh
            </span>
          </Link>

          {/* Desktop Navigation Links, Sound Toggle & Theme Toggle */}
          <nav className="hidden md:flex items-center gap-1 sm:gap-2" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-4 py-2 text-sm font-medium rounded-full text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-surface-hover)] border border-transparent hover:border-[var(--border-subtle)] focus-ring transition-all duration-200 interactive-hover-shadow"
              >
                {link.name}
              </a>
            ))}

            <div className="pl-3 ml-2 border-l border-[var(--border-subtle)] flex items-center gap-2">
              <SoundToggle />
              <ThemeToggle />
            </div>
          </nav>

          {/* Mobile Right Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <SoundToggle />
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[var(--text-main)] hover:bg-[var(--bg-surface)] border border-[var(--border-subtle)] focus-ring cursor-pointer transition-colors"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Menu className="w-6 h-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden border-b border-[var(--border-subtle)] bg-[var(--bg-surface-solid)]/95 backdrop-blur-xl px-4 pt-3 pb-6 shadow-xl animate-hero-fade"
        >
          <div className="flex flex-col space-y-1.5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                className="px-4 py-3 rounded-xl text-base font-medium text-[var(--text-main)] hover:bg-[var(--accent-leaf-subtle)] hover:text-[var(--accent-forest)] transition-colors focus-ring"
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-[var(--border-subtle)] px-4 flex items-center justify-between text-xs text-[var(--text-subtle)]">
            <span>Bengaluru Institute of Technology</span>
            <span className="glass-badge px-2.5 py-0.5 rounded-full font-mono text-[var(--accent-forest)] text-[11px]">CS • Term 1</span>
          </div>
        </div>
      )}
    </header>
  );
}
