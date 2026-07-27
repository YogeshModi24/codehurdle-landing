"use client";

/**
 * MockInterviewSection — two-column layout.
 *
 * Library decisions:
 *   shadcn Button       — left-side CTA only. No hover effects beyond the
 *                         button's own token-bound styles. "This section's
 *                         job is clarity, not flash."
 *   shadcn Card         — right-side metric panel container.
 *   shadcn Badge        — section eyebrow label.
 *   Framer Motion       — ONLY for the 3 progress bars filling on scroll.
 *                         Data-driven: width animated from 0→percentage.
 *                         whileInView so bars fire only when the card enters
 *                         the viewport — not on page load.
 *                         // Why Framer Motion here: progress bars visualize
 *                         live evaluation scores — the fill animation earns
 *                         its place by making data feel real-time, not decorative.
 *   No React Bits       — no text flourishes needed; copy is substantive enough.
 *   No Aceternity       — reserved for hero backdrop.
 *   RevealOnScroll      — entrance orchestration (left column / right card).
 *
 * Progress bars are staggered sequentially (0.2s between each) so the eye
 * follows one bar at a time — not three simultaneous fills.
 *
 * Accessibility:
 *   role="progressbar" + aria-valuenow/min/max on each bar container.
 *   aria-labelledby links to the metric name label.
 *   motion.div inside the bar is aria-hidden — the text percentage is the
 *   readable value.
 */

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Video,
  Mic,
  Star,
  Clock,
  CheckCircle2,
  Brain,
  MessageSquareCode,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { RevealOnScroll } from "@/components/motion/reveal-on-scroll";
import { mockInterviewDetail } from "@/lib/data";

// ─── Sub-feature bullets (UI copy, isolated from lib/data.ts) ─────────────────

const SUB_FEATURES = [
  {
    id: "sf-1",
    title: "Expert Interviewers",
    description: "Evaluated by AI voice interviewers and verified senior tech leads.",
    Icon: Mic,
  },
  {
    id: "sf-2",
    title: "Real-Time Feedback",
    description: "Instant verbal feedback on trade-offs and edge case handling.",
    Icon: MessageSquareCode,
  },
  {
    id: "sf-3",
    title: "Performance Analytics",
    description: "Comprehensive breakdown of speed, accuracy, and communication.",
    Icon: Brain,
  },
  {
    id: "sf-4",
    title: "Interview Strategies",
    description: "Master time allocation protocols for 45-minute technical rounds.",
    Icon: Sparkles,
  },
] as const;

// ─── Metric ID helper (stable, no runtime string manipulation) ────────────────

function metricId(name: string): string {
  return `mock-metric-${name.replace(/[^a-z0-9]/gi, "-").toLowerCase()}`;
}

// ─── Component ────────────────────────────────────────────────────────────────

