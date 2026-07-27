"use client";

/**
 * JudgeRunner — mock IDE test-runner panel.
 *
 * Why Framer Motion directly (not React Bits / Aceternity):
 * This component is bespoke — it needs to coordinate a timed stagger loop
 * tied to our specific test-case copy, with a reset/replay cycle.
 * No library component maps to this interaction. Framer Motion is the
 * right orchestration layer for this, not a flourish library.
 *
 * Animation inventory (this component only):
 *   1. Card entrance   — one whileInView fade+slide (parent calls this or RevealOnScroll)
 *   2. Test-case tick  — staggered checkmark reveals, one source: Framer Motion
 *   3. Status line     — fade-in after all tests pass
 * Total: 1 entrance + stagger sequence. No stacking.
 */

import React, { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  Variants,
} from "framer-motion";
import { CheckCircle2, Circle, Loader2, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";

// ─── Types ────────────────────────────────────────────────────────────────────

interface TestCase {
  id: string;
  input: string;
  expected: string;
  label: string;
}

type RunState = "idle" | "running" | "passed";

// ─── Static data (isolated here — not in lib/data.ts because it's UI copy) ──

const CODE_LINES = [
  { id: "cl-1", tokens: [
    { text: "def ", cls: "text-[#FF7B72]" },
    { text: "twoSum", cls: "text-[#D2A8FF]" },
    { text: "(nums, target):", cls: "text-[#F0F6FC]" },
  ]},
  { id: "cl-2", tokens: [
    { text: "    seen ", cls: "text-[#F0F6FC]" },
    { text: "= ", cls: "text-[#FF7B72]" },
    { text: "{}", cls: "text-[#F5A623]" },
  ]},
  { id: "cl-3", tokens: [
    { text: "    ", cls: "" },
    { text: "for ", cls: "text-[#FF7B72]" },
    { text: "i, n ", cls: "text-[#F0F6FC]" },
    { text: "in ", cls: "text-[#FF7B72]" },
    { text: "enumerate", cls: "text-[#D2A8FF]" },
    { text: "(nums):", cls: "text-[#F0F6FC]" },
  ]},
  { id: "cl-4", tokens: [
    { text: "        comp ", cls: "text-[#F0F6FC]" },
    { text: "= ", cls: "text-[#FF7B72]" },
    { text: "target ", cls: "text-[#F0F6FC]" },
    { text: "- ", cls: "text-[#FF7B72]" },
    { text: "n", cls: "text-[#F0F6FC]" },
  ]},
  { id: "cl-5", tokens: [
    { text: "        ", cls: "" },
    { text: "if ", cls: "text-[#FF7B72]" },
    { text: "comp ", cls: "text-[#F0F6FC]" },
    { text: "in ", cls: "text-[#FF7B72]" },
    { text: "seen: ", cls: "text-[#F0F6FC]" },
    { text: "return ", cls: "text-[#FF7B72]" },
    { text: "[seen[comp], i]", cls: "text-[#F5A623]" },
  ]},
];

const TEST_CASES: TestCase[] = [
  { id: "tc-1", label: "Test 1", input: "[2,7,11,15], 9",  expected: "[0, 1]" },
  { id: "tc-2", label: "Test 2", input: "[3,2,4], 6",      expected: "[1, 2]" },
  { id: "tc-3", label: "Test 3", input: "[3,3], 6",        expected: "[0, 1]" },
  { id: "tc-4", label: "Edge",   input: "[-1,-2,-3], -5",  expected: "[0, 2]" },
];

// How long each test-case reveal is spaced, and the loop reset delay (ms)
const TICK_DELAY_MS = 420;
const LOOP_RESET_MS = 6000;

// ─── Framer variants ──────────────────────────────────────────────────────────

const checkVariants: Variants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 400, damping: 20 },
  },
};

