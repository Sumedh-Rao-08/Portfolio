  import { projects, socialLinks, instituteInfo } from "@/data/portfolioData";
import { GithubIcon, LinkedinIcon, InstagramIcon } from "@/components/Icons";
import { FolderGit2, ExternalLink, GraduationCap, Share2, MapPin, Sparkles, BookOpen } from "lucide-react";

export function FeatureCards() {
  return (
    <section
      aria-label="Portfolio Highlights"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12"
    >
      <div className="text-center mb-8 sm:mb-12">
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[var(--text-main)] mb-2">
          At a Glance
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)] max-w-xl mx-auto">
          Key project repositories, social connections, and current academic affiliation.
        </p>
      </div>

      {/* Three equal-width cards in a row on larger screens (grid-cols-1 lg:grid-cols-3) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
        {/* CARD 1: Projects */}
        <div className="glass-panel rounded-2xl p-6 sm:p-7 flex flex-col justify-between relative group">
          <div>
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <span className="glass-badge flex items-center justify-center w-10 h-10 rounded-xl text-[var(--accent-leaf)] cursor-default">
                  <FolderGit2 className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-serif font-bold text-lg sm:text-xl text-[var(--text-main)]">
                    Projects
                  </h3>
                  <p className="text-xs text-[var(--text-subtle)]">Featured repositories</p>
                </div>
              </div>
              <span className="glass-badge px-2.5 py-0.5 rounded-full text-xs font-mono text-[var(--accent-forest)] cursor-default">
                3 Repos
              </span>
            </div>

            <div className="space-y-4">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="glass-card-item p-4 rounded-xl"
                >
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h4 className="font-semibold text-sm text-[var(--text-main)]">
                      {project.title}
                    </h4>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--accent-leaf)] hover:text-[var(--accent-forest)] p-1 rounded focus-ring shrink-0"
                      aria-label={`Open ${project.title} on GitHub (opens in new tab)`}
                    >
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                  <p className="text-xs text-[var(--text-muted)] line-clamp-2 leading-relaxed mb-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="glass-badge px-2 py-0.5 rounded text-[11px] font-mono text-[var(--accent-leaf)] cursor-default"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[var(--border-subtle)]">
            <a
              href="#projects"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-forest)] hover:underline focus-ring"
            >
              <span>Explore complete project details</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        {/* CARD 2: Links */}
        <div className="glass-panel rounded-2xl p-6 sm:p-7 flex flex-col justify-between relative group">
          <div>
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <span className="glass-badge flex items-center justify-center w-10 h-10 rounded-xl text-[var(--accent-warm)] cursor-default">
                  <Share2 className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-serif font-bold text-lg sm:text-xl text-[var(--text-main)]">
                    Links
                  </h3>
                  <p className="text-xs text-[var(--text-subtle)]">Online profiles & channels</p>
                </div>
              </div>
              <span className="glass-badge px-2.5 py-0.5 rounded-full text-xs font-mono text-[var(--accent-warm)] cursor-default">
                Socials
              </span>
            </div>

            <p className="text-xs text-[var(--text-muted)] mb-4">
              Connect with me on social platforms, check out open-source code, or reach out for discussions.
            </p>

            <div className="space-y-3">
              {socialLinks.map((link) => {
                const getSocialIcon = () => {
                  if (link.iconName === "github") return <GithubIcon className="w-4 h-4 text-[var(--accent-forest)]" />;
                  if (link.iconName === "linkedin") return <LinkedinIcon className="w-4 h-4 text-[var(--accent-leaf)]" />;
                  return <InstagramIcon className="w-4 h-4 text-[var(--accent-warm)]" />;
                };

                return (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-card-item flex items-center justify-between p-3.5 rounded-xl group/link transition-all focus-ring"
                    aria-label={`${link.name}: ${link.username} (opens in new tab)`}
                  >
                    <div className="flex items-center gap-3 z-20">
                      <span className="p-2 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-[var(--text-main)] group-hover/link:scale-110 transition-transform">
                        {getSocialIcon()}
                      </span>
                      <div className="flex flex-col">
                        <span className="font-semibold text-sm text-[var(--text-main)] group-hover/link:text-[var(--accent-forest)] transition-colors">
                          {link.name}
                        </span>
                        <span className="text-xs font-mono text-[var(--text-subtle)]">
                          {link.username}
                        </span>
                      </div>
                    </div>
                    <span className="p-1.5 rounded-lg text-[var(--text-muted)] group-hover/link:text-[var(--accent-leaf)] group-hover/link:translate-x-1 motion-safe:transition-all z-20">
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </a>
                );
              })}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[var(--border-subtle)]">
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-forest)] hover:underline focus-ring"
            >
              <span>Have an idea or inquiry? Reach out</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        {/* CARD 3: Institute */}
        <div className="glass-panel rounded-2xl p-6 sm:p-7 flex flex-col justify-between relative group">
          <div>
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <span className="glass-badge flex items-center justify-center w-10 h-10 rounded-xl text-[var(--accent-leaf)] cursor-default">
                  <GraduationCap className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-serif font-bold text-lg sm:text-xl text-[var(--text-main)]">
                    Institute
                  </h3>
                  <p className="text-xs text-[var(--text-subtle)]">Academic institution</p>
                </div>
              </div>
              <span className="glass-badge px-2.5 py-0.5 rounded-full text-xs font-mono text-[var(--accent-forest)] cursor-default">
                Student
              </span>
            </div>

            <div className="glass-card-item p-4 rounded-xl mb-4">
              <h4 className="font-serif font-bold text-base text-[var(--text-main)] mb-1">
                {instituteInfo.name}
              </h4>
              <p className="text-xs font-medium text-[var(--accent-forest)] mb-2">
                {instituteInfo.department}
              </p>
              <div className="flex items-center gap-1.5 text-xs text-[var(--text-subtle)] mb-2">
                <MapPin className="w-3.5 h-3.5 shrink-0 text-[var(--accent-leaf)]" aria-hidden="true" />
                <span>{instituteInfo.location}</span>
              </div>
              <div className="glass-badge px-2.5 py-1 rounded-md text-xs font-mono text-[var(--text-muted)] cursor-default">
                <BookOpen className="w-3 h-3 text-[var(--accent-sage)] mr-1.5" aria-hidden="true" />
                <span>{instituteInfo.currentTerm}</span>
              </div>
            </div>

            <div className="space-y-2 text-xs text-[var(--text-muted)] leading-relaxed">
              <p className="flex items-start gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[var(--accent-warm)] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Currently studying core computational subjects, data structures, and foundational engineering principles.
                </span>
              </p>
              <p className="flex items-start gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[var(--accent-warm)] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Hands-on practice in C and Java alongside independent exploration of interactive web systems.
                </span>
              </p>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[var(--border-subtle)]">
            <a
              href="#about"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-forest)] hover:underline focus-ring"
            >
              <span>Read academic journey & interests</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
