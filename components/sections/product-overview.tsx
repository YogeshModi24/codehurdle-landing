import React from "react";
import { ArrowRight, CheckCircle, Code2, Cpu, LineChart } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { RevealOnScroll } from "@/components/motion/reveal-on-scroll";
import { productSteps } from "@/lib/data";

export function ProductOverviewSection() {
  return (
    <section id="product" className="py-20 md:py-32 bg-ink relative border-t border-slate/15">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        
        <RevealOnScroll direction="up">
          <SectionHeading
            eyebrow="The CodeHurdle System"
            title="How You'll Master Technical Interviews"
            subtitle="A structured 3-step methodology designed to build muscle memory, visual understanding, and live communication skills."
          />
        </RevealOnScroll>

        {/* 3-Step Sequence Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative mt-8">
          {/* Connector line for desktop */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-amber/5 via-amber/40 to-amber/5 -translate-y-12 z-0 pointer-events-none" />

          {productSteps.map((stepItem, index) => (
            <RevealOnScroll
              key={stepItem.step}
              direction="up"
              delay={index * 0.15}
              className="relative z-10"
            >
              <div className="h-full flex flex-col p-8 rounded-2xl bg-[#161B22]/90 border border-slate/20 backdrop-blur-sm hover:border-amber/50 transition-all duration-300 group shadow-xl shadow-black/20">
                
                {/* Step Badge */}
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-3xl font-extrabold text-amber group-hover:scale-110 transition-transform">
                    {stepItem.step}
                  </span>
                  <div className="size-10 rounded-xl bg-amber/10 border border-amber/20 flex items-center justify-center text-amber">
                    {index === 0 && <Code2 className="size-5" />}
                    {index === 1 && <Cpu className="size-5" />}
                    {index === 2 && <LineChart className="size-5" />}
                  </div>
                </div>

                {/* Step Title */}
                <h3 className="font-display text-xl font-bold text-white mb-3 group-hover:text-amber transition-colors">
                  {stepItem.title}
                </h3>

                {/* Step Description */}
                <p className="text-slate text-sm sm:text-base leading-relaxed flex-grow">
                  {stepItem.description}
                </p>

                {/* Action hint */}
                <div className="mt-6 pt-4 border-t border-slate/15 flex items-center text-xs font-mono text-amber font-semibold">
                  <span>Phase {index + 1} Protocol</span>
                  <ArrowRight className="size-3.5 ml-auto group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

      </div>
    </section>
  );
}