const statusVariants: Variants = {
  hidden: { opacity: 0, y: 4 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

// ─── Component ────────────────────────────────────────────────────────────────

export interface JudgeRunnerProps {
  className?: string;
}

export function JudgeRunner({ className }: JudgeRunnerProps) {
  const shouldReduceMotion = useReducedMotion();

  // In reduced-motion mode: show static "all passed" state immediately.
  const [passedCount, setPassedCount] = useState<number>(
    shouldReduceMotion ? TEST_CASES.length : 0
  );
  const [runState, setRunState] = useState<RunState>(
    shouldReduceMotion ? "passed" : "idle"
  );

  useEffect(() => {
    if (shouldReduceMotion) return;

    let timeouts: ReturnType<typeof setTimeout>[] = [];

    function runCycle() {
      // Reset
      setPassedCount(0);
      setRunState("running");

      // Tick each test case in sequence
      TEST_CASES.forEach((_, idx) => {
        const t = setTimeout(
          () => setPassedCount(idx + 1),
          (idx + 1) * TICK_DELAY_MS
        );
        timeouts.push(t);
      });

      // Mark done
      const doneT = setTimeout(
        () => setRunState("passed"),
        (TEST_CASES.length + 1) * TICK_DELAY_MS
      );
      timeouts.push(doneT);
    }

    // Initial run after card entrance settles
    const initT = setTimeout(runCycle, 1200);
    timeouts.push(initT);

    // Loop
    const loopT = setInterval(() => {
      timeouts.forEach(clearTimeout);
      timeouts = [];
      runCycle();
      // re-register inner timeouts for next cycle — handled by runCycle
    }, LOOP_RESET_MS);

    return () => {
      timeouts.forEach(clearTimeout);
      clearInterval(loopT);
    };
  }, [shouldReduceMotion]);

  const allPassed = passedCount === TEST_CASES.length;

  return (
    <div
      className={cn(
        // Why: dark card surface, mono font throughout — matches the IDE aesthetic
        "rounded-2xl border border-slate/20 bg-[#161B22] shadow-2xl shadow-black/40 overflow-hidden",
        className
      )}
      // a11y: this panel is decorative/illustrative. Its content isn't
      // meaningful to screen readers (code snippets are marketing copy).
      role="img"
      aria-label="Mock code judge panel showing a Two Sum solution with all 4 test cases passing"
    >
      {/* ── Window chrome ── */}
      <div className="flex items-center gap-2 px-4 py-3 bg-[#0D1117]/60 border-b border-slate/15">
        {/* Traffic-light dots — decorative */}
        <span aria-hidden="true" className="flex items-center gap-1.5">
          <span className="size-3 rounded-full bg-[#F85149]/80" />
          <span className="size-3 rounded-full bg-[#F5A623]/80" />
          <span className="size-3 rounded-full bg-[#3FB950]/80" />
        </span>
        <span className="ml-2 flex items-center gap-1.5 font-mono text-xs text-slate/70">
          <Terminal aria-hidden="true" className="size-3.5" />
          judge-runner.py
        </span>
        <span className="ml-auto font-mono text-[10px] text-slate/40">
          Two Sum · Hash Map Pattern
        </span>
      </div>

      {/* ── Code snippet ── */}
      <div className="px-5 pt-4 pb-3 border-b border-slate/10">
        <pre
          className="font-mono text-[13px] leading-6 select-none"
          aria-hidden="true" // decorative code — screen readers skip
        >
          {CODE_LINES.map((line, lineIdx) => (
            <div key={line.id} className="flex">
              {/* Line numbers */}
              <span className="select-none w-5 mr-4 text-slate/30 text-right shrink-0">
                {lineIdx + 1}
              </span>
              <span>
                {line.tokens.map((tok, tokIdx) => (
                  <span key={tokIdx} className={tok.cls}>
                    {tok.text}
                  </span>
                ))}
              </span>
            </div>
          ))}
        </pre>
      </div>

      {/* ── Test case results ── */}
      <div className="px-5 py-4 space-y-2.5">
        <div className="flex items-center justify-between mb-3">
          <span className="font-mono text-[11px] font-bold text-slate/60 uppercase tracking-wider">
            Test Results
          </span>
          {/* Running indicator */}
          <AnimatePresence mode="wait">
            {runState === "running" && (
              <motion.span
                key="running"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-1.5 font-mono text-[10px] text-amber"
                aria-live="polite"
                aria-label="Running tests"
              >
                <Loader2 aria-hidden="true" className="size-3 animate-spin" />
                Running…
              </motion.span>
            )}
            {runState === "passed" && (
              <motion.span
                key="passed"
                variants={statusVariants}
                initial="hidden"
                animate="visible"
                className="font-mono text-[10px] text-success font-semibold"
                aria-live="polite"
              >
                ✓ All tests passed
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {TEST_CASES.map((tc, idx) => {
          const isPassed = passedCount > idx;
          return (
            <div
              key={tc.id}
              className="flex items-center gap-3 font-mono text-[12px]"
            >
              {/* Icon: animate from Circle → CheckCircle2 */}
              <div className="relative size-4 shrink-0" aria-hidden="true">
                {isPassed ? (
                  <AnimatePresence>
                    <motion.span
                      key="check"
                      variants={checkVariants}
                      initial={shouldReduceMotion ? "visible" : "hidden"}
                      animate="visible"
                      className="absolute inset-0 flex items-center justify-center text-success"
                    >
                      <CheckCircle2 className="size-4" />
                    </motion.span>
                  </AnimatePresence>
                ) : (
                  <Circle className="size-4 text-slate/30" />
                )}
              </div>

              {/* Label + meta */}
              <span
                className={cn(
                  "font-semibold transition-colors duration-200",
                  isPassed ? "text-success" : "text-slate/50"
                )}
              >
                {tc.label}
              </span>
              <span className="text-slate/40 truncate">
                input:{" "}
                <span className="text-slate/70">{tc.input}</span>
              </span>
              <span className="ml-auto text-slate/40 shrink-0">
                → <span className={isPassed ? "text-success" : "text-slate/40"}>{tc.expected}</span>
              </span>
            </div>
          );
        })}
      </div>

      {/* ── Footer status bar ── */}
      <div className="px-5 py-2.5 border-t border-slate/10 bg-[#0D1117]/40 flex items-center justify-between font-mono text-[10px] text-slate/50">
        <span>Python 3.11 · O(n) time · O(n) space</span>
        <span
          className={cn(
            "font-semibold transition-colors duration-300",
            allPassed ? "text-success" : "text-slate/30"
          )}
        >
          {allPassed ? "4/4 Passed" : `${passedCount}/4 Passed`}
        </span>
      </div>
    </div>
  );
}
