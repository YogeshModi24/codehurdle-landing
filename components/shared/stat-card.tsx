import React from "react";
import { cn } from "@/lib/utils";

export interface StatCardProps {
  value: string;
  label: string;
  caption?: string;
  icon?: React.ReactNode;
  className?: string;
  variant?: "default" | "amber-dim";
}

export function StatCard({
  value,
  label,
  caption,
  icon,
  className,
  variant = "default",
}: StatCardProps) {
  return (
    <div
      className={cn(
        "p-6 rounded-2xl border transition-all duration-300 flex flex-col justify-between shadow-xl",
        variant === "amber-dim"
          ? "bg-amber-dim border-amber/30 hover:border-amber/50"
          : "bg-[#161B22]/90 border-slate/20 hover:border-slate/40 backdrop-blur-sm",
        className
      )}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-slate">{label}</span>
        {icon && (
          <div className="size-8 rounded-lg bg-amber/10 border border-amber/20 flex items-center justify-center text-amber">
            {icon}
          </div>
        )}
      </div>

      <div className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-2">
        {value}
      </div>

      {caption && (
        <p className="font-mono text-xs text-slate-400 leading-relaxed border-t border-slate/15 pt-2 mt-1">
          {caption}
        </p>
      )}
    </div>
  );
}
