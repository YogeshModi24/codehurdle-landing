"use client";

/**
 * FAQSection — tabbed category navigation + accordion per tab.
 *
 * Library decisions:
 *   shadcn Tabs       — category switching. Structural, keyboard-navigable,
 *                       managed focus. No animation added beyond its default
 *                       focus ring.
 *   shadcn Accordion  — Q&A expansion. @base-ui/react handles open/close with
 *                       CSS overflow:hidden — no Framer Motion on the panel.
 *                       // Why no Framer on accordion: the @base-ui primitive
 *                       already handles height transitions via CSS. Adding
 *                       Framer would duplicate the animation surface with no
 *                       user benefit.
 *   No React Bits     — FAQs are a trust/utility surface. Animation would
 *                       distract from the information hierarchy and undercut
 *                       credibility. Explicitly: zero text flourishes here.
 *   No Aceternity     — reserved for hero backdrop.
 *   RevealOnScroll    — entrance of the entire section (one reveal, not per-FAQ).
 *
 * Accessibility:
 *   TabsList has aria-label describing its purpose.
 *   AccordionTrigger is a button with aria-expanded managed by @base-ui.
 *   FAQ content panels are associated via aria via the @base-ui Accordion primitive.
 *   Category description is rendered as visible text (not aria-only) since it
 *   adds context for all users.
 *
 * Reduced motion: no entrance animation is removed — RevealOnScroll respects
 * prefers-reduced-motion internally.
 */

import React from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { SectionHeading } from "@/components/shared/section-heading";
import { StatCard } from "@/components/shared/stat-card";
import { RevealOnScroll } from "@/components/motion/reveal-on-scroll";
import { faqCategories, supportStats } from "@/lib/data";

export function FAQSection() {
  return (
    <section
      id="faq"
      className="py-20 md:py-32 bg-ink relative border-t border-slate/15"
      aria-labelledby="faq-heading"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl relative z-10">

        <RevealOnScroll direction="up">
          <SectionHeading
            id="faq-heading"
            eyebrow="Got Questions?"
            title="Frequently Asked Questions"
            subtitle="Everything you need to know about CodeHurdle's DSA curriculum, live mock interviews, analytics, and access options."
          />
        </RevealOnScroll>

        {/*
         * shadcn Tabs: structural primitive, no animation added.
         * TabsList is a role="tablist" with associated role="tab" triggers
         * and role="tabpanel" content — all managed by the primitive.
         * Keyboard: Arrow Left/Right switches tabs; Enter/Space selects.
         */}
        <RevealOnScroll direction="up" delay={0.1}>
          <Tabs defaultValue={faqCategories[0].id} className="w-full">

            {/* Tab strip — scrolls horizontally on small screens */}
            <div className="flex justify-center mb-10 overflow-x-auto pb-1">
              <TabsList aria-label="FAQ categories">
                {faqCategories.map((category) => (
                  <TabsTrigger
                    key={category.id}
                    value={category.id}
                    id={`tab-${category.id}`}
                  >
                    {category.name}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {faqCategories.map((category) => (
              <TabsContent
                key={category.id}
                value={category.id}
                role="tabpanel"
                aria-labelledby={`tab-${category.id}`}
              >
                <div className="rounded-2xl border border-slate/20 bg-[#161B22]/80 p-6 sm:p-8 shadow-xl">

                  {/* Category context — visible for all users, not aria-only */}
                  {category.description && (
                    <p className="text-xs font-mono text-amber mb-6 uppercase tracking-wider">
                      {category.description}
                    </p>
                  )}

                  {/*
                   * Accordion: @base-ui/react primitive.
                   * open/close height transition is CSS (overflow:hidden on the
                   * Panel element). No Framer Motion layered on top.
                   *
                   * openMultiple={false} enforces one-at-a-time open behaviour —
                   * users read one answer before moving to the next.
                   * First item opens by default so the section isn't empty on arrival.
                   */}
                  <Accordion
                    defaultValue={
                      category.faqs[0] ? [category.faqs[0].id] : []
                    }
                    multiple={false}
                  >
                    {category.faqs.map((faq) => (
                      <AccordionItem key={faq.id} value={faq.id}>
                        <AccordionTrigger>
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent>
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </RevealOnScroll>

        {/* Support statistics footer row */}
        <div
          className="mt-16 pt-12 border-t border-slate/15 grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
          aria-label="Support statistics"
        >
          {supportStats.map((stat, idx) => (
            <RevealOnScroll key={stat.id} direction="up" delay={0.15 + idx * 0.06}>
              <StatCard
                label={stat.label}
                value={stat.value}
                caption={stat.detail}
                variant="amber-dim"
              />
            </RevealOnScroll>
          ))}
        </div>

      </div>
    </section>
  );
}
