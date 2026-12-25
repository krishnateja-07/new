"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Code2, Cpu, GitBranch, Globe, Layers, Terminal } from "lucide-react";
import { portfolioConfig, type SkillItem } from "@/config/portfolio";

const CATEGORY_FILTERS = ["All", "Frontend", "Programming", "Tools"] as const;

function getSkillIcon(id: string) {
  switch (id) {
    case "html":
      return <Globe className="h-5 w-5" />;
    case "css":
      return <Layers className="h-5 w-5" />;
    case "javascript":
      return <Code2 className="h-5 w-5" />;
    case "python":
      return <Terminal className="h-5 w-5" />;
    case "c-lang":
      return <Cpu className="h-5 w-5" />;
    default:
      return <GitBranch className="h-5 w-5" />;
  }
}

function SkillCard3D({ skill, index }: { skill: SkillItem; index: number }) {
  const prefersReduced = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 12,
      ry: (px - 0.5) * 12,
      gx: px * 100,
      gy: py * 100,
    });
  };

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      style={{ perspective: "900px" }}
      onPointerMove={handleMove}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 })}
      data-cursor="interactive"
    >
      <div
        style={{
          transform: prefersReduced
            ? "none"
            : `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          backgroundImage: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(56,189,248,0.16), transparent 55%)`,
        }}
        className="glass-panel glass-panel-hover flex h-full flex-col justify-between rounded-2xl p-6 transition-transform duration-200 ease-out"
      >
        <div>
          <div className="flex items-start justify-between gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/25 bg-blue-950/70 text-sky-300">
              {getSkillIcon(skill.id)}
            </div>
            <span className="rounded-full border border-slate-700/80 bg-slate-900/80 px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-wider text-slate-300">
              {skill.category}
            </span>
          </div>

          <h3 className="mt-5 font-display text-xl font-semibold text-white">
            {skill.name}
          </h3>
          <p className="mt-0.5 font-mono-tech text-xs text-sky-400">
            {skill.level}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            {skill.summary}
          </p>
        </div>

        <div className="mt-6 space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {skill.highlights.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-slate-900/90 px-2.5 py-1 font-mono-tech text-[11px] text-slate-300 ring-1 ring-slate-800"
              >
                {tag}
              </span>
            ))}
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between font-mono-tech text-[11px] text-slate-400">
              <span>PROFICIENCY</span>
              <span className="text-sky-300">{skill.proficiency}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800/90">
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-600 to-sky-400"
                style={{ width: `${skill.proficiency}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function SkillsSection() {
  const [filter, setFilter] =
    useState<(typeof CATEGORY_FILTERS)[number]>("All");

  const visibleSkills =
    filter === "All"
      ? portfolioConfig.skills
      : portfolioConfig.skills.filter((s) => s.category === filter);

  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-slate-800/80 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-sky-400">
              (02) CORE SKILLS
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Technical{" "}
              <span className="font-serif-italic font-normal text-sky-400">
                Toolkit
              </span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="glass-panel inline-flex flex-wrap gap-1 rounded-full p-1"
          >
            {CATEGORY_FILTERS.map((cat) => {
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

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleSkills.map((skill, index) => (
            <SkillCard3D key={skill.id} skill={skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
