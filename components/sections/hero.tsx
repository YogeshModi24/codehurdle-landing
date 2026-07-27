"use client";

/**
 * HeroSection — the single most scrutinized moment on the page.
 *
 * Bundle discipline:
 *   HeroBackdrop is dynamically imported with `ssr: false` and a CSS radial gradient
 *   fallback so initial paint is fast and initial HTML JS payload stays low.
 *
 * Animation source map (strict one-source-per-element rule):
 *   HeroBackdrop beams    → Aceternity (CSS keyframe, aria-hidden, decorative)
 *   Badge                 → Framer Motion whileInView (delay 0.05s)
 *   Headline text         → Framer Motion whileInView (delay 0.15s)
 *   "Hurdle in 30 Days."  → React Bits AnimatedHeading (CSS shimmer, AFTER entrance)
 *   Subheadline           → Framer Motion whileInView (delay 0.3s)
 *   CTA buttons           → Framer Motion whileInView (delay 0.45s)
 *   JudgeRunner card      → Framer Motion whileInView (delay 0.2s, right column offset)
 *   JudgeRunner ticks     → Framer Motion internal stagger (starts 1.2s after mount)
 *   StatCards row         → RevealOnScroll with 100ms per-card stagger (scroll-triggered)
 */

import React from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";

import { heroCopy, heroStats } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { StatCard } from "@/components/shared/stat-card";
import { AnimatedHeading } from "@/components/motion/animated-heading";
import { JudgeRunner } from "@/components/motion/judge-runner";
import { RevealOnScroll } from "@/components/motion/reveal-on-scroll";
import { cn } from "@/lib/utils";

// ─── Dynamic Import for HeroBackdrop (Aceternity wrapper) ──────────────────────
// Uses a lightweight static CSS gradient fallback on initial paint before hydration.
const HeroBackdrop = dynamic(
  () => import("@/components/motion/hero-backdrop").then((mod) => mod.HeroBackdrop),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(245,166,35,0.07) 0%, transparent 70%)",
        }}
      />
    ),
  }
);

// ─── Shared motion config ─────────────────────────────────────────────────────

const EASE = [0.21, 0.47, 0.32, 0.98] as const;

function useEntranceVariants(delay: number) {
  const shouldReduceMotion = useReducedMotion();
  return {
    initial: shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay, ease: EASE },
  };
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function HeroHeadline() {
  return (
    <h1
      className="font-display font-extrabold tracking-tight leading-[1.08] text-white"
      style={{ fontSize: "clamp(2rem, 5vw, 3.75rem)" }}
    >
      <span>Clear the Technical Interview </span>
      <AnimatedHeading
        as="span"
        speed={3500}
        className="font-display font-extrabold tracking-tight leading-[1.08] block sm:inline"
      >
        Hurdle in 30 Days.
      </AnimatedHeading>
    </h1>
  );
}

// ─── Main section ─────────────────────────────────────────────────────────────

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  const badgeMotion = useEntranceVariants(0.05);
  const headlineMotion = useEntranceVariants(0.15);
  const subMotion = useEntranceVariants(0.3);
  const ctaMotion = useEntranceVariants(0.45);

  return (
    <section
      id="hero"
      className="relative min-h-[calc(100svh-4rem)] flex flex-col justify-center overflow-hidden bg-ink"
      aria-labelledby="hero-headline"
    >
      {/* HeroBackdrop dynamically loaded with CSS radial fallback */}
      <HeroBackdrop className="z-0" />

      {/* ── Foreground ── */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-20 md:py-28">

        {/* ── Two-column grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* ── Left column: copy ── */}
          <div className="lg:col-span-6 xl:col-span-5 flex flex-col space-y-6">

            {/* Badge */}
            <motion.div {...badgeMotion}>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-amber/30 bg-amber-dim font-mono text-xs font-semibold text-amber tracking-wide">
                <span aria-hidden="true">⚡</span>
                {heroCopy.badge.replace("⚡ ", "")}
                <ChevronRight aria-hidden="true" className="size-3.5 opacity-60" />
              </span>
            </motion.div>

            {/* Headline */}
            <motion.div {...headlineMotion} id="hero-headline">
              <HeroHeadline />
            </motion.div>

            {/* Subheadline */}
            <motion.p
              {...subMotion}
              className="text-slate text-base sm:text-lg leading-relaxed max-w-lg"
            >
              {heroCopy.subheadline}
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              {...ctaMotion}
              className="flex flex-col sm:flex-row gap-3 pt-2"
            >
              <Button
                size="lg"
                className="group text-base px-7"
                aria-label={heroCopy.primaryCta}
              >
                {heroCopy.primaryCta}
                <ArrowRight
                  aria-hidden="true"
                  className="size-5 ml-1 group-hover:translate-x-1 transition-transform duration-200"
                />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="text-base px-7"
                aria-label={heroCopy.secondaryCta}
              >
                {heroCopy.secondaryCta}
              </Button>
            </motion.div>
          </div>

          {/* ── Right column: JudgeRunner ── */}
          <div className="lg:col-span-6 xl:col-span-7 w-full">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 32 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
            >
              <JudgeRunner />
            </motion.div>
          </div>
        </div>

        {/* ── Stats row ── */}
        <div
          className={cn(
            "mt-16 sm:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4"
          )}
          aria-label="Platform statistics"
        >
          {heroStats.map((stat, idx) => (
            <RevealOnScroll
              key={stat.id}
              direction="up"
              delay={idx * 0.1}
              duration={0.45}
            >
              <StatCard
                value={stat.value}
                label={stat.label}
                caption={stat.caption}
                variant="amber-dim"
                className="h-full"
              />
            </RevealOnScroll>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      {!shouldReduceMotion && (
        <div
          aria-hidden="true"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-40"
        >
          <span className="font-mono text-[10px] text-slate uppercase tracking-widest">
            scroll
          </span>
          <span
            className="block w-px h-8 bg-gradient-to-b from-slate/60 to-transparent"
            style={{ animation: "pulse 2s ease-in-out infinite" }}
          />
        </div>
      )}
    </section>
  );
}
