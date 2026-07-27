"use client";

// Source: Framer Motion — chosen as the single animation runtime for all non-hero
// sections; whileInView + useReducedMotion give scroll orchestration and a11y
// compliance in a single import, with no third-party CSS keyframe conflicts.

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface RevealOnScrollProps {
  children: React.ReactNode;
  /** Extra delay before the animation starts, in seconds. @default 0 */
  delay?: number;
  /** Direction from which the element slides in. @default "up" */
  direction?: "up" | "down" | "left" | "right" | "none";
  /** Total animation duration in seconds. @default 0.5 */
  duration?: number;
  /** Slide distance in pixels. @default 24 */
  distance?: number;
  className?: string;
  /**
   * When true, the animation fires only the first time the element enters
   * the viewport. Set to false to re-animate on every scroll-enter.
   * @default true
   */
  once?: boolean;
  /**
   * Fraction of the element that must be visible before triggering.
   * Passed directly to Framer Motion's viewport.amount.
   * @default 0.15
   */
  threshold?: number;
}

// ─── Easing ───────────────────────────────────────────────────────────────────
// Custom cubic-bezier: quick deceleration (matches iOS spring feel).
// Kept constant so all reveals feel coherent regardless of direction.
const EASE = [0.21, 0.47, 0.32, 0.98] as const;

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * RevealOnScroll
 *
 * The ONLY animation wrapper for non-hero page sections.
 * Wraps children in a Framer Motion `<motion.div>` that fades + slides in
 * when the element enters the viewport.
 *
 * Accessibility: when `prefers-reduced-motion: reduce` is set, the wrapper
 * becomes a plain `<div>` — no opacity/transform animation is applied.
 *
 * Usage:
 * ```tsx
 * <RevealOnScroll delay={0.1} direction="up">
 *   <FeatureCard />
 * </RevealOnScroll>
 * ```
 */
export function RevealOnScroll({
  children,
  delay = 0,
  direction = "up",
  duration = 0.5,
  distance = 24,
  className,
  once = true,
  threshold = 0.15,
}: RevealOnScrollProps) {
  const shouldReduceMotion = useReducedMotion();

  // Reduced-motion: skip all visual transforms, render children as-is.
  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  // Compute the directional offset based on slide direction.
  const offset: { x: number; y: number } = (() => {
    switch (direction) {
      case "up":    return { y: distance, x: 0 };
      case "down":  return { y: -distance, x: 0 };
      case "left":  return { x: distance, y: 0 };
      case "right": return { x: -distance, y: 0 };
      case "none":  return { x: 0, y: 0 };
    }
  })();

  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{
        once,
        // margin creates a small trigger zone before the element is fully
        // visible — prevents jarring pop-in on slow scroll.
        margin: "-50px",
        amount: threshold,
      }}
      transition={{
        duration,
        delay,
        ease: EASE,
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
