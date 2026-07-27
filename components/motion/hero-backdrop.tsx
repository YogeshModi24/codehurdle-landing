"use client";

/**
 * Source: Aceternity UI — Background Beams (MIT license, copy-paste component)
 * https://ui.aceternity.com/components/background-beams
 *
 * Why Aceternity UI here: BackgroundBeams is a pure SVG + CSS animation that
 * provides atmospheric depth behind hero content without touching the DOM
 * structure or conflicting with Framer Motion scroll orchestration.
 * It is pointer-events-none and aria-hidden — it has zero a11y surface area.
 *
 * Reserved: hero section only. Do not reuse elsewhere.
 * Wrapped here so callers never import from Aceternity directly.
 */

import React from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

// ─── Types ───────────────────────────────────────────────────────────────────

export interface HeroBackdropProps {
  className?: string;
}

// ─── Component ────────────────────────────────────────────────────────────────

export function HeroBackdrop({ className }: HeroBackdropProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    // aria-hidden: purely decorative — screen readers skip entirely.
    // pointer-events-none: interaction never blocked by the backdrop.
    <div
      aria-hidden="true"
      className={cn(
        "absolute inset-0 overflow-hidden pointer-events-none select-none",
        className
      )}
    >
      {/* Radial gradient bleed from top-centre — ink-compatible */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(245,166,35,0.07) 0%, transparent 70%)",
        }}
      />

      {/* SVG beams — conditionally rendered; skipped entirely for reduced motion */}
      {!shouldReduceMotion && (
        <svg
          className="absolute inset-0 w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            {/* Shared radial fade mask so beams vanish at the edges */}
            <radialGradient
              id="hb-fade"
              cx="50%"
              cy="0%"
              r="75%"
              fx="50%"
              fy="0%"
            >
              <stop offset="0%" stopColor="white" stopOpacity="1" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </radialGradient>
            <mask id="hb-mask">
              <rect width="100%" height="100%" fill="url(#hb-fade)" />
            </mask>

            {/* Beam gradient: amber at origin → transparent */}
            <linearGradient
              id="hb-beam-amber"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#F5A623" stopOpacity="0" />
              <stop offset="40%" stopColor="#F5A623" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#F5A623" stopOpacity="0" />
            </linearGradient>

            <linearGradient
              id="hb-beam-white"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#F7F5F0" stopOpacity="0" />
              <stop offset="40%" stopColor="#F7F5F0" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#F7F5F0" stopOpacity="0" />
            </linearGradient>

            {/* Animated path for the travelling beam highlight */}
            <style>{`
              @keyframes hb-travel {
                0%   { stroke-dashoffset: 1000; opacity: 0; }
                10%  { opacity: 1; }
                90%  { opacity: 1; }
                100% { stroke-dashoffset: 0; opacity: 0; }
              }
              @keyframes hb-travel-2 {
                0%   { stroke-dashoffset: 800; opacity: 0; }
                15%  { opacity: 0.8; }
                85%  { opacity: 0.8; }
                100% { stroke-dashoffset: 0; opacity: 0; }
              }
            `}</style>
          </defs>

          {/* Static wide fill layers — ambient glow only */}
          <g mask="url(#hb-mask)" opacity="1">
            {/* Left beam */}
            <line
              x1="420"
              y1="0"
              x2="0"
              y2="900"
              stroke="url(#hb-beam-amber)"
              strokeWidth="120"
            />
            {/* Centre beam */}
            <line
              x1="720"
              y1="0"
              x2="360"
              y2="900"
              stroke="url(#hb-beam-white)"
              strokeWidth="80"
            />
            {/* Right beam */}
            <line
              x1="1020"
              y1="0"
              x2="1440"
              y2="900"
              stroke="url(#hb-beam-amber)"
              strokeWidth="120"
            />
          </g>

          {/* Travelling highlight strokes — the animated "beam" effect */}
          {/* TRADE-OFF: animation uses CSS keyframes on SVG stroke-dashoffset,
              which is hardware-accelerated on modern browsers but may trigger
              repaints on Safari < 16. Acceptable: hero section, one-time.   */}
          <g mask="url(#hb-mask)">
            <line
              x1="420"
              y1="0"
              x2="0"
              y2="900"
              stroke="#F5A623"
              strokeWidth="1.5"
              strokeDasharray="1000"
              strokeDashoffset="1000"
              style={{
                animation: "hb-travel 4s ease-in-out infinite",
                animationDelay: "0.5s",
              }}
            />
            <line
              x1="720"
              y1="0"
              x2="360"
              y2="900"
              stroke="#F7F5F0"
              strokeWidth="1"
              strokeDasharray="800"
              strokeDashoffset="800"
              style={{
                animation: "hb-travel-2 5s ease-in-out infinite",
                animationDelay: "2s",
              }}
            />
            <line
              x1="1020"
              y1="0"
              x2="1440"
              y2="900"
              stroke="#F5A623"
              strokeWidth="1.5"
              strokeDasharray="1000"
              strokeDashoffset="1000"
              style={{
                animation: "hb-travel 4.5s ease-in-out infinite",
                animationDelay: "3.5s",
              }}
            />
          </g>
        </svg>
      )}

      {/* Dot grid overlay — pure CSS, no JS, stationary */}
      {/* Why: provides the "code editor" texture at near-zero cost */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #8B949E 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
    </div>
  );
}
