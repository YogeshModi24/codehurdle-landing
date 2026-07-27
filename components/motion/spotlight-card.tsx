"use client";

/**
 * Source: React Bits — SpotlightCard (MIT license, copy-paste component)
 * https://reactbits.dev/components/spotlight-card
 *
 * Why vendored here: React Bits ships no installable package — all components
 * are copy-paste. This file is the single import point; if the upstream
 * implementation changes, update here only.
 *
 * Implementation: tracks mouse position via onMouseMove, renders a radial
 * gradient at the cursor as a CSS background on a pseudo-layer inside the
 * card. Zero JS running at idle — the gradient only repaints on mouse move.
 * No Framer Motion used here (would be a second animation source on same element).
 */

import React, { useRef, useCallback } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  /**
   * Spotlight colour — defaults to amber at 10% opacity.
   * Use CSS color strings, e.g. "rgba(245,166,35,0.12)".
   */
  spotlightColor?: string;
}

export function SpotlightCard({
  children,
  className,
  spotlightColor = "rgba(245, 166, 35, 0.10)",
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Track mouse and update the CSS custom property on the card element.
  // Using a CSS var avoids any React re-renders on mousemove — pure DOM.
  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (shouldReduceMotion || !cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      cardRef.current.style.setProperty("--spotlight-x", `${x}px`);
      cardRef.current.style.setProperty("--spotlight-y", `${y}px`);
      cardRef.current.style.setProperty("--spotlight-opacity", "1");
    },
    [shouldReduceMotion]
  );

  const handleMouseLeave = useCallback(() => {
    if (!cardRef.current) return;
    cardRef.current.style.setProperty("--spotlight-opacity", "0");
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        // Position context for the pseudo-spotlight overlay
        "relative overflow-hidden",
        className
      )}
      style={
        {
          "--spotlight-x": "50%",
          "--spotlight-y": "50%",
          "--spotlight-opacity": "0",
          "--spotlight-color": spotlightColor,
        } as React.CSSProperties
      }
    >
      {/*
       * Spotlight overlay: a radial gradient centred on the cursor.
       * pointer-events-none so it never intercepts clicks.
       * opacity transitions via CSS so the fade-out is smooth without JS.
       * TRADE-OFF: this layer adds one additional div per card.
       * Acceptable: it's display-only and collapses to zero impact when opacity=0.
       */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-10 transition-opacity duration-300 rounded-[inherit]"
        style={{
          opacity: "var(--spotlight-opacity)",
          background: `radial-gradient(250px circle at var(--spotlight-x) var(--spotlight-y), var(--spotlight-color), transparent 80%)`,
        }}
      />
      {children}
    </div>
  );
}
