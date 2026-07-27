"use client";

import * as React from "react";
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";

// Source: shadcn/ui (21st.dev registry) — chosen for keyboard-navigable ARIA
// tabs via @base-ui; styled to CodeHurdle ink/amber/slate tokens.
// No decorative animation lives in this file — see components/motion/ for that.

import { cn } from "@/lib/utils";

// ─── Tabs (root) ─────────────────────────────────────────────────────────────
// Vertical flex container; gap between list and panels controlled by gap-6.

function Tabs({
  className,
  orientation = "horizontal",
  ...props
}: TabsPrimitive.Root.Props) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      className={cn("flex flex-col gap-6 w-full", className)}
      {...props}
    />
  );
}

// ─── TabsList ─────────────────────────────────────────────────────────────────
// Pill tray: dark card-tone bg, slate border, scrolls on mobile (overflow-x-auto).

function TabsList({ className, ...props }: TabsPrimitive.List.Props) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      className={cn(
        "inline-flex items-center justify-center p-1.5 rounded-xl bg-[#161B22] border border-slate/20 text-slate max-w-full overflow-x-auto gap-1.5 shadow-lg",
        className
      )}
      {...props}
    />
  );
}

// ─── TabsTrigger ─────────────────────────────────────────────────────────────
// Individual tab button: inactive = slate text, active = amber fill + ink text.
// data-active and data-[state=active] both handled for @base-ui compatibility.
// TRADE-OFF: no sliding indicator animation here (structural file);
// wrap in a motion parent if a sliding underline is needed in a specific section.

function TabsTrigger({ className, ...props }: TabsPrimitive.Tab.Props) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap rounded-lg px-4 py-2.5 text-sm font-display font-medium text-slate transition-colors cursor-pointer outline-none hover:text-white hover:bg-slate/10 focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2 focus-visible:ring-offset-ink data-active:bg-amber data-active:text-ink data-active:font-semibold data-active:shadow-md data-active:shadow-amber/20 data-[state=active]:bg-amber data-[state=active]:text-ink data-[state=active]:font-semibold",
        className
      )}
      {...props}
    />
  );
}

// ─── TabsContent ─────────────────────────────────────────────────────────────
// Panel slot: full-width, no outline (managed by the trigger focus ring).

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-content"
      className={cn("w-full outline-none mt-2", className)}
      {...props}
    />
  );
}

export { Tabs, TabsList, TabsTrigger, TabsContent };
