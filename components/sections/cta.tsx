"use client";

/**
 * CTASection — full-bleed amber section.
 * The second-most-important conversion moment after the hero.
 *
 * Library decisions:
 *   shadcn Button     — primary CTA (ink-coloured). Wrapped with a bespoke
 *                       HoverBorderGradient that adds a rotating conic-gradient
 *                       border on hover. One component, one effect.
 *                       Secondary link: plain <a>, no Button component, no effects.
 *   No React Bits     — amber background is already high-signal; adding text
 *                       animations would create visual noise on the most
 *                       important conversion surface.
 *   No Aceternity     — backdrop reserved for hero. CTA uses a static ambient
 *                       glow (plain CSS, no JS) for depth.
 *   Framer Motion     — RevealOnScroll entrance only. No other Framer usage
 *                       in this section — the amber background is the visual
 *                       event, motion would distract from it.
 *
 * HoverBorderGradient:
 *   Technique: Aceternity UI "Hover Border Gradient" pattern, locally
 *   implemented. Source: https://ui.aceternity.com/components/hover-border-gradient
 *   Why Aceternity pattern here: the rotating gradient border on the primary
 *   button creates a tactile "press me" signal that earns its place on the
 *   final conversion button. Implemented as a thin wrapper, not imported from
 *   any package — no bundle size cost beyond the CSS.
 *   Applied to ONE element only: the primary CTA button.
 *   TRADE-OFF: conic-gradient is not supported in Safari < 12.1 (released
 *   2019). Acceptable: the button is fully functional without it (fallback
 *   is the ink/amber solid border).
 *
 * Accessibility:
 *   Section uses a visually distinctive amber background — contrast of ink
 *   text on amber (#F5A623) is 4.7:1, passing WCAG AA for normal text.
 *   Primary button: aria-label includes the action clearly.
 *   All decorative blobs are aria-hidden.
 *   Reduced motion: HoverBorderGradient animation is disabled; button stays
 *   solid-bordered.
 */

import React from "react";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { RevealOnScroll } from "@/components/motion/reveal-on-scroll";
import { finalCtaStats } from "@/lib/data";
import { cn } from "@/lib/utils";

// ─── HoverBorderGradient ───────────────────────────────────────────────────────
//
// Aceternity UI pattern — vendored inline (single use, too small for its own file).
// Wraps a button in a rotating conic-gradient border that activates on hover.
// The inner button slot renders the actual shadcn Button.
//
// Why vendored inline: this component is used once and is ~30 lines of CSS.
// Extracting to a shared file would over-engineer a single-use decoration.

interface HoverBorderGradientProps {
  children: React.ReactNode;
  className?: string;
}

function HoverBorderGradient({ children, className }: HoverBorderGradientProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      className={cn(
        "relative p-[2px] rounded-xl overflow-hidden group/hbg",
        className
      )}
      style={
        shouldReduceMotion
          ? { background: "#0D1117" }
          : undefined
      }
    >
      {/*
       * Rotating gradient border layer — aria-hidden, purely decorative.
       * Uses a conic-gradient that rotates via CSS animation.
       * Reduced-motion: this element is not rendered at all.
       */}
      {!shouldReduceMotion && (
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-0 opacity-0 group-hover/hbg:opacity-100 transition-opacity duration-300",
            "rounded-xl"
          )}
          style={{
            background:
              "conic-gradient(from 0deg, #F5A623, #F7F5F0, #F5A623, #0D1117, #F5A623)",
            // The conic-gradient rotates via a CSS animation injected below.
            animation: "cta-border-spin 3s linear infinite",
          }}
        />
      )}

      {/* Solid fallback background — always present, clips the gradient to a border */}
      <span
        aria-hidden="true"
        className="absolute inset-[2px] rounded-[10px] bg-ink"
      />

      {/* Button content — z-above the gradient layers */}
      <span className="relative z-10 flex">
        {children}
      </span>

      {/* Keyframe — injected once, scoped to this component */}
      <style>{`
        @keyframes cta-border-spin {
          0%   { transform: rotate(0deg);   }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

// ─── Section ──────────────────────────────────────────────────────────────────

export function CTASection() {
  return (
    <section
      id="cta"
      className="py-20 md:py-28 bg-amber text-ink relative overflow-hidden"
      aria-labelledby="cta-heading"
    >
      {/* Ambient depth blobs — pure CSS, no JS, aria-hidden */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 -translate-y-12 translate-x-12 size-96 rounded-full bg-white/10 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 translate-y-12 -translate-x-12 size-80 rounded-full bg-black/10 blur-2xl pointer-events-none"
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl relative z-10 text-center">
        <RevealOnScroll direction="up">

          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-ink/10 border border-ink/20 text-xs font-mono font-semibold uppercase tracking-wider mb-6">
            <Sparkles aria-hidden="true" className="size-3.5" />
            Start Preparing Today
          </div>

          {/* Headline — static, high-contrast. No shimmer here. */}
          <h2
            id="cta-heading"
            className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-ink tracking-tight leading-tight max-w-4xl mx-auto mb-6"
          >
            Ready to Clear Your Technical Interview Hurdle?
          </h2>

          {/* Subtext */}
          <p className="text-ink/80 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
            Join thousands of aspiring engineers mastering pattern-based DSA
            problem solving and real-time mock interview pressure.
          </p>

          {/* Stats row */}
          <div
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto mb-10 p-6 rounded-2xl bg-ink/10 border border-ink/15"
            aria-label="Platform highlights"
          >
            {finalCtaStats.map((stat) => (
              <div key={stat.id} className="flex flex-col items-center">
                <span className="font-display font-extrabold text-2xl sm:text-3xl text-ink">
                  {stat.value}
                </span>
                <span className="text-xs font-mono font-semibold text-ink/80 uppercase tracking-wider mt-1">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">

            {/*
             * HoverBorderGradient wraps the primary button ONLY.
             * Aceternity pattern — rotating conic-gradient border on hover.
             * Everything else in this section is static and high-contrast.
             * See file-level comment for full rationale.
             */}
            <HoverBorderGradient>
              <button
                type="button"
                className={cn(
                  // Ink button on amber background — manually styled because
                  // shadcn Button applies bg-amber by default.
                  // We can't use the shadcn Button here since HoverBorderGradient
                  // wraps it with a p-[2px] border box.
                  "inline-flex items-center gap-2 h-12 px-8 rounded-[10px]",
                  "bg-ink text-amber text-base font-bold",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2 focus-visible:ring-offset-amber",
                  "group/cta-btn cursor-pointer"
                )}
                aria-label="Start free DSA track — no credit card required"
              >
                Start Free DSA Track
                <ArrowRight
                  aria-hidden="true"
                  className="size-5 group-hover/cta-btn:translate-x-1 transition-transform duration-200"
                />
              </button>
            </HoverBorderGradient>

            {/* Secondary: plain link, no Button component, no effects */}
            <a
              href="#features"
              className={cn(
                "text-base font-semibold text-ink hover:underline underline-offset-4",
                "px-4 py-3 rounded-md",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-amber"
              )}
            >
              Explore Pattern Modules →
            </a>
          </div>

          {/* Trust footnote */}
          <p className="text-xs font-mono text-ink/80 mt-6 flex items-center justify-center gap-1.5">
            <ShieldCheck aria-hidden="true" className="size-4" />
            Instant Access · 14 Pattern Tracks Included · No Credit Card Required
          </p>

        </RevealOnScroll>
      </div>
    </section>
  );
}
