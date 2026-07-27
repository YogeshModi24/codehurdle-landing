import React from "react";
import { Quote, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/shared/section-heading";
import { RevealOnScroll } from "@/components/motion/reveal-on-scroll";
import { testimonials } from "@/lib/data";

/**
 * TestimonialsSection — 3-card static grid.
 *
 * Library decisions:
 *   shadcn Card     — base container, token-bound, accessible.
 *   No React Bits Marquee — JUDGMENT CALL, justified:
 *     React Bits Marquee requires 5+ testimonials for a continuous scroll
 *     to feel natural and credible. With exactly 3 items, a marquee would:
 *     (a) loop every ~8–10s, making repeated items feel thin on content;
 *     (b) remove the user's ability to read each testimonial at their own
 *         pace — a critical credibility requirement on a trust surface;
 *     (c) feel like padding a thin dataset with motion.
 *     Static 3-column grid reads as curated and confident.
 *     If testimonials grow to 6+, Marquee becomes the right choice.
 *   No Aceternity   — reserved for hero backdrop.
 *   No Framer on cards — the RevealOnScroll stagger is sufficient. Adding
 *     hover-lift here would compete with the card's quote content.
 *   RevealOnScroll  — staggered entrance per card (150ms gap).
 *
 * Accessibility:
 *   Avatar images have descriptive alt text (person's name).
 *   Star ratings have aria-label on their container.
 *   Quote punctuation uses HTML entities, not typographic quotes from JS,
 *   to avoid hydration mismatches.
 *   Section is not a list — each Card is self-contained (no list semantics
 *   needed since items are not parallel in a procedural sense).
 */

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="py-20 md:py-32 bg-ink relative border-t border-slate/15"
      aria-labelledby="testimonials-heading"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">

        <RevealOnScroll direction="up">
          <SectionHeading
            id="testimonials-heading"
            eyebrow="Success Stories"
            title="Engineers Who Cleared the Hurdle"
            subtitle="Read how candidates transformed their interview preparation and landed offers at top technology companies."
          />
        </RevealOnScroll>

        {/*
         * Static grid — no marquee. See file-level justification above.
         * 3 columns on md+, single column on mobile.
         */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <RevealOnScroll
              key={testimonial.id}
              direction="up"
              delay={idx * 0.15}
            >
              <Card className="h-full flex flex-col justify-between bg-[#161B22]/90 border-slate/20 hover:border-amber/30 transition-colors duration-200 shadow-xl group">
                <CardContent className="p-6 flex flex-col h-full">

                  {/* Rating + quote icon */}
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className="flex items-center gap-1"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          aria-hidden="true"
                          className="size-4 fill-amber text-amber"
                        />
                      ))}
                    </div>
                    <Quote
                      aria-hidden="true"
                      className="size-7 text-amber/20 group-hover:text-amber/35 transition-colors duration-200"
                    />
                  </div>

                  {/* Outcome badge */}
                  {testimonial.highlight && (
                    <div className="mb-4">
                      <Badge variant="success" className="text-[11px] font-mono">
                        {testimonial.highlight}
                      </Badge>
                    </div>
                  )}

                  {/* Quote body — grows to fill card height */}
                  <blockquote className="flex-grow text-slate text-sm sm:text-base leading-relaxed mb-6">
                    &ldquo;{testimonial.quote}&rdquo;
                  </blockquote>

                  {/* Author */}
                  <footer className="flex items-center gap-3.5 pt-4 border-t border-slate/15">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      width={44}
                      height={44}
                      className="size-11 rounded-full object-cover border border-amber/30 shrink-0"
                      // TRADE-OFF: using <img> not next/image here because
                      // avatar URLs are external (unsplash) and would require
                      // configuring next.config.ts image domains. Acceptable
                      // for illustrative demo data; swap to next/image with
                      // proper domain config in production.
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="flex flex-col min-w-0">
                      <span className="font-display font-bold text-white text-sm truncate">
                        {testimonial.name}
                      </span>
                      <span className="text-xs text-slate font-mono truncate">
                        {testimonial.role}{" "}
                        <span aria-hidden="true">@</span>{" "}
                        <strong className="text-amber not-italic">
                          {testimonial.company}
                        </strong>
                      </span>
                    </div>
                  </footer>

                </CardContent>
              </Card>
            </RevealOnScroll>
          ))}
        </div>

        {/* Fictional demo disclaimer note */}
        <p className="text-center font-mono text-[11px] text-slate/50 mt-10">
          * Candidate profiles and company names are illustrative placeholders for product demonstration purposes and do not imply official corporate endorsement.
        </p>
      </div>
    </section>
  );
}
