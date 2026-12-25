"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Cpu, GraduationCap, Sparkles, Target } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";

export function AboutSection() {
  const prefersReduced = useReducedMotion();
  const [cardTilt, setCardTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const handleCardMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setCardTilt({
      rx: (0.5 - py) * 14,
      ry: (px - 0.5) * 16,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const resetCardTilt = () => setCardTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });

  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-14 flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-sky-400">
              (01) ABOUT ME
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {portfolioConfig.about.headlinePrefix}{" "}
              <span className="font-serif-italic font-normal text-sky-400">
                {portfolioConfig.about.headlineAccent}
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400">
            First-year B.Tech CSE builder combining frontend craft, Python
            analytics, and core computer science fundamentals.
          </p>
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* Interactive 3D Developer Lanyard Pass (MIKO MILLER inspired) */}
          <div className="lg:col-span-5">
            <div className="relative flex flex-col items-center">
              {/* Lanyard strap */}
              <div
                aria-hidden="true"
                className="flex h-10 w-10 flex-col items-center justify-end"
              >
                <div className="h-7 w-7 rounded-t-md border-x border-t border-sky-400/40 bg-gradient-to-b from-blue-600/40 to-sky-500/20" />
                <div className="h-3 w-3 rounded-full border border-sky-300/60 bg-slate-900" />
              </div>

              <div
                onPointerMove={handleCardMove}
                onPointerLeave={resetCardTilt}
                data-cursor="interactive"
                style={{ perspective: "1000px" }}
                className="w-full max-w-sm"
              >
                <div
                  style={{
                    transform: prefersReduced
                      ? "none"
                      : `rotateX(${cardTilt.rx}deg) rotateY(${cardTilt.ry}deg)`,
                    backgroundImage: `radial-gradient(circle at ${cardTilt.gx}% ${cardTilt.gy}%, rgba(56,189,248,0.18), transparent 60%)`,
                  }}
                  className="glass-panel relative overflow-hidden rounded-3xl p-6 transition-transform duration-200 ease-out"
                >
                  <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-widest text-slate-400">
                    <span>DEV PASS // 2026</span>
                    <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] text-emerald-300 ring-1 ring-emerald-400/30">
                      B.TECH CSE
                    </span>
                  </div>

                  {/* Geometric Avatar Crest */}
                  <div className="my-6 flex items-center gap-4">
                    <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-sky-400/35 bg-gradient-to-br from-blue-950 via-slate-900 to-sky-950 shadow-inner">
                      <span className="font-display text-2xl font-bold tracking-tight text-sky-300">
                        {portfolioConfig.identity.monogram}
                      </span>
                      <span className="absolute -bottom-1.5 -right-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-sky-400 text-slate-950 shadow">
                        <Cpu className="h-3.5 w-3.5" />
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-xl font-semibold text-white">
                        {portfolioConfig.identity.name}
                      </h3>
                      <p className="text-xs font-medium text-sky-300">
                        {portfolioConfig.identity.roleHeadline}
                      </p>
                      <p className="mt-1 font-mono-tech text-[11px] text-slate-400">
                        {portfolioConfig.identity.handle}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2.5 rounded-2xl border border-slate-800/90 bg-[#040917]/80 p-4 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Program</span>
                      <span className="font-medium text-slate-200">
                        B.Tech CSE · Year 1
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Core Stack</span>
                      <span className="font-medium text-sky-300">
                        Web · Python · C
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Location</span>
                      <span className="font-medium text-slate-200">
                        {portfolioConfig.identity.locationLabel}
                      </span>
                    </div>
                  </div>

                  {/* Stylized Barcode Footer (MIKO MILLER nod) */}
                  <div className="mt-5 flex items-center justify-between border-t border-slate-800/80 pt-4">
                    <span className="font-mono-tech text-[10px] tracking-[0.22em] text-slate-500">
                      ID-CSE-001-2026
                    </span>
                    <div aria-hidden="true" className="flex h-4 items-center gap-[2px]">
                      {[3, 1, 2, 1, 3, 2, 1, 2, 1, 3, 1, 2].map((w, i) => (
                        <span
                          key={i}
                          className="h-full bg-sky-400/50"
                          style={{ width: `${w * 2}px` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Editorial Bio, Objective, Education & Achievements */}
          <div className="space-y-6 lg:col-span-7">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45 }}
              className="glass-panel rounded-3xl p-6 sm:p-8"
            >
              <div className="space-y-4 text-base leading-relaxed text-slate-300">
                {portfolioConfig.about.bioParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-sky-400/15 bg-slate-950/50 p-4">
                  <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-300">
                    <Target className="h-4 w-4" />
                    <span>Career Objective</span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-300">
                    {portfolioConfig.about.careerObjective}
                  </p>
                </div>

                <div className="rounded-2xl border border-sky-400/15 bg-slate-950/50 p-4">
                  <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-300">
                    <GraduationCap className="h-4 w-4" />
                    <span>Current Education</span>
                  </div>
                  <p className="text-xs font-medium text-white">
                    {portfolioConfig.education[0]?.degree}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    {portfolioConfig.education[0]?.institution}
                  </p>
                </div>
              </div>

              {/* Interests */}
              <div className="mt-6">
                <div className="mb-3 flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-slate-400">
                  <Sparkles className="h-3.5 w-3.5 text-sky-400" />
                  <span>Interests &amp; Focus Areas</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {portfolioConfig.about.interests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-full border border-sky-400/20 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-200"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* KPI Achievement Tiles (Verkas / Monobuild inspired) */}
            <div className="grid gap-4 sm:grid-cols-3">
              {portfolioConfig.about.achievements.map((item) => (
                <div
                  key={item.label}
                  className="glass-panel glass-panel-hover rounded-2xl p-5"
                >
                  <div className="flex items-baseline justify-between">
                    <span className="font-display text-3xl font-bold text-white">
                      {item.metric}
                    </span>
                    <span className="h-5 w-[3px] rounded-full bg-sky-400" />
                  </div>
                  <p className="mt-2 text-sm font-semibold text-sky-300">
                    {item.label}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
