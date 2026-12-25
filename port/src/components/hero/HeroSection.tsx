"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDown, ArrowUpRight, Download, Mail } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { portfolioConfig } from "@/config/portfolio";
import { HeroCanvasLoader } from "./HeroCanvasLoader";

interface HeroSectionProps {
  onOpenResume: () => void;
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  const prefersReduced = useReducedMotion();
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: "power3.out",
        delay: 0.15,
      });
    }, rootRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  const handleResumeClick = () => {
    if (
      portfolioConfig.identity.hasUploadedResumePdf &&
      portfolioConfig.identity.resumePdfPath
    ) {
      const link = document.createElement("a");
      link.href = portfolioConfig.identity.resumePdfPath;
      link.download = "Resume.pdf";
      link.click();
      return;
    }
    onOpenResume();
  };

  return (
    <section
      id="home"
      ref={rootRef}
      className="relative flex min-h-screen items-center overflow-hidden pb-16 pt-28 sm:pt-32"
    >
      {/* ATMOS + Monolith inspired deep navy atmospheric backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 architectural-grid"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[540px] w-[760px] -translate-x-1/2 rounded-full bg-blue-600/18 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-[380px] w-[520px] rounded-full bg-sky-500/10 blur-[110px]"
      />

      {/* Ghosted editorial background wordmark inspired by MONOBUILD */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-24 hidden select-none justify-center overflow-hidden lg:flex"
      >
        <span className="font-display text-[13vw] font-bold uppercase leading-none tracking-tighter text-white/[0.025]">
          DEVELOPER
        </span>
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left Content Column */}
        <div className="lg:col-span-6">
          <div className="hero-stagger mb-5 inline-flex items-center gap-2.5 rounded-full border border-sky-400/25 bg-sky-500/10 px-3.5 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-sky-300">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
            <span>{portfolioConfig.identity.degreeBadge}</span>
          </div>

          <h1 className="hero-stagger font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {portfolioConfig.identity.name}
            <span className="mt-2 block text-2xl font-normal text-slate-200 sm:text-3xl lg:text-[2.15rem]">
              Computer Science Student &amp;{" "}
              <span className="font-serif-italic text-sky-400">
                Web Developer
              </span>
            </span>
          </h1>

          <p className="hero-stagger mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {portfolioConfig.identity.shortIntro}
          </p>

          {/* Working Hero Action Buttons */}
          <div className="hero-stagger mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="btn-chamfer inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/60 transition hover:brightness-110"
            >
              <span>View Projects</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={handleResumeClick}
              className="glass-panel inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-slate-100 transition hover:border-sky-400/50 hover:text-sky-200"
            >
              <Download className="h-4 w-4 text-sky-400" />
              <span>Download Resume</span>
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 px-5 py-3 text-sm font-medium text-slate-300 transition hover:border-sky-400/50 hover:text-white"
            >
              <Mail className="h-4 w-4 text-sky-400" />
              <span>Contact Me</span>
            </a>
          </div>

          {/* Editorial telemetry strip inspired by Impasto & ATMOS */}
          <div className="hero-stagger mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-slate-800/80 pt-5 font-mono-tech text-[11px]">
            <div>
              <p className="text-slate-500">FOCUS</p>
              <p className="mt-1 text-slate-200">Web · Python · AI</p>
            </div>
            <div>
              <p className="text-slate-500">LOCATION</p>
              <p className="mt-1 text-slate-200">
                {portfolioConfig.identity.locationLabel}
              </p>
            </div>
            <div>
              <p className="text-slate-500">STATUS</p>
              <p className="mt-1 text-emerald-400">Open to Build</p>
            </div>
          </div>
        </div>

        {/* Right Interactive 3D Laptop Canvas */}
        <div className="hero-stagger lg:col-span-6">
          <div className="glass-panel relative overflow-hidden rounded-3xl p-2 sm:p-3">
            <div className="flex items-center justify-between px-3 pt-2 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-slate-400">
              <span>INTERACTIVE 3D WORKSPACE</span>
              <span className="text-sky-300">MOVE POINTER TO ORBIT</span>
            </div>
            <HeroCanvasLoader />
          </div>
        </div>
      </div>

      {/* Bottom Scroll Cue (Monolith / Impasto inspired) */}
      <a
        href="#about"
        aria-label="Scroll to About Me section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.25em] text-slate-400 transition hover:text-sky-300 sm:flex"
      >
        <span>SCROLL</span>
        <ArrowDown className="h-3.5 w-3.5 animate-bounce text-sky-400" />
      </a>
    </section>
  );
}
