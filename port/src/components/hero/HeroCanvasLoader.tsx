"use client";

import dynamic from "next/dynamic";
import { Component, type ReactNode, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Box, Layers } from "lucide-react";
import { HeroFallback2D } from "./HeroFallback2D";

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => <HeroFallback2D />,
});

class WebGLErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function detectWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

export function HeroCanvasLoader() {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [hasWebGL, setHasWebGL] = useState<boolean | null>(null);
  const [manual2D, setManual2D] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setHasWebGL(detectWebGL());

    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setPointer({ x: nx, y: ny });
  };

  const handlePointerLeave = () => {
    setPointer({ x: 0, y: 0 });
  };

  const showFallback =
    prefersReduced || manual2D || hasWebGL === false || !inView;

  const fallbackReason =
    hasWebGL === false
      ? "no-webgl"
      : prefersReduced
      ? "reduced-motion"
      : manual2D
      ? "manual"
      : undefined;

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      data-cursor="interactive"
      className="relative h-[360px] w-full sm:h-[440px] lg:h-[540px]"
    >
      {/* Subtle radial backlight behind the laptop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full bg-radial from-blue-600/20 via-sky-500/5 to-transparent blur-2xl"
      />

      {/* Mode toggle for accessibility / battery saving */}
      {hasWebGL && !prefersReduced && (
        <button
          type="button"
          onClick={() => setManual2D((v) => !v)}
          className="glass-panel absolute right-3 top-3 z-20 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono-tech text-[11px] text-slate-300 transition hover:border-sky-400/50 hover:text-white"
          title="Toggle between 3D WebGL scene and lightweight 2D view"
        >
          {manual2D ? (
            <>
              <Box className="h-3.5 w-3.5 text-sky-400" />
              <span>Enable 3D</span>
            </>
          ) : (
            <>
              <Layers className="h-3.5 w-3.5 text-sky-400" />
              <span>2D Fallback</span>
            </>
          )}
        </button>
      )}

      {showFallback ? (
        <HeroFallback2D reason={fallbackReason} />
      ) : (
        <WebGLErrorBoundary fallback={<HeroFallback2D reason="no-webgl" />}>
          <HeroScene pointer={pointer} />
        </WebGLErrorBoundary>
      )}
    </div>
  );
}
