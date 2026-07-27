"use client";

/**
 * FeaturesSection — 8-card grid, 4 cols desktop / 2 tablet / 1 mobile.
 *
 * Library decisions:
 *   shadcn Card       — structural base, accessible, token-bound.
 *   React Bits SpotlightCard — applied as a WRAPPER around each Card,
 *                     activated only on the card under the cursor via
 *                     mousemove. Zero idle animation — the other 7 cards
 *                     are completely static while one is hovered.
 *                     // Why React Bits here: SpotlightCard tracks the cursor
 *                     via a CSS custom-property radial gradient, which has zero
 *                     JS overhead at idle and adds tangible depth cue to a
 *                     dense 8-card grid without needing hover-lift on all cards.
 *   Framer Motion     — entrance only, via RevealOnScroll. No hover animation
 *                     stacked on top of SpotlightCard.
 *   No Aceternity     — reserved for hero backdrop only.
 *
 * Animation inventory:
 *   RevealOnScroll per card  → Framer Motion whileInView, stagger 80ms
 *   SpotlightCard gradient   → CSS-only on active hover card
 *   No hover-lift (removed)  → would stack motion sources; SpotlightCard earns its place instead
 */

import React from "react";
import {
  Code2,
  GitBranch,
  TrendingUp,
  Zap,
  BarChart3,
  Award,
  Video,
  Users,
  LucideIcon,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/shared/section-heading";
import { RevealOnScroll } from "@/components/motion/reveal-on-scroll";
// Why React Bits here: see file-level comment above.
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { features } from "@/lib/data";

const iconMap: Record<string, LucideIcon> = {
  Code2,
  GitBranch,
  TrendingUp,
  Zap,
  BarChart3,
  Award,
  Video,
  Users,
};

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="py-20 md:py-32 bg-ink relative border-t border-slate/15"
      aria-labelledby="features-heading"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">

        <RevealOnScroll direction="up">
          <SectionHeading
            id="features-heading"
            eyebrow="Engineered for Success"
            title="Comprehensive DSA & Technical Interview Platform"
            subtitle="Built by competitive programmers and senior tech leads to systematically prepare you for high-stakes technical rounds."
          />
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => {
            const IconComponent = iconMap[feature.icon] ?? Code2;

            return (
              <RevealOnScroll key={feature.id} direction="up" delay={idx * 0.08}>
                {/*
                 * SpotlightCard wraps exactly one Card.
                 * The radial gradient activates only while the cursor is inside
                 * this specific card's bounding rect — no cross-card bleed.
                 * h-full ensures the spotlight bounds match the card bounds exactly.
                 */}
                <SpotlightCard
                  spotlightColor="rgba(245, 166, 35, 0.10)"
                  className="h-full rounded-2xl"
                >
                  <Card
                    className="h-full flex flex-col bg-[#161B22]/90 border-slate/20 hover:border-amber/40 transition-colors duration-200 shadow-lg relative z-0"
                    // No hover-lift here — SpotlightCard already provides the
                    // depth cue. Stacking Framer whileHover + SpotlightCard on
                    // the same element would violate the one-source rule.
                  >
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between mb-3">
                        <div
                          aria-hidden="true"
                          className="size-11 rounded-xl bg-amber/10 border border-amber/20 flex items-center justify-center text-amber"
                        >
                          <IconComponent className="size-5" />
                        </div>
                        {feature.tag && (
                          <Badge variant="secondary" className="text-[11px] font-mono">
                            {feature.tag}
                          </Badge>
                        )}
                      </div>
                      <CardTitle className="text-base font-bold leading-snug">
                        {feature.title}
                      </CardTitle>
                    </CardHeader>

                    <CardContent className="flex-grow pt-1">
                      <CardDescription className="text-slate text-xs sm:text-sm leading-relaxed">
                        {feature.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </SpotlightCard>
              </RevealOnScroll>
            );
          })}
        </div>

      </div>
    </section>
  );
}
