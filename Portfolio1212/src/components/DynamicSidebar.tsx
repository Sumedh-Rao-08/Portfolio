"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  User,
  LayoutGrid,
  Gamepad2,
  GraduationCap,
  Mail,
  Sun,
  Moon,
  Volume2,
  VolumeX,
  Sparkles,
  Pin,
  PinOff,
  ChevronRight,
  ChevronLeft,
  Compass,
  ArrowUp,
  ExternalLink,
} from "lucide-react";
import { GithubIcon, LinkedinIcon, InstagramIcon } from "@/components/Icons";
import { isSoundEnabled, setSoundEnabled, playPrimaryClick } from "@/utils/sound";

interface NavItem {
  id: string;
  label: string;
  description: string;
  href: string;
  isExternal?: boolean;
  icon: React.ComponentType<{ className?: string }>;
}

export function DynamicSidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPinned, setIsPinned] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [soundOn, setSoundOn] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);

  const hideTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setMounted(true);
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "dark" : "light");
    setSoundOn(isSoundEnabled());

    const handleSoundSync = () => {
      setSoundOn(isSoundEnabled());
    };
    window.addEventListener("sound-toggle", handleSoundSync);

    // ScrollSpy to highlight active section in sidebar
    const sections = ["hero", "about", "projects", "contact"];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 250;
      for (const section of [...sections].reverse()) {
        const el = document.getElementById(section === "hero" ? "hero-heading" : section);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("sound-toggle", handleSoundSync);
    };
  }, []);

  // Global mousemove detector for the screen edge (within 24px of left edge)
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isPinned) return;

      if (e.clientX <= 24) {
        if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
        setIsOpen(true);
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [isPinned]);

  const handleMouseEnter = () => {
    if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    if (isPinned) return;
    hideTimeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 280);
  };

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);

    if (nextTheme === "dark") {
      document.documentElement.classList.add("dark");
      try {
        localStorage.setItem("theme", "dark");
      } catch (err) {
        console.debug(err);
      }
    } else {
      document.documentElement.classList.remove("dark");
      try {
        localStorage.setItem("theme", "light");
      } catch (err) {
        console.debug(err);
      }
    }
  };

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
    if (next) {
      playPrimaryClick();
    }
  };

  const navItems: NavItem[] = [
    {
      id: "hero",
      label: "Top of Page",
      description: "Back to Hero",
      href: "#",
      icon: ArrowUp,
    },
    {
      id: "about",
      label: "About Me",
      description: "Background & CS Fundamentals",
      href: "#about",
      icon: User,
    },
    {
      id: "projects",
      label: "Projects",
      description: "Clairfiinance, ASHA-dhwani & Games",
      href: "#projects",
      icon: LayoutGrid,
    },
    {
      id: "terminal-game",
      label: "C Terminal Game",
      description: "Hand Cricket in C",
      href: "https://github.com/Sumedh-Rao-08/hand-cricket-c",
      isExternal: true,
      icon: Gamepad2,
    },
    {
      id: "institute",
      label: "Institute",
      description: "Bengaluru Institute of Technology",
      href: "#about",
      icon: GraduationCap,
    },
    {
      id: "contact",
      label: "Get in Touch",
      description: "sumedh.rao08@gmail.com",
      href: "#contact",
      icon: Mail,
    },
  ];

  return (
    <>
      {/* Invisible edge trigger area on the left edge */}
      <div
        onMouseEnter={handleMouseEnter}
        className="fixed left-0 top-0 bottom-0 w-5 z-40"
        aria-hidden="true"
      />

      {/* Edge Peek Handle (Visible when sidebar is closed) */}
      {!isOpen && !isPinned && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          onMouseEnter={handleMouseEnter}
          className="fixed left-0 top-1/2 -translate-y-1/2 z-40 flex items-center justify-center pl-1 pr-2 py-5 rounded-r-2xl bg-[var(--bg-surface-solid)]/90 backdrop-blur-xl border-y border-r border-[var(--border-subtle)] text-[var(--accent-leaf)] hover:text-[var(--text-main)] hover:pl-2.5 transition-all duration-200 shadow-xl cursor-pointer"
          aria-label="Expand sidebar navigation"
          title="Hover or click to open sidebar"
        >
          <div className="flex flex-col items-center gap-1.5">
            <span className="font-serif font-bold text-xs text-[var(--accent-leaf)]">S</span>
            <ChevronRight className="w-3.5 h-3.5 animate-pulse" />
          </div>
        </button>
      )}

      {/* Floating Dynamic Sidebar Dock */}
      <aside
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        aria-label="Dynamic Navigation Sidebar"
        className={`fixed left-3 sm:left-5 top-1/2 -translate-y-1/2 z-40 transition-all duration-300 ease-out ${
          isOpen || isPinned
            ? "translate-x-0 opacity-100 pointer-events-auto"
            : "-translate-x-[calc(100%+2rem)] opacity-0 pointer-events-none"
        }`}
      >
        <div className="relative">
          {/* Main Glass Capsule */}
          <div className="relative w-16 sm:w-16 rounded-3xl p-2.5 flex flex-col items-center gap-2 shadow-[0_20px_50px_rgba(0,0,0,0.45)] border border-[var(--border-active)] bg-[var(--bg-surface-solid)]/95 backdrop-blur-2xl">
            {/* Top Brand Logo / Top jump */}
            <a
              href="#"
              className="group relative flex items-center justify-center w-11 h-11 rounded-2xl bg-[var(--accent-leaf-subtle)] border border-[var(--border-subtle)] text-[var(--accent-leaf)] hover:bg-[var(--accent-leaf)] hover:text-white transition-all focus-ring"
              aria-label="Sumedh - Top of Page"
            >
              <span className="font-serif font-bold text-lg">S</span>

              {/* Tooltip */}
              <span className="pointer-events-none absolute left-full ml-3 px-3 py-1.5 rounded-xl border border-[var(--border-active)] bg-[var(--bg-surface-solid)]/95 backdrop-blur-xl text-xs font-semibold text-[var(--text-main)] whitespace-nowrap opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 z-50 shadow-xl">
                Top of Page
              </span>
            </a>

            <div className="w-8 h-[1px] bg-[var(--border-subtle)] my-0.5" />

            {/* Navigation Option Items */}
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;

              return (
                <a
                  key={item.id}
                  href={item.href}
                  target={item.isExternal ? "_blank" : undefined}
                  rel={item.isExternal ? "noopener noreferrer" : undefined}
                  className={`group relative flex items-center justify-center w-11 h-11 rounded-2xl transition-all duration-200 focus-ring ${
                    isActive
                      ? "bg-[var(--accent-forest)] text-white shadow-lg scale-105 border border-[var(--accent-leaf)]"
                      : "text-[var(--text-main)] bg-[var(--bg-canvas)]/60 hover:bg-[var(--bg-surface-hover)] hover:text-[var(--accent-leaf)] border border-transparent hover:border-[var(--border-subtle)]"
                  }`}
                  aria-label={`${item.label} - ${item.description}`}
                >
                  <Icon className="w-5 h-5 transition-transform group-hover:scale-115" />

                  {/* Glassy Floating Flyout Tooltip to the Right */}
                  <span className="pointer-events-none absolute left-full ml-3.5 px-3.5 py-2 rounded-xl border border-[var(--border-active)] bg-[var(--bg-surface-solid)]/98 backdrop-blur-2xl opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 z-50 shadow-2xl flex flex-col min-w-[150px] text-left">
                    <span className="font-semibold text-xs text-[var(--text-main)] flex items-center justify-between gap-2">
                      <span>{item.label}</span>
                      {item.isExternal && <ExternalLink className="w-3 h-3 text-[var(--accent-leaf)]" />}
                    </span>
                    <span className="text-[10px] text-[var(--text-subtle)] line-clamp-1">
                      {item.description}
                    </span>
                  </span>
                </a>
              );
            })}

            <div className="w-8 h-[1px] bg-[var(--border-subtle)] my-0.5" />

            {/* Theme Switcher Button */}
            {mounted && (
              <button
                type="button"
                onClick={toggleTheme}
                className="group relative flex items-center justify-center w-11 h-11 rounded-2xl text-[var(--text-main)] bg-[var(--bg-canvas)]/60 hover:bg-[var(--bg-surface-hover)] border border-transparent hover:border-[var(--border-subtle)] transition-all focus-ring cursor-pointer"
                aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              >
                {theme === "dark" ? (
                  <Sun className="w-5 h-5 text-amber-400 group-hover:rotate-45 transition-transform" />
                ) : (
                  <Moon className="w-5 h-5 text-[var(--accent-forest)] group-hover:-rotate-12 transition-transform" />
                )}

                {/* Tooltip */}
                <span className="pointer-events-none absolute left-full ml-3.5 px-3.5 py-1.5 rounded-xl border border-[var(--border-active)] bg-[var(--bg-surface-solid)]/98 backdrop-blur-2xl text-xs font-semibold text-[var(--text-main)] whitespace-nowrap opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 z-50 shadow-xl">
                  {theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
                </span>
              </button>
            )}

            {/* Sound Effects Switcher Button */}
            {mounted && (
              <button
                type="button"
                onClick={toggleSound}
                className="group relative flex items-center justify-center w-11 h-11 rounded-2xl text-[var(--text-main)] bg-[var(--bg-canvas)]/60 hover:bg-[var(--bg-surface-hover)] border border-transparent hover:border-[var(--border-subtle)] transition-all focus-ring cursor-pointer"
                aria-label={soundOn ? "Mute interface sound effects" : "Enable interface sound effects"}
                aria-pressed={soundOn}
              >
                {soundOn ? (
                  <Volume2 className="w-5 h-5 text-[var(--accent-leaf)] group-hover:scale-110 transition-transform" />
                ) : (
                  <VolumeX className="w-5 h-5 text-[var(--text-subtle)] group-hover:scale-110 transition-transform" />
                )}

                {/* Tooltip */}
                <span className="pointer-events-none absolute left-full ml-3.5 px-3.5 py-1.5 rounded-xl border border-[var(--border-active)] bg-[var(--bg-surface-solid)]/98 backdrop-blur-2xl text-xs font-semibold text-[var(--text-main)] whitespace-nowrap opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 z-50 shadow-xl">
                  {soundOn ? "Sound Effects: ON" : "Sound Effects: MUTED"}
                </span>
              </button>
            )}

            {/* Quick Info Modal Trigger */}
            <button
              type="button"
              onClick={() => setInfoOpen(true)}
              className="group relative flex items-center justify-center w-11 h-11 rounded-2xl text-[var(--text-main)] bg-[var(--bg-canvas)]/60 hover:bg-[var(--bg-surface-hover)] border border-transparent hover:border-[var(--border-subtle)] transition-all focus-ring cursor-pointer"
              aria-label="Open portfolio overview modal"
            >
              <Sparkles className="w-5 h-5 text-[var(--accent-warm)] group-hover:scale-115 transition-transform" />

              {/* Tooltip */}
              <span className="pointer-events-none absolute left-full ml-3.5 px-3.5 py-1.5 rounded-xl border border-[var(--border-active)] bg-[var(--bg-surface-solid)]/98 backdrop-blur-2xl text-xs font-semibold text-[var(--text-main)] whitespace-nowrap opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 z-50 shadow-xl">
                Quick Info & Shortcuts
              </span>
            </button>

            {/* Pin Toggle Button */}
            <button
              type="button"
              onClick={() => setIsPinned(!isPinned)}
              className={`group relative flex items-center justify-center w-11 h-11 rounded-2xl transition-all focus-ring cursor-pointer ${
                isPinned
                  ? "bg-[var(--accent-leaf-subtle)] text-[var(--accent-leaf)] border border-[var(--accent-leaf)]/40"
                  : "text-[var(--text-subtle)] hover:text-[var(--text-main)] hover:bg-[var(--bg-surface-hover)]"
              }`}
              aria-label={isPinned ? "Unpin sidebar (auto-hide on mouse leave)" : "Pin sidebar to stay open"}
              title={isPinned ? "Unpin sidebar" : "Pin sidebar"}
            >
              {isPinned ? (
                <PinOff className="w-4 h-4 text-[var(--accent-leaf)]" />
              ) : (
                <Pin className="w-4 h-4" />
              )}

              {/* Tooltip */}
              <span className="pointer-events-none absolute left-full ml-3.5 px-3.5 py-1.5 rounded-xl border border-[var(--border-active)] bg-[var(--bg-surface-solid)]/98 backdrop-blur-2xl text-xs font-semibold text-[var(--text-main)] whitespace-nowrap opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 z-50 shadow-xl">
                {isPinned ? "Unpin (Auto-Hide)" : "Pin Sidebar"}
              </span>
            </button>
          </div>

          {/* Quick close button on top right of pill */}
          <button
            type="button"
            onClick={() => {
              setIsPinned(false);
              setIsOpen(false);
            }}
            className="absolute -top-2.5 -right-2.5 w-6 h-6 rounded-full bg-[var(--bg-surface-solid)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-subtle)] hover:text-[var(--text-main)] text-xs shadow-md cursor-pointer hover:scale-110 transition-transform"
            aria-label="Close sidebar"
            title="Close sidebar"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
        </div>
      </aside>

      {/* Quick Info Dialog */}
      {infoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="sidebar-info-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-hero-fade"
          onClick={() => setInfoOpen(false)}
        >
          <div
            className="relative w-full max-w-md rounded-2xl p-6 sm:p-7 shadow-2xl border border-[var(--border-active)] bg-[var(--bg-surface-solid)]/98 backdrop-blur-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className="p-2.5 rounded-xl bg-[var(--accent-leaf-subtle)] text-[var(--accent-leaf)] border border-[var(--border-subtle)]">
                  <Compass className="w-5 h-5" />
                </span>
                <div>
                  <h3 id="sidebar-info-title" className="font-serif font-bold text-lg text-[var(--text-main)]">
                    Sumedh’s Portfolio
                  </h3>
                  <p className="text-xs text-[var(--text-subtle)]">Overview & Quick Access</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setInfoOpen(false)}
                className="w-8 h-8 rounded-full border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-surface-hover)] text-sm cursor-pointer"
                aria-label="Close dialog"
              >
                ✕
              </button>
            </div>

            <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed mb-5">
              First-semester Computer Science undergraduate at Bengaluru Institute of Technology with a focus on C, Java, Web Development, and Game Development.
            </p>

            <div className="space-y-2 mb-6 text-xs">
              <div className="flex items-center justify-between p-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                <span className="font-medium text-[var(--text-main)]">Institute</span>
                <span className="text-[var(--accent-forest)] font-mono">Bengaluru Inst. of Tech</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                <span className="font-medium text-[var(--text-main)]">Core Focus</span>
                <span className="font-mono text-[var(--accent-leaf)]">C • Java • Web • Games</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                <span className="font-medium text-[var(--text-main)]">Email</span>
                <span className="font-mono text-[var(--accent-forest)]">sumedh.rao08@gmail.com</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-[var(--border-subtle)]">
              <div className="flex items-center gap-2">
                <a
                  href="https://github.com/Sumedh-Rao-08"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-surface-hover)] focus-ring transition-colors"
                  aria-label="GitHub Profile"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/sumedh-rao-5728a9432/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-surface-hover)] focus-ring transition-colors"
                  aria-label="LinkedIn Profile"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://www.instagram.com/sumedh.rao/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-surface-hover)] focus-ring transition-colors"
                  aria-label="Instagram Profile"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
              </div>

              <button
                type="button"
                onClick={() => setInfoOpen(false)}
                className="px-4 py-2 rounded-xl bg-[var(--accent-forest)] text-white dark:bg-[var(--accent-forest)] dark:text-[#0c1410] text-xs font-medium hover:opacity-90 focus-ring cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
