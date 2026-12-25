"use client";

import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";

const FOOTER_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-slate-800/80 bg-[#040814]/90 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-sky-400 font-mono-tech text-xs font-bold text-slate-950">
              {portfolioConfig.identity.monogram}
            </span>
            <span className="font-display text-base font-semibold text-white">
              {portfolioConfig.identity.name}
            </span>
          </div>
          <p className="mt-2 font-mono-tech text-xs text-slate-400">
            {portfolioConfig.identity.degreeBadge} · Built with Next.js,
            Three.js &amp; Tailwind CSS
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-5">
          {FOOTER_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium text-slate-400 transition hover:text-sky-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${portfolioConfig.contact.email}`}
            aria-label="Email"
            className="glass-panel flex h-9 w-9 items-center justify-center rounded-full text-slate-300 transition hover:border-sky-400/50 hover:text-white"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={portfolioConfig.contact.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="glass-panel flex h-9 w-9 items-center justify-center rounded-full text-slate-300 transition hover:border-sky-400/50 hover:text-white"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={portfolioConfig.contact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="glass-panel flex h-9 w-9 items-center justify-center rounded-full text-slate-300 transition hover:border-sky-400/50 hover:text-white"
          >
            <Linkedin className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-500/15 px-3.5 py-2 font-mono-tech text-xs font-medium text-sky-200 transition hover:bg-sky-500/25"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
