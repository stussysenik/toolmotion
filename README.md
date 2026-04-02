# toolmotion

> Motion system for complex, productivity-focused software.

toolmotion is a semantic motion vocabulary for software where people spend hours working — dashboards, admin panels, AI workspaces, developer tools, and workflow applications. It provides pre-tuned tokens, spring presets, and interaction patterns that make dense, stateful interfaces feel fast, clear, and alive without being noisy.

## The Problem

Most animation libraries optimize for marketing pages and consumer apps. When teams building serious software need motion, they face a gap:

- Consumer-app defaults (bouncy, playful, celebratory) feel wrong in tools with tables, inspectors, and background jobs
- Hand-rolling animation values for every panel, toast, and command menu wastes time and produces inconsistency
- Reduced motion is treated as a late accessibility patch, not a design contract
- Nobody has built a motion system that takes keyboard speed, information density, and interruptibility seriously

## The Approach

- **Semantic, not decorative** — every pattern has a job: explain state change, preserve context, communicate hierarchy
- **Springs over keyframes** — physics-based motion is interruptible by nature; users don't wait for animations to finish
- **Reduced motion built in** — every pattern ships with a reduced-motion variant as part of the API contract
- **Framework-agnostic core** — plain TypeScript tokens and patterns you can use with any animation runtime, plus a React adapter at `toolmotion/react`

## Quick Start

```bash
npm install toolmotion
```

```ts
import { getPattern, springs } from "toolmotion";

const panel = getPattern("panel");
// → { initial, animate, exit, transition, reducedMotion, notes, useFor }
```

With the React adapter:

```tsx
import { motion } from "motion/react";
import { usePatternMotion } from "toolmotion/react";

function CommandDeck() {
  const { props } = usePatternMotion("commandMenu");
  return <motion.div {...props}>Palette</motion.div>;
}
```

## Patterns

| Pattern | Intent | Common Surfaces |
|---------|--------|-----------------|
| `panel` | Anchored side surface entering from an edge | Inspector, side panel, split-view detail |
| `commandMenu` | Immediate keyboard-opened overlay | Command palette, quick switcher, spotlight |
| `inspector` | Calm detail pane anchored to selection | Properties panel, metadata drawer |
| `toast` | Informative, not celebratory notification | Toast, banner, ephemeral success state |
| `modal` | Decisive blocking moment with weight | Dialog, confirmation, destructive action |
| `rowInsert` | Structural continuity in lists and tables | Table row, feed item, filter result |
| `inlineValidation` | Local, quiet form feedback | Field help, inline error, assistive text |
| `progressSwap` | Status handoff without drawing attention | Job status, run state, save state |

## Demo

```bash
npm install && npm run demo
```

The playground shows each pattern in realistic tool surfaces with reduced-motion toggling and replay controls.

## Learn More

- [Vision](docs/VISION.md) — why this exists and where it's going
- [Design Language](docs/DESIGN.md) — token philosophy, motion character, vocabulary rules
- [Principles](docs/PRINCIPLES.md) — the 10 design laws
- [Architecture](docs/ARCHITECTURE.md) — repository layers and boundary rules
- [Roadmap](ROADMAP.md) — what's done and what's next
- [Contributing](CONTRIBUTING.md) — workflow, commits, and OpenSpec changes

## Status

Early, but demonstrable and consumable. The current version defines the initial motion vocabulary, includes a working demo playground, and ships a React adapter with system-aware reduced-motion support. The next milestone is visual regression coverage and dogfooding the system in a real tool surface.

## License

MIT
