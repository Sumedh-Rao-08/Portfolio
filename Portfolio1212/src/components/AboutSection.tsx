import { instituteInfo, skillCategories } from "@/data/portfolioData";
import { Terminal, Compass, BookOpen, Layers } from "lucide-react";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-t border-[var(--border-subtle)]"
    >
      <div className="max-w-3xl mb-12 sm:mb-16">
        <div className="glass-badge px-3.5 py-1 rounded-full text-[var(--accent-leaf)] text-xs font-mono font-medium mb-3 cursor-default">
          <Compass className="w-3.5 h-3.5 mr-1.5" aria-hidden="true" />
          <span>Background & Interests</span>
        </div>
        <h2
          id="about-heading"
          className="text-3xl sm:text-4xl font-serif font-bold text-[var(--text-main)] tracking-tight mb-4"
        >
          About Me
        </h2>
        <p className="text-base sm:text-lg text-[var(--text-muted)] leading-relaxed">
          I am a first-semester Computer Science student at{" "}
          <strong className="text-[var(--text-main)] font-semibold">
            {instituteInfo.name}
          </strong>{" "}
          in Bengaluru. My goal is to build strong foundational roots in computer systems, algorithms, and interactive software.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Academic & Philosophy Narrative */}
        <div className="lg:col-span-7 space-y-6">
          <div className="glass-panel rounded-2xl p-6 sm:p-8">
            <h3 className="font-serif font-bold text-xl text-[var(--text-main)] mb-3 flex items-center gap-3">
              <span className="glass-badge p-2 rounded-xl text-[var(--accent-leaf)] cursor-default">
                <BookOpen className="w-5 h-5" aria-hidden="true" />
              </span>
              <span>Academic Journey & Daily Practice</span>
            </h3>
            <div className="space-y-4 text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
              <p>
                Entering Bengaluru Institute of Technology has given me the opportunity to immerse myself in the core principles of computation. Rather than rushing into frameworks without understanding the basics, I spend my time mastering memory concepts, data structures, and algorithmic logic.
              </p>
              <p>
                My regular workflow involves writing procedural code in <span className="font-semibold text-[var(--text-main)]">C</span> and structured, object-oriented solutions in <span className="font-semibold text-[var(--text-main)]">Java</span>. In addition, I have hands-on experience structuring web pages with <span className="font-semibold text-[var(--text-main)]">HTML</span> and styling them with <span className="font-semibold text-[var(--text-main)]">CSS</span>.
              </p>
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-6 sm:p-8 border-l-4 border-l-[var(--accent-warm)]">
            <h3 className="font-serif font-bold text-xl text-[var(--text-main)] mb-3 flex items-center gap-3">
              <span className="glass-badge p-2 rounded-xl text-[var(--accent-warm)] cursor-default">
                <Terminal className="w-5 h-5" aria-hidden="true" />
              </span>
              <span>The “Don’t Go with the Flow” Philosophy</span>
            </h3>
            <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
              Tech trends evolve rapidly, but lasting engineering skill comes from understanding core principles. “Don’t go with the flow” is a reminder to question defaults, stay curious about how things run beneath the surface, and build software with deliberate intent rather than passive momentum.
            </p>
          </div>
        </div>

        {/* Right Column: Areas of Focus & Skills Breakdown */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-panel rounded-2xl p-6 sm:p-8">
            <h3 className="font-serif font-bold text-lg sm:text-xl text-[var(--text-main)] mb-5 flex items-center gap-3">
              <span className="glass-badge p-2 rounded-xl text-[var(--accent-sage)] cursor-default">
                <Layers className="w-5 h-5" aria-hidden="true" />
              </span>
              <span>Current Knowledge & Exploration</span>
            </h3>

            <div className="space-y-6">
              {skillCategories.map((group) => (
                <div key={group.category} className="space-y-2.5">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[var(--accent-forest)] font-semibold">
                    {group.category}
                  </h4>
                  <div className="space-y-2">
                    {group.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="glass-card-item p-3.5 rounded-xl"
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="font-semibold text-sm text-[var(--text-main)]">
                            {skill.name}
                          </span>
                          <span className="glass-badge px-2.5 py-0.5 rounded-full text-[11px] font-mono text-[var(--accent-forest)] cursor-default">
                            {skill.level}
                          </span>
                        </div>
                        <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                          {skill.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
