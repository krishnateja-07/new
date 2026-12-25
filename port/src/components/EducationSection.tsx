"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "motion/react";
import { Calendar, MapPin, Award } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";

gsap.registerPlugin(ScrollTrigger);

export function EducationSection() {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".edu-card", {
        x: -24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-sky-400">
              (04) ACADEMIC TIMELINE
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Education &amp;{" "}
              <span className="font-serif-italic font-normal text-sky-400">
                Foundations
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400">
            Editable timeline managed in{" "}
            <code className="font-mono-tech text-sky-300">
              src/config/portfolio.ts
            </code>
            .
          </p>
        </div>

        <div className="relative space-y-8 pl-6 sm:pl-10">
          {/* Vertical timeline rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2 top-2 w-px bg-gradient-to-b from-sky-400 via-blue-600/60 to-transparent sm:left-3.5"
          />

          {portfolioConfig.education.map((edu) => (
            <article
              key={edu.id}
              className="edu-card glass-panel glass-panel-hover relative rounded-3xl p-6 sm:p-8"
            >
              {/* Timeline node */}
              <span
                aria-hidden="true"
                className="absolute -left-[22px] top-8 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-sky-400 bg-[#050a18] shadow-[0_0_12px_rgba(56,189,248,0.7)] sm:-left-[33px]"
              />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3 font-mono-tech text-xs text-sky-300">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    {edu.period}
                  </span>
                  <span className="text-slate-600">|</span>
                  <span className="inline-flex items-center gap-1.5 text-slate-400">
                    <MapPin className="h-3.5 w-3.5" />
                    {edu.location}
                  </span>
                </div>

                <span
                  className={`rounded-full px-3 py-1 font-mono-tech text-[10px] uppercase tracking-wider ${
                    edu.status === "In Progress"
                      ? "bg-sky-500/15 text-sky-300 ring-1 ring-sky-400/35"
                      : edu.status === "Completed"
                      ? "bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/35"
                      : "bg-indigo-500/15 text-indigo-300 ring-1 ring-indigo-400/35"
                  }`}
                >
                  {edu.status}
                </span>
              </div>

              <h3 className="mt-4 font-display text-xl font-semibold text-white sm:text-2xl">
                {edu.degree}
              </h3>

              <div className="mt-1.5 flex flex-wrap items-center gap-3 text-sm text-slate-300">
                <span className="font-medium text-sky-200">
                  {edu.institution}
                </span>
                {edu.scoreLabel && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-900/90 px-2.5 py-0.5 font-mono-tech text-xs text-slate-300 ring-1 ring-slate-800">
                    <Award className="h-3 w-3 text-sky-400" />
                    {edu.scoreLabel}
                  </span>
                )}
              </div>

              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-300">
                {edu.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {edu.coursework.map((course) => (
                  <span
                    key={course}
                    className="rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-1 font-mono-tech text-[11px] text-slate-300"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
