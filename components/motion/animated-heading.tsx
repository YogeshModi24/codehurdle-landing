"use client";

/**
 * Source: React Bits — ShinyText (MIT license, copy-paste component)
 * https://reactbits.dev/text-animations/shiny-text
 *
 * Why React Bits here: ShinyText adds a single CSS keyframe shimmer across
 * a gradient mask — it is the narrowest possible flourish (one element,
 * zero JS at runtime) that makes a section heading feel alive without
 * conflicting with Framer Motion's orchestration on surrounding elements.
 *
 * Wrapped in our own file so callers never import from React Bits directly.
 * Swap the internals here if the upstream source changes.
 */

import React from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

// ─── Types ───────────────────────────────────────────────────────────────────

export interface AnimatedHeadingProps {
  /** The heading text. Rendered as a single inline element. */
  children: React.ReactNode;
  /** Tailwind class for font size, weight, tracking, etc. */
  className?: string;
  /**
   * Speed of the shine sweep in milliseconds.
   * @default 3000
   */
  speed?: number;
  /**
   * The semantic element rendered. Use "span" when nesting inside a heading.
   * @default "h2"
   */
  as?: "h1" | "h2" | "h3" | "h4" | "span";
  /**
   * When true, skips the shimmer and renders plain styled text.
   * Falls back automatically when prefers-reduced-motion is set.
   * @default false
   */
  static?: boolean;
}

// ─── Keyframe style ───────────────────────────────────────────────────────────
// Injected once into a <style> tag so we don't add a CSS file dependency.
// The animation moves a bright highlight band left→right across the text,
// visible only through the text's gradient clip mask.

const KEYFRAME_ID = "ch-shiny-text-kf";

function ensureKeyframe() {
  if (typeof document === "undefined") return;
  if (document.getElementById(KEYFRAME_ID)) return;
  const style = document.createElement("style");
  style.id = KEYFRAME_ID;
  style.textContent = `
    @keyframes ch-shine {
      0%   { background-position: 200% center; }
      100% { background-position: -200% center; }
    }
  `;
  document.head.appendChild(style);
}

// ─── Component ────────────────────────────────────────────────────────────────

export function AnimatedHeading({
  children,
  className,
  speed = 3000,
  as: Tag = "h2",
  static: forceStatic = false,
}: AnimatedHeadingProps) {
  const shouldReduceMotion = useReducedMotion();
  const isAnimated = !forceStatic && !shouldReduceMotion;

  // Inject keyframe once on first client render.
  React.useEffect(() => {
    if (isAnimated) ensureKeyframe();
  }, [isAnimated]);

  if (!isAnimated) {
    // REDUCED-MOTION: render plain text, fully legible, no animation.
    return (
      <Tag className={cn("text-white", className)} aria-label={typeof children === "string" ? children : undefined}>
        {children}
      </Tag>
    );
  }

  return (
    <Tag
      className={cn(className)}
      // a11y: the text content is readable by screen readers through
      // the standard DOM content — no aria-label needed since we're not
      // hiding or replacing the text node.
      style={{
        // Gradient: paper-white centre surrounded by amber tones.
        // Chosen to feel native to the CodeHurdle ink/amber palette.
        background:
          "linear-gradient(120deg, #F5A623 0%, #F7F5F0 30%, #F5A623 50%, #F7F5F0 70%, #F5A623 100%)",
        backgroundSize: "200% auto",
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        WebkitTextFillColor: "transparent",
        color: "transparent",
        animation: `ch-shine ${speed}ms linear infinite`,
        // TRADE-OFF: background-clip:text is widely supported (>97% global)
        // but excluded from print stylesheets. Acceptable for a hero heading.
      }}
    >
      {children}
    </Tag>
  );
}
