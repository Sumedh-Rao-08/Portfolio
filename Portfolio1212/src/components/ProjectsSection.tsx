import { projects } from "@/data/portfolioData";
import { GithubIcon } from "@/components/Icons";
import { ExternalLink, Code2, AlertCircle, Gamepad2, Landmark, Radio } from "lucide-react";

export function ProjectsSection() {
  const getProjectIcon = (id: string) => {
    switch (id) {
      case "clairfinance":
        return <Landmark className="w-5 h-5 text-[var(--accent-leaf)]" aria-hidden="true" />;
      case "asha-dhwani":
        return <Radio className="w-5 h-5 text-[var(--accent-warm)]" aria-hidden="true" />;
      case "hand-cricket-c":
        return <Gamepad2 className="w-5 h-5 text-[var(--accent-forest)]" aria-hidden="true" />;
      default:
        return <Code2 className="w-5 h-5 text-[var(--accent-leaf)]" aria-hidden="true" />;
    }
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-t border-[var(--border-subtle)]"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-4">
        <div>
          <div className="glass-badge px-3.5 py-1 rounded-full text-[var(--accent-leaf)] text-xs font-mono font-medium mb-3 cursor-default">
            <Code2 className="w-3.5 h-3.5 mr-1.5" aria-hidden="true" />
            <span>Code & Repositories</span>
          </div>
          <h2
            id="projects-heading"
            className="text-3xl sm:text-4xl font-serif font-bold text-[var(--text-main)] tracking-tight mb-3"
          >
            Featured Projects
          </h2>
          <p className="text-base text-[var(--text-muted)] max-w-2xl">
            Software projects and repositories spanning terminal game design in C, collaborative repositories, and finance management tooling.
          </p>
        </div>

        <a
          href="https://github.com/Sumedh-Rao-08"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-sm font-medium text-[var(--text-main)] hover:bg-[var(--bg-surface-hover)] focus-ring transition-colors shrink-0"
        >
          <GithubIcon className="w-4 h-4" aria-hidden="true" />
          <span>View GitHub Profile</span>
          <ExternalLink className="w-3.5 h-3.5 text-[var(--text-subtle)]" aria-hidden="true" />
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {projects.map((project) => (
          <article
            key={project.id}
            className="glass-panel rounded-2xl p-6 sm:p-7 flex flex-col justify-between group h-full"
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="glass-badge flex items-center justify-center w-11 h-11 rounded-2xl cursor-default">
                    {getProjectIcon(project.id)}
                  </div>
                  <div>
                    <span className="glass-badge px-2 py-0.5 rounded text-[11px] font-mono text-[var(--accent-forest)] font-medium mb-1 cursor-default">
                      {project.roleOrCategory}
                    </span>
                    <h3 className="text-lg sm:text-xl font-serif font-bold text-[var(--text-main)] group-hover:text-[var(--accent-forest)] transition-colors">
                      {project.title}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Tagline */}
              <p className="text-xs font-medium text-[var(--text-subtle)] mb-3">
                {project.tagline}
              </p>

              {/* Description */}
              <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-4">
                {project.description}
              </p>

              {/* Notice if placeholder description */}
              {project.isPlaceholderDescription && (
                <div className="flex items-start gap-1.5 p-2 rounded-lg bg-[var(--accent-warm-subtle)] text-[var(--accent-warm)] text-[11px] font-mono mb-4 border border-[var(--accent-warm)]/20">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Placeholder description in source code; replace with your project write-up.</span>
                </div>
              )}
            </div>

            <div>
              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mb-5 pt-3 border-t border-[var(--border-subtle)]">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="glass-badge px-2.5 py-0.5 rounded-md text-xs font-mono text-[var(--text-muted)] cursor-default"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Repository Link Button */}
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card-item w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-medium text-xs sm:text-sm text-[var(--text-main)] hover:text-[var(--accent-forest)] focus-ring transition-all duration-200"
                aria-label={`View source code for ${project.title} on GitHub (opens in new tab)`}
              >
                <GithubIcon className="w-4 h-4" aria-hidden="true" />
                <span>Open Repository</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
