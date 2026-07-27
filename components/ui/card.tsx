import * as React from "react";

// Source: shadcn/ui (21st.dev registry) — chosen for its composable header/
// content/footer sub-components; restyled to CodeHurdle ink/slate/amber tokens.
// No decorative animation lives in this file — see components/motion/ for that.

import { cn } from "@/lib/utils";

// ─── Card (root) ─────────────────────────────────────────────────────────────
// Dark glass panel — card token from globals.css, slate border, subtle blur.
// TRADE-OFF: backdrop-blur-sm costs a composite layer; acceptable for card density.

const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-xl border border-slate/20 bg-card/90 p-6 text-paper shadow-lg shadow-black/30 backdrop-blur-sm transition-colors duration-300 hover:border-slate/40",
      className
    )}
    {...props}
  />
));
Card.displayName = "Card";

// ─── CardHeader ──────────────────────────────────────────────────────────────
// Vertical stack with spacing below for the title + description group.

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 pb-4", className)}
    {...props}
  />
));
CardHeader.displayName = "CardHeader";

// ─── CardTitle ───────────────────────────────────────────────────────────────
// Renders as <h3> — display font, bold, full-white so it pops on ink bg.

const CardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      "font-display text-xl font-bold tracking-tight text-white",
      className
    )}
    {...props}
  />
));
CardTitle.displayName = "CardTitle";

// ─── CardDescription ─────────────────────────────────────────────────────────
// Secondary copy — slate token, relaxed leading for readability.

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-slate leading-relaxed", className)}
    {...props}
  />
));
CardDescription.displayName = "CardDescription";

// ─── CardContent ─────────────────────────────────────────────────────────────
// Slotless body area; zero top-padding so it abuts the header naturally.

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("pt-0", className)} {...props} />
));
CardContent.displayName = "CardContent";

// ─── CardFooter ──────────────────────────────────────────────────────────────
// Flush separator above, flex row for action groups.

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center pt-4 border-t border-slate/15 mt-4", className)}
    {...props}
  />
));
CardFooter.displayName = "CardFooter";

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent };
