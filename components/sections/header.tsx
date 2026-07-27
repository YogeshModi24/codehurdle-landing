"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Terminal, Menu, X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { navLinks } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-ink/85 backdrop-blur-md border-b border-slate/20 py-3 shadow-lg shadow-black/40"
          : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 text-white hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-amber rounded-md"
          >
            <div className="size-9 rounded-lg bg-amber/15 border border-amber/30 flex items-center justify-center text-amber">
              <Terminal className="size-5" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight">
              Code<span className="text-amber">Hurdle</span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-slate hover:text-white transition-colors focus:outline-none focus:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="#product"
              className="text-sm font-medium text-slate hover:text-white transition-colors"
            >
              Sign In
            </a>
            <Button size="sm" className="font-semibold shadow-sm">
              Start Free Prep
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate hover:text-white hover:bg-slate/10 focus:outline-none focus:ring-2 focus:ring-amber"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pt-4 pb-6 mt-3 border-t border-slate/20 bg-ink/95 rounded-b-2xl animate-in slide-in-from-top-2 duration-200">
            <nav className="flex flex-col space-y-4 px-2" aria-label="Mobile Navigation">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-medium text-slate hover:text-amber py-2 px-3 rounded-md hover:bg-slate/10 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4 border-t border-slate/15 flex flex-col gap-3 px-3">
                <Button size="default" className="w-full justify-center">
                  Start Free Prep Path <ArrowRight className="size-4 ml-1" />
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
