import React from "react";
import { CheckCircle2, XCircle, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { RevealOnScroll } from "@/components/motion/reveal-on-scroll";
import { whyChoose } from "@/lib/data";

export function WhyChooseSection() {
  return (
    <section id="why-choose" className="py-20 md:py-32 bg-ink relative border-t border-slate/15">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        
        <RevealOnScroll direction="up">
          <SectionHeading
            eyebrow="The CodeHurdle Advantage"
            title="Why Engineers Choose CodeHurdle"
            subtitle="Stop wasting hundreds of hours on unguided problem lists. Compare traditional prep methods against our targeted system."
          />
        </RevealOnScroll>

        {/* Desktop Comparison Table / Cards */}
        <div className="max-w-5xl mx-auto">
          
          {/* Header Row */}
          <div className="hidden md:grid grid-cols-12 gap-4 pb-4 border-b border-slate/20 text-sm font-mono font-bold text-slate px-4">
            <div className="col-span-4 uppercase tracking-wider">Preparation Category</div>
            <div className="col-span-4 text-slate-400">Generic Platforms</div>
            <div className="col-span-4 text-amber flex items-center gap-1.5">
              <Sparkles className="size-4 text-amber" /> CodeHurdle System
            </div>
          </div>

          {/* Rows */}
          <div className="space-y-4 md:space-y-0 md:divide-y md:divide-slate/15 mt-4 md:mt-0">
            {whyChoose.map((row, idx) => (
              <RevealOnScroll key={row.id} direction="up" delay={idx * 0.08}>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 p-5 md:p-6 rounded-xl bg-[#161B22]/60 md:bg-transparent border md:border-none border-slate/20 transition-colors hover:bg-[#161B22]/80">
                  
                  {/* Category */}
                  <div className="md:col-span-4 flex items-center">
                    <span className="font-display font-bold text-white text-base md:text-lg">
                      {row.category}
                    </span>
                  </div>

                  {/* Generic Platforms */}
                  <div className="md:col-span-4 flex items-start gap-2.5 p-3 rounded-lg bg-red-950/20 border border-red-900/30 md:bg-transparent md:border-none">
                    <XCircle className="size-5 text-red-400 shrink-0 mt-0.5" />
                    <span className="text-sm text-slate leading-relaxed">
                      {row.genericPlatform}
                    </span>
                  </div>

                  {/* CodeHurdle */}
                  <div className="md:col-span-4 flex items-start gap-2.5 p-3 rounded-lg bg-amber/10 border border-amber/30 md:bg-transparent md:border-none">
                    <CheckCircle2 className="size-5 text-amber shrink-0 mt-0.5" />
                    <span className="text-sm text-paper font-medium leading-relaxed">
                      {row.codeHurdle}
                    </span>
                  </div>

                </div>
              </RevealOnScroll>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
