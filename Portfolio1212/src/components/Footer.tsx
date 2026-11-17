import { personalInfo, instituteInfo } from "@/data/portfolioData";
import { ArrowUp, Leaf } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-12 mt-16 sm:mt-24 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[var(--accent-leaf-subtle)] text-[var(--accent-leaf)] border border-[var(--border-subtle)]">
              <Leaf className="w-4 h-4" aria-hidden="true" />
            </span>
            <div>
              <span className="font-serif font-bold text-lg text-[var(--text-main)]">
                {personalInfo.name}
              </span>
              <p className="text-xs text-[var(--text-subtle)] italic">
                {personalInfo.tagline}
              </p>
            </div>
          </div>

          <p className="text-xs text-[var(--text-muted)] text-center md:text-left">
            Computer Science Undergraduate at{" "}
            <span className="text-[var(--text-main)] font-medium">
              {instituteInfo.name}
            </span>
            , Bengaluru.
          </p>

          <a
            href="#"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-surface-hover)] focus-ring transition-colors"
            aria-label="Back to top of page"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-8 pt-6 border-t border-[var(--border-subtle)] text-center text-xs text-[var(--text-subtle)]">
          <p>© {new Date().getFullYear()} Sumedh. Built with Next.js, TypeScript & Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
