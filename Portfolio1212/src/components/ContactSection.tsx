"use client";

import { useState } from "react";
import { personalInfo, socialLinks } from "@/data/portfolioData";
import { GithubIcon, LinkedinIcon, InstagramIcon } from "@/components/Icons";
import { Mail, Copy, Check, ExternalLink, Send, MessageSquare } from "lucide-react";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-t border-[var(--border-subtle)]"
    >
      <div className="max-w-3xl mb-12 sm:mb-16">
        <div className="glass-badge px-3.5 py-1 rounded-full text-[var(--accent-leaf)] text-xs font-mono font-medium mb-3 cursor-default">
          <MessageSquare className="w-3.5 h-3.5 mr-1.5" aria-hidden="true" />
          <span>Get In Touch</span>
        </div>
        <h2
          id="contact-heading"
          className="text-3xl sm:text-4xl font-serif font-bold text-[var(--text-main)] tracking-tight mb-4"
        >
          Let’s Connect
        </h2>
        <p className="text-base sm:text-lg text-[var(--text-muted)] leading-relaxed">
          Whether you want to discuss computer science concepts, talk about web or game development, or collaborate on a project, I’d be glad to hear from you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Email Direct Contact Card */}
        <div className="lg:col-span-7 glass-panel rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="glass-badge flex items-center justify-center w-12 h-12 rounded-2xl text-[var(--accent-leaf)] cursor-default">
                <Mail className="w-6 h-6" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-serif font-bold text-xl text-[var(--text-main)]">
                  Direct Email
                </h3>
                <p className="text-xs text-[var(--text-subtle)]">Preferred communication channel</p>
              </div>
            </div>

            <p className="text-sm text-[var(--text-muted)] mb-6 leading-relaxed">
              Feel free to send an email anytime. I check my inbox regularly and look forward to discussing code, academic projects, and learning opportunities.
            </p>

            <div className="glass-card-item p-4 sm:p-5 rounded-2xl mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="font-mono text-sm sm:text-base text-[var(--text-main)] font-semibold select-all break-all">
                {personalInfo.email}
              </span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="glass-badge px-3.5 py-1.5 rounded-xl text-xs font-medium text-[var(--text-main)] hover:text-[var(--accent-forest)] focus-ring transition-colors cursor-pointer shrink-0 z-20"
                aria-label="Copy email address to clipboard"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500 mr-1.5" aria-hidden="true" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 mr-1.5" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[var(--accent-forest)] text-white dark:bg-[var(--accent-forest)] dark:text-[#0c1410] font-medium text-sm hover:opacity-95 shadow-md hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 focus-ring transition-all"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>Compose Email</span>
            </a>
            <span className="text-xs text-[var(--text-subtle)]">
              Responses usually within 24–48 hours
            </span>
          </div>
        </div>

        {/* Social & Profiles Column */}
        <div className="lg:col-span-5 glass-panel rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <h3 className="font-serif font-bold text-xl text-[var(--text-main)] mb-2">
              Social Profiles
            </h3>
            <p className="text-xs text-[var(--text-muted)] mb-6">
              You can also find me on these platforms:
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
                    className="glass-card-item flex items-center justify-between p-4 rounded-xl group transition-all focus-ring"
                    aria-label={`${link.name}: ${link.username} (opens in new tab)`}
                  >
                    <div className="flex items-center gap-3.5 z-20">
                      <span className="p-2.5 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-[var(--text-main)] group-hover:scale-110 transition-transform">
                        {getSocialIcon()}
                      </span>
                      <div>
                        <h4 className="font-semibold text-sm text-[var(--text-main)] group-hover:text-[var(--accent-forest)] transition-colors">
                          {link.name}
                        </h4>
                        <p className="text-xs text-[var(--text-subtle)] font-mono">
                          {link.username}
                        </p>
                      </div>
                    </div>
                    <span className="p-1.5 rounded-lg text-[var(--text-muted)] group-hover:text-[var(--accent-leaf)] group-hover:translate-x-1 motion-safe:transition-all z-20">
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </a>
                );
              })}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] text-xs text-[var(--text-subtle)]">
            Location: <span className="text-[var(--text-main)] font-medium">Bengaluru, Karnataka, India</span>
          </div>
        </div>
      </div>
    </section>
  );
}
