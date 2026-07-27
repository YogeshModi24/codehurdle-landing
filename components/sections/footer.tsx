import React from "react";
import Link from "next/link";
import { Terminal, Heart, Globe, MessageSquare, Code2 } from "lucide-react";
import { footerSections } from "@/lib/data";

export function Footer() {
  return (
    <footer className="bg-ink border-t border-slate/20 pt-16 pb-12 text-slate text-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate/15">
          
          {/* Brand Info Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2 text-white">
              <div className="size-8 rounded-lg bg-amber/15 border border-amber/30 flex items-center justify-center text-amber">
                <Terminal className="size-4" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight">
                Code<span className="text-amber">Hurdle</span>
              </span>
            </Link>
            
            <p className="text-slate text-sm leading-relaxed max-w-sm">
              The structured interview preparation platform for aspiring software engineers. Master patterns, build confidence, and land top-tier tech roles.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="p-2.5 rounded-lg bg-slate/10 hover:bg-slate/20 text-slate hover:text-white transition-colors" aria-label="GitHub Repository">
                <Code2 className="size-4" />
              </a>
              <a href="#" className="p-2.5 rounded-lg bg-slate/10 hover:bg-slate/20 text-slate hover:text-white transition-colors" aria-label="Community Discord">
                <MessageSquare className="size-4" />
              </a>
              <a href="#" className="p-2.5 rounded-lg bg-slate/10 hover:bg-slate/20 text-slate hover:text-white transition-colors" aria-label="Official Website">
                <Globe className="size-4" />
              </a>
            </div>
          </div>

          {/* Footer Link Sections */}
          {footerSections.map((section) => (
            <div key={section.title} className="space-y-3">
              <h4 className="font-display font-bold text-white text-base">
                {section.title}
              </h4>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-slate hover:text-amber transition-colors text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate/70">
          <p>© {new Date().getFullYear()} CodeHurdle Platform Inc. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with <Heart className="size-3.5 text-amber fill-amber" /> for software engineering candidates.
          </p>
        </div>
      </div>
    </footer>
  );
}
