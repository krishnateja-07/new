"use client";

import Image from "next/image";
import type { ProjectItem } from "@/config/portfolio";

interface ProjectPreviewGraphicProps {
  project: ProjectItem;
}

/**
 * Renders a real project screenshot when `screenshotPath` is set in portfolio.ts,
 * or falls back to a bespoke, crisp interactive vector UI preview for each project.
 */
export function ProjectPreviewGraphic({ project }: ProjectPreviewGraphicProps) {
  if (project.screenshotPath && project.screenshotPath.trim() !== "") {
    return (
      <div className="relative h-48 w-full overflow-hidden rounded-xl border border-sky-400/20 bg-slate-950">
        <Image
          src={project.screenshotPath}
          alt={`${project.title} screenshot`}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div className="relative h-48 w-full overflow-hidden rounded-xl border border-sky-400/20 bg-gradient-to-br from-[#060d22] via-[#091636] to-[#0b214d] p-3.5">
      {/* Window chrome */}
      <div className="mb-3 flex items-center justify-between border-b border-sky-400/15 pb-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-slate-500" />
          <span className="h-2 w-2 rounded-full bg-slate-500" />
          <span className="h-2 w-2 rounded-full bg-sky-400" />
        </div>
        <span className="font-mono-tech text-[10px] uppercase tracking-wider text-sky-300/80">
          {project.title}
        </span>
      </div>

      {project.visualKey === "stocksherpa" && (
        <div className="space-y-2 font-mono-tech text-[10px]">
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-lg bg-slate-950/80 p-2 ring-1 ring-sky-400/20">
              <p className="text-slate-400">SKUs</p>
              <p className="mt-0.5 text-sm font-bold text-white">45</p>
            </div>
            <div className="rounded-lg bg-slate-950/80 p-2 ring-1 ring-sky-400/20">
              <p className="text-slate-400">VALUATION</p>
              <p className="mt-0.5 text-sm font-bold text-sky-300">₹84K</p>
            </div>
            <div className="rounded-lg bg-rose-950/40 p-2 ring-1 ring-rose-400/30">
              <p className="text-rose-300">ALERTS</p>
              <p className="mt-0.5 text-sm font-bold text-rose-200">3 LOW</p>
            </div>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-slate-950/75 px-2.5 py-2 ring-1 ring-slate-800">
            <span className="text-slate-200">Atta (5kg) · Qty: 2</span>
            <span className="rounded bg-rose-500/20 px-1.5 py-0.5 text-[9px] text-rose-300">
              LOW STOCK · PO READY
            </span>
          </div>
        </div>
      )}

      {project.visualKey === "askyourdata" && (
        <div className="space-y-2.5 font-mono-tech text-[10px]">
          <div className="flex items-center justify-between rounded-lg bg-slate-950/80 px-2.5 py-1.5 text-sky-300 ring-1 ring-sky-400/20">
            <span>&gt; &quot;Show revenue &amp; IQR outliers&quot;</span>
            <span className="text-emerald-400">PYTHON OK</span>
          </div>
          <div className="flex h-20 items-end gap-2 rounded-lg bg-slate-950/70 p-2.5 ring-1 ring-slate-800">
            {[42, 68, 54, 92, 76, 84, 62].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t bg-gradient-to-t from-blue-600 to-sky-400 transition-all duration-300 group-hover:brightness-110"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      )}

      {project.visualKey === "garden" && (
        <div className="space-y-2 font-mono-tech text-[10px]">
          <div className="grid grid-cols-4 gap-1.5">
            {[
              "TOMATO",
              "BASIL",
              "MINT",
              "PEPPER",
              "SPINACH",
              "MARIGOLD",
              "CARROT",
              "KALE",
            ].map((crop, idx) => (
              <div
                key={crop}
                className={`rounded-md p-1.5 text-center text-[9px] ring-1 ${
                  idx % 2 === 0
                    ? "bg-emerald-500/15 text-emerald-300 ring-emerald-400/30"
                    : "bg-sky-500/10 text-sky-200 ring-sky-400/20"
                }`}
              >
                {crop}
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between rounded-md bg-slate-950/75 px-2.5 py-1.5 text-slate-300">
            <span>PLOT B · SUNLIGHT 6h+</span>
            <span className="text-emerald-400">WATERING SCHEDULED</span>
          </div>
        </div>
      )}

      {project.visualKey === "sipstreak" && (
        <div className="flex items-center justify-between gap-3 pt-1 font-mono-tech text-[10px]">
          <div className="flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-full border-4 border-sky-400/70 bg-slate-950/80 shadow-[0_0_24px_rgba(56,189,248,0.2)]">
            <span className="text-lg font-bold text-white">2.4L</span>
            <span className="text-[9px] text-sky-300">85% GOAL</span>
          </div>
          <div className="flex-1 space-y-2">
            <div className="rounded-lg bg-slate-950/80 p-2 ring-1 ring-sky-400/20">
              <span className="text-slate-400">ACTIVE STREAK</span>
              <p className="text-sm font-bold text-cyan-300">14 DAYS</p>
            </div>
            <div className="flex gap-1.5">
              {["+250ml", "+500ml"].map((pill) => (
                <span
                  key={pill}
                  className="rounded-full bg-blue-600/30 px-2 py-1 text-[9px] text-sky-200 ring-1 ring-sky-400/30"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {project.visualKey === "club" && (
        <div className="space-y-2 font-mono-tech text-[10px]">
          <div className="flex items-center justify-between rounded-lg bg-slate-950/80 px-2.5 py-1.5 ring-1 ring-sky-400/20">
            <span className="text-slate-200">HACK NIGHT · RSVP</span>
            <span className="text-sky-300">64 / 80 SEATS</span>
          </div>
          <div className="space-y-1.5">
            {[
              { name: "Web Dev Wing", status: "CHECKED IN" },
              { name: "AI & Python Guild", status: "ACTIVE" },
            ].map((row) => (
              <div
                key={row.name}
                className="flex items-center justify-between rounded-md bg-slate-950/70 px-2.5 py-1.5 ring-1 ring-slate-800"
              >
                <span className="text-slate-300">{row.name}</span>
                <span className="text-emerald-400">{row.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
