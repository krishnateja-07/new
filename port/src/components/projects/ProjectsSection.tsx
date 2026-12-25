"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, CheckCircle2, Code2, Eye, X } from "lucide-react";
import {
  isPlaceholderUrl,
  portfolioConfig,
  type ProjectItem,
} from "@/config/portfolio";
import { ProjectPreviewGraphic } from "./ProjectPreviewGraphic";

const PROJECT_FILTERS = [
  "All",
  "Hackathon",
  "AI & Data",
  "Web App",
  "Full-Stack",
] as const;

export function ProjectsSection() {
  const prefersReduced = useReducedMotion();
  const [filter, setFilter] = useState<(typeof PROJECT_FILTERS)[number]>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  const filteredProjects =
    filter === "All"
      ? portfolioConfig.projects
      : portfolioConfig.projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-slate-800/80 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-sky-400">
              (03) SELECTED WORK
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Featured{" "}
              <span className="font-serif-italic font-normal text-sky-400">
                Projects
              </span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="glass-panel inline-flex flex-wrap gap-1 rounded-full p-1"
          >
            {PROJECT_FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                    active
                      ? "bg-sky-500/25 text-sky-200 ring-1 ring-sky-400/40"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => {
            const hasLiveDemo = !isPlaceholderUrl(project.liveDemoUrl);
            const hasGithub = !isPlaceholderUrl(project.githubUrl);

            return (
              <motion.article
                key={project.id}
                initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                whileHover={prefersReduced ? undefined : { y: -6 }}
                className="group glass-panel glass-panel-hover flex flex-col justify-between rounded-3xl p-5"
              >
                <div>
                  {/* Card Meta Header */}
                  <div className="mb-3 flex items-center justify-between font-mono-tech text-[11px] text-slate-400">
                    <span>
                      ({project.index}) · {project.category.toUpperCase()}
                    </span>
                    <span className="text-sky-300">{project.year}</span>
                  </div>

                  {/* Screenshot / Interactive Preview Area */}
                  <ProjectPreviewGraphic project={project} />

                  <h3 className="mt-5 font-display text-xl font-semibold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-sky-300">
                    {project.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 space-y-4">
                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-sky-400/20 bg-sky-500/10 px-2.5 py-0.5 font-mono-tech text-[11px] text-sky-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons — Always Functional */}
                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    {hasLiveDemo ? (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 px-3 py-2.5 text-xs font-semibold text-white transition hover:brightness-110"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 px-3 py-2.5 text-xs font-semibold text-white transition hover:brightness-110"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>Live Demo</span>
                      </button>
                    )}

                    {hasGithub ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-2.5 text-xs font-medium text-slate-200 transition hover:border-sky-400/50 hover:text-white"
                      >
                        <Code2 className="h-3.5 w-3.5 text-sky-400" />
                        <span>GitHub</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-2.5 text-xs font-medium text-slate-200 transition hover:border-sky-400/50 hover:text-white"
                      >
                        <Code2 className="h-3.5 w-3.5 text-sky-400" />
                        <span>GitHub</span>
                      </button>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Interactive Case Study / Placeholder Link Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <span className="font-mono-tech text-[11px] uppercase tracking-widest text-sky-400">
                    ({selectedProject.index}) · {selectedProject.category}
                  </span>
                  <h3
                    id="project-modal-title"
                    className="mt-1 font-display text-2xl font-semibold text-white"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="text-sm text-sky-300">
                    {selectedProject.tagline}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="rounded-full border border-slate-700 p-2 text-slate-300 transition hover:border-sky-400 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 space-y-5">
                <ProjectPreviewGraphic project={selectedProject} />

                <p className="text-sm leading-relaxed text-slate-300">
                  {selectedProject.description}
                </p>

                <div>
                  <h4 className="font-mono-tech text-xs uppercase tracking-wider text-slate-400">
                    Key Capabilities
                  </h4>
                  <ul className="mt-2.5 space-y-2">
                    {selectedProject.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-slate-200"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-amber-400/25 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-100">
                  <strong>Deployment / Repo Link Pending:</strong> Add your real{" "}
                  <code className="font-mono-tech">liveDemoUrl</code> and{" "}
                  <code className="font-mono-tech">githubUrl</code> for{" "}
                  <strong>{selectedProject.title}</strong> inside{" "}
                  <code className="font-mono-tech">
                    src/config/portfolio.ts
                  </code>{" "}
                  to open them directly in a new tab.
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
