"use client";

import { portfolioConfig } from "@/config/portfolio";

interface HeroFallback2DProps {
  reason?: "reduced-motion" | "no-webgl" | "manual";
}

/**
 * Lightweight 2D architectural fallback when WebGL is unavailable
 * or when prefers-reduced-motion is enabled.
 */
export function HeroFallback2D({ reason }: HeroFallback2DProps) {
  return (
    <div className="relative flex h-full w-full items-center justify-center p-4">
      {/* Subtle geometric orbit rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-72 w-72 rounded-full border border-sky-400/20 sm:h-88 sm:w-88"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-56 w-56 rotate-45 rounded-3xl border border-blue-500/20"
      />

      {/* Crisp 2D Glass Laptop Representation */}
      <div className="relative z-10 w-full max-w-md">
        <div className="glass-panel rounded-2xl p-4 shadow-2xl">
          <div className="mb-3 flex items-center justify-between border-b border-sky-400/15 pb-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            </div>
            <span className="font-mono-tech text-[10px] tracking-wider text-sky-300">
              {portfolioConfig.identity.degreeBadge}
            </span>
          </div>

          <div className="space-y-2 rounded-xl bg-[#040814]/90 p-4 font-mono-tech text-xs leading-relaxed">
            <p className="text-sky-400">
              const <span className="text-slate-100">student</span> = {"{"}
            </p>
            <p className="pl-4 text-slate-300">
              name: <span className="text-cyan-300">&quot;{portfolioConfig.identity.name}&quot;</span>,
            </p>
            <p className="pl-4 text-slate-300">
              focus: <span className="text-blue-300">[&quot;Web&quot;, &quot;Python&quot;, &quot;AI&quot;]</span>,
            </p>
            <p className="pl-4 text-slate-300">
              status: <span className="text-emerald-400">&quot;BUILDING&quot;</span>
            </p>
            <p className="text-sky-400">{"}"};</p>
          </div>
        </div>

        {/* Laptop base bevel */}
        <div className="mx-auto mt-1 h-3 w-[94%] rounded-b-xl border border-t-0 border-sky-400/20 bg-slate-900/90" />

        {reason && (
          <p className="mt-3 text-center font-mono-tech text-[11px] text-slate-400">
            {reason === "no-webgl"
              ? "2D lightweight view active (WebGL unavailable)"
              : reason === "reduced-motion"
              ? "2D calm view active (reduced motion enabled)"
              : "2D lightweight preview mode"}
          </p>
        )}
      </div>
    </div>
  );
}
