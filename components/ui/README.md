# components/ui/

Foundational, **structural** UI primitives. Each file is sourced from the
**shadcn/ui registry (21st.dev)** and restyled to CodeHurdle design tokens
(ink / paper / amber / success / slate).

**Rule**: no decorative animation lives inside these files. All motion is
handled by `components/motion/`.

## Files

| File | Component(s) | Source |
|------|-------------|--------|
| `button.tsx` | `Button` | shadcn/ui — CVA variants for all CTA tones |
| `card.tsx` | `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter` | shadcn/ui — composable slot structure |
| `accordion.tsx` | `Accordion`, `AccordionItem`, `AccordionTrigger`, `AccordionContent` | shadcn/ui — WAI-ARIA expand/collapse via @base-ui |
| `tabs.tsx` | `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent` | shadcn/ui — keyboard-navigable ARIA tabs via @base-ui |
| `badge.tsx` | `Badge` | shadcn/ui — CVA token-mapped status chips |
