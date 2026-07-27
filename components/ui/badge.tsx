import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

// Source: shadcn/ui (21st.dev registry) — chosen for CVA-based variant system
// that slots cleanly into our design token palette without runtime overhead.
// No decorative animation lives in this file — see components/motion/ for that.

import { cn } from "@/lib/utils";

// ─── Badge variants ───────────────────────────────────────────────────────────
// All variants use mono font to feel code-native (terminal-style labels).
// Border + background are both token-derived so they stay in sync with globals.css.

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-mono font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-amber focus:ring-offset-2",
  {
    variants: {
      variant: {
        // Default: amber-tinted — primary brand signal (e.g. "NEW", tags).
        default:
          "border-amber/40 bg-amber/10 text-amber shadow-sm shadow-amber/10",
        // Secondary: slate-tinted — neutral meta labels (e.g. language tags).
        secondary:
          "border-slate/30 bg-slate/10 text-slate",
        // Success: green-tinted — positive status (e.g. "SOLVED", "AC").
        success:
          "border-success/40 bg-success/10 text-success shadow-sm shadow-success/10",
        // Outline: no fill — ghost badge for dark overlays.
        outline:
          "border-slate/30 bg-transparent text-paper",
        // Amber solid: fully filled — highest priority callout.
        amber:
          "border-amber/50 bg-amber text-ink font-semibold",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
