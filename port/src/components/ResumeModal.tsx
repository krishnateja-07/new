"use client";

import { useEffect } from "react";
import { Printer, X, FileText } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { portfolioConfig } from "@/config/portfolio";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl p-6 sm:p-8"
          >
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2.5">
                <FileText className="h-5 w-5 text-sky-400" />
                <h2
                  id="resume-modal-title"
                  className="font-display text-lg font-semibold text-white"
                >
                  Interactive Resume Preview
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 to-sky-500 px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Save as PDF / Print</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="rounded-full border border-slate-700 p-2 text-slate-300 transition hover:border-sky-400 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <p className="mb-5 rounded-xl border border-amber-400/25 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-200">
              Generated directly from{" "}
              <code className="font-mono-tech text-amber-100">
                src/config/portfolio.ts
              </code>
              . To serve a static file instead, place{" "}
              <code className="font-mono-tech text-amber-100">
                public/resume.pdf
              </code>{" "}
              and set{" "}
              <code className="font-mono-tech text-amber-100">
                hasUploadedResumePdf: true
              </code>
              .
            </p>

            {/* Printable Resume Body */}
            <div
              id="printable-resume"
              className="space-y-6 rounded-xl bg-white p-6 text-slate-900 sm:p-8"
            >
              <div className="border-b border-slate-200 pb-4">
                <h3 className="text-2xl font-bold text-slate-900">
                  {portfolioConfig.identity.name}
                </h3>
                <p className="text-sm font-medium text-blue-700">
                  {portfolioConfig.identity.roleHeadline} ·{" "}
                  {portfolioConfig.identity.degreeBadge}
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  {portfolioConfig.contact.email} ·{" "}
                  {portfolioConfig.contact.githubHandle} ·{" "}
                  {portfolioConfig.contact.linkedinHandle}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Career Objective
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                  {portfolioConfig.about.careerObjective}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Education
                </h4>
                <div className="mt-2 space-y-2.5">
                  {portfolioConfig.education.map((edu) => (
                    <div key={edu.id} className="flex justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          {edu.degree}
                        </p>
                        <p className="text-xs text-slate-600">
                          {edu.institution} · {edu.location}
                        </p>
                      </div>
                      <span className="shrink-0 text-xs font-medium text-slate-500">
                        {edu.period}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Technical Skills
                </h4>
                <p className="mt-1.5 text-sm text-slate-700">
                  {portfolioConfig.skills.map((s) => s.name).join(" · ")}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Selected Projects
                </h4>
                <div className="mt-2 space-y-2.5">
                  {portfolioConfig.projects.map((p) => (
                    <div key={p.id}>
                      <p className="text-sm font-semibold text-slate-900">
                        {p.title}{" "}
                        <span className="font-normal text-slate-500">
                          — {p.techStack.join(", ")}
                        </span>
                      </p>
                      <p className="text-xs text-slate-600">{p.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
