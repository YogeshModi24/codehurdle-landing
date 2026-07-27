"use client";

import * as React from "react";
import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";
import { ChevronDownIcon } from "lucide-react";

// Source: shadcn/ui (21st.dev registry) — chosen for WAI-ARIA-compliant expand/
// collapse via @base-ui primitives; styled to CodeHurdle slate/amber tokens.
// No decorative animation lives in this file — see components/motion/ for that.

import { cn } from "@/lib/utils";

// ─── Accordion (root) ────────────────────────────────────────────────────────
// Vertical list; items separated by a slate/20 divider from the root divide-y.

function Accordion({ className, ...props }: AccordionPrimitive.Root.Props) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={cn("flex w-full flex-col divide-y divide-slate/20", className)}
      {...props}
    />
  );
}

// ─── AccordionItem ────────────────────────────────────────────────────────────
// Each item gets a bottom border and vertical breathing room.

function AccordionItem({ className, ...props }: AccordionPrimitive.Item.Props) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn("border-b border-slate/20 py-2", className)}
      {...props}
    />
  );
}

// ─── AccordionTrigger ────────────────────────────────────────────────────────
// Button row: display-font heading, amber on hover/focus, chevron rotates on
// open via group-aria-expanded. The ChevronDown transition is purely CSS —
// no JS animation, no Framer Motion dependency in this structural file.

function AccordionTrigger({
  className,
  children,
  ...props
}: AccordionPrimitive.Trigger.Props) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "group/accordion-trigger flex flex-1 items-center justify-between py-4 text-left font-display text-base md:text-lg font-semibold text-paper hover:text-amber transition-colors cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2 focus-visible:ring-offset-ink rounded-lg px-2",
          className
        )}
        {...props}
      >
        {children}
        <ChevronDownIcon
          aria-hidden="true"
          className="size-5 shrink-0 text-slate group-hover/accordion-trigger:text-amber transition-transform duration-200 group-aria-expanded/accordion-trigger:rotate-180"
        />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

// ─── AccordionContent ────────────────────────────────────────────────────────
// Panel: overflow-hidden enables the CSS height collapse from @base-ui.
// Inner div adds horizontal padding so text aligns with the trigger label.

function AccordionContent({
  className,
  children,
  ...props
}: AccordionPrimitive.Panel.Props) {
  return (
    <AccordionPrimitive.Panel
      data-slot="accordion-content"
      className="overflow-hidden text-sm transition-all duration-300"
      {...props}
    >
      <div
        className={cn(
          "px-2 pt-1 pb-4 text-slate text-sm md:text-base leading-relaxed",
          className
        )}
      >
        {children}
      </div>
    </AccordionPrimitive.Panel>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