export function MockInterviewSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="mock-interview"
      className="py-20 md:py-32 bg-ink relative border-t border-slate/15"
      aria-labelledby="mock-interview-heading"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12 items-center">

          {/* ── Left column: copy ── */}
          <div className="flex flex-col space-y-6">

            <RevealOnScroll direction="up" delay={0}>
              <Badge variant="default" className="w-fit px-3.5 py-1 text-xs font-mono tracking-wide">
                Live Interview Simulation
              </Badge>
            </RevealOnScroll>

            <RevealOnScroll direction="up" delay={0.1}>
              <h2
                id="mock-interview-heading"
                className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight"
              >
                Master High-Pressure{" "}
                <span className="text-amber">Mock Interviews</span>
              </h2>
            </RevealOnScroll>

            <RevealOnScroll direction="up" delay={0.2}>
              <p className="text-slate text-base sm:text-lg leading-relaxed">
                Practice articulating your thought process out loud before
                writing code. Our voice-assisted AI evaluator and peer match
                network simulate the exact pressure of tier-1 technical rounds.
              </p>
            </RevealOnScroll>

            <RevealOnScroll direction="up" delay={0.3}>
              <ul
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2"
                aria-label="Mock interview features"
              >
                {SUB_FEATURES.map((sub) => (
                  <li
                    key={sub.id}
                    className="flex items-start gap-3 p-4 rounded-xl bg-[#161B22]/60 border border-slate/15"
                  >
                    <div
                      aria-hidden="true"
                      className="size-8 rounded-lg bg-amber/10 border border-amber/20 flex items-center justify-center text-amber shrink-0 mt-0.5"
                    >
                      <sub.Icon className="size-4" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-white text-sm">
                        {sub.title}
                      </h3>
                      <p className="text-xs text-slate mt-0.5 leading-relaxed">
                        {sub.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </RevealOnScroll>

            {/*
             * shadcn Button — no extra effects.
             * This section's job is clarity, not flash.
             * The arrow micro-animation is the button variant's own style —
             * not an additional library animation.
             */}
            <RevealOnScroll direction="up" delay={0.4}>
              <div className="pt-4">
                <Button
                  size="lg"
                  className="group text-base px-7"
                  aria-label="Schedule a mock interview session"
                  onClick={() => {
                    // Non-functional CTA — placeholder for future booking flow
                  }}
                >
                  Schedule Mock Interview
                  <ArrowRight
                    aria-hidden="true"
                    className="size-5 ml-1 group-hover:translate-x-1 transition-transform duration-200"
                  />
                </Button>
              </div>
            </RevealOnScroll>

          </div>

          {/* ── Right column: metric card ── */}
          <RevealOnScroll direction="left" delay={0.15}>
            <Card className="bg-[#161B22]/95 border border-slate/25 shadow-2xl backdrop-blur-md overflow-hidden">
              <CardContent className="p-6 sm:p-8">

                {/* Header */}
                <div className="flex items-start justify-between pb-6 border-b border-slate/20 gap-4">
                  <div className="flex items-center gap-3">
                    <div
                      aria-hidden="true"
                      className="size-10 rounded-xl bg-amber/15 border border-amber/30 flex items-center justify-center text-amber shrink-0"
                    >
                      <Video className="size-5" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-white text-base leading-snug">
                        {mockInterviewDetail.title}
                      </h3>
                      <span className="text-xs text-slate font-mono">
                        {mockInterviewDetail.totalSessionsCompleted} sessions completed
                      </span>
                    </div>
                  </div>

                  <div
                    aria-label={`Rating: ${mockInterviewDetail.rating} out of 5 stars`}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber/10 border border-amber/30 text-amber font-mono text-xs font-semibold shrink-0"
                  >
                    <Star aria-hidden="true" className="size-3.5 fill-amber text-amber" />
                    {mockInterviewDetail.rating}
                  </div>
                </div>

                {/* Session meta */}
                <div className="py-5 grid grid-cols-3 gap-3 border-b border-slate/20 text-xs font-mono">
                  <div className="flex flex-col">
                    <span className="text-slate/60 uppercase tracking-wider">Duration</span>
                    <span className="font-semibold text-paper mt-1 text-sm">
                      {mockInterviewDetail.duration}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-slate/60 uppercase tracking-wider">Difficulty</span>
                    <span className="font-semibold text-amber mt-1 text-sm">
                      {mockInterviewDetail.difficulty}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-slate/60 uppercase tracking-wider">Evaluator</span>
                    <span className="font-semibold text-paper mt-1 text-sm leading-tight">
                      {mockInterviewDetail.interviewerType}
                    </span>
                  </div>
                </div>

                {/* ── Animated skill bars ── */}
                {/*
                 * Why Framer Motion here: these bars represent live evaluation
                 * scores. The fill animation makes the data feel real-time and
                 * purposeful — not decorative. Bars stagger sequentially
                 * (0.2s gap) so the eye follows one metric at a time.
                 *
                 * Custom implementation — not a library component — because the
                 * width is data-driven (metric.percentage) and the bars must
                 * coordinate with the specific whileInView viewport trigger.
                 */}
                <div className="pt-6 space-y-6">
                  <span className="text-xs font-mono font-bold text-white uppercase tracking-wider block">
                    Real-Time Evaluation Scorecard
                  </span>

                  {mockInterviewDetail.metrics.map((metric, idx) => {
                    const labelId = metricId(metric.name);
                    return (
                      <div key={metric.name} className="space-y-2">
                        <div className="flex items-center justify-between text-xs font-mono">
                          <span id={labelId} className="text-slate font-medium">
                            {metric.name}
                          </span>
                          <span aria-hidden="true" className="text-success font-bold">
                            {metric.percentage}%
                          </span>
                        </div>

                        {/* Accessible progress bar container */}
                        <div
                          role="progressbar"
                          aria-valuenow={metric.percentage}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-labelledby={labelId}
                          className="h-2 w-full bg-slate/20 rounded-full overflow-hidden"
                        >
                          {/*
                           * aria-hidden: the percentage value above is the
                           * screen-reader-facing data. This div is visual only.
                           */}
                          <motion.div
                            aria-hidden="true"
                            className="h-full bg-gradient-to-r from-amber via-amber to-success rounded-full"
                            initial={
                              shouldReduceMotion
                                ? { width: `${metric.percentage}%` }
                                : { width: "0%" }
                            }
                            whileInView={{ width: `${metric.percentage}%` }}
                            viewport={{ once: true, margin: "-80px" }}
                            transition={{
                              duration: 0.9,
                              ease: [0.25, 0.46, 0.45, 0.94],
                              // Sequential stagger: each bar starts after the previous
                              delay: 0.2 + idx * 0.2,
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Status footer */}
                <div className="mt-8 pt-4 border-t border-slate/15 flex items-center justify-between text-xs font-mono text-slate">
                  <span className="flex items-center gap-1.5 text-success">
                    <CheckCircle2 aria-hidden="true" className="size-4" />
                    AI Diagnostics Verified
                  </span>
                  <span className="text-slate/70">FAANG Benchmark: Passed</span>
                </div>

              </CardContent>
            </Card>
          </RevealOnScroll>

        </div>
      </div>
    </section>
  );
}
