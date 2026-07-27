import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

// Source: shadcn/ui (21st.dev registry) — chosen for its radix-based accessible
// slot pattern and CVA variant system; restyled here to CodeHurdle design tokens.
// No decorative animation lives in this file — see components/motion/ for that.

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  // Base: layout, focus ring (ink-offset), disabled, active press.
  // focus-visible uses amber ring to match --ring token in globals.css.
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2 focus-visible:ring-offset-ink disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 cursor-pointer active:scale-[0.98]",
  {
    variants: {
      variant: {
        // Primary CTA — amber fills from token; dark ink text for contrast.
        default:
          "bg-amber text-ink font-semibold hover:bg-amber/90 shadow-md shadow-amber/20 border border-amber/50",
        // Structural outline — sits on dark backgrounds, no fill.
        outline:
          "border border-slate/30 bg-ink/40 text-paper hover:bg-slate/10 hover:border-slate/50 hover:text-white",
        // Secondary muted — slate-tinted panel button.
        secondary:
          "bg-slate/15 text-paper border border-slate/20 hover:bg-slate/25 hover:border-slate/40",
        // Ghost — zero-chrome, subtle hover for nav/icon actions.
        ghost: "text-slate hover:text-paper hover:bg-slate/10",
        // Success — mirrors amber pattern but in success token.
        success:
          "bg-success text-ink font-semibold hover:bg-success/90 shadow-md shadow-success/20 border border-success/50",
        // Link — inline inline; no box, just an underline affordance.
        link: "text-amber underline-offset-4 hover:underline p-0 h-auto",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-12 rounded-lg px-6 text-base font-semibold",
        icon: "h-10 w-10 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
