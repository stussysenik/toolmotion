# toolmotion

Motion system for complex tools.

`toolmotion` is a web-first set of motion tokens and interaction patterns for dense, keyboard-heavy, stateful software: internal tools, AI workspaces, developer products, dashboards, admin panels, and workflow apps.

Most animation libraries optimize for marketing pages or generic app polish.
This project is for a different class of software:

- tools with lots of state
- tools with logs, panels, tables, inspectors, and background jobs
- tools where motion must clarify, not distract
- tools where keyboard speed and interruption matter

## Design Goal

Build a reusable motion system for software that people work in for hours.

That means motion should be:

- `fast`
- `interruptible`
- `state-preserving`
- `dense-interface friendly`
- `reduced-motion aware`
- `good at communicating system change`

## What Is In Scope

`toolmotion` starts with:

- semantic duration and easing tokens
- spring presets for productivity software
- reusable motion patterns for tool UIs
- guidance for when not to animate

Examples of target patterns:

- command menus
- inspector panels
- side sheets
- toasts
- row insertion and removal
- inline validation
- loading and completion transitions
- layout continuity between views

## What Is Not In Scope

- decorative landing-page motion
- novelty animation for its own sake
- hero sections and scroll-jacking
- overly bouncy consumer-app defaults

## Principles

See [docs/PRINCIPLES.md](docs/PRINCIPLES.md).
See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the repository layer map.

Short version:

1. Motion should explain change.
2. Motion should never fight keyboard speed.
3. Exit transitions should be quieter than enter transitions.
4. High-frequency interactions should barely animate.
5. Dense tools need continuity more than spectacle.

## Package Shape

The initial package exports:

- motion tokens
- spring presets
- semantic pattern definitions

These are plain TypeScript objects so you can adapt them to `motion`, CSS transitions, or your own rendering layer.

## Framework Stance

`toolmotion` is intentionally framework-light.

The plan is:

- framework-agnostic core package
- React adapter first
- Vite-powered demo app
- other frameworks only after the system is proven

This is why the project is not starting inside Redwood, SvelteKit, or Remix.

Those can become good consumers later.
They are not the right foundation for the system itself.

## Example

```ts
import { getPattern, springs } from "toolmotion";

const panel = getPattern("panel");

// Example with motion/react
const motionProps = {
  initial: panel.initial,
  animate: panel.animate,
  exit: panel.exit,
  transition: panel.transition ?? springs.productive,
};
```

## Initial Patterns

- `panel`
- `commandMenu`
- `inspector`
- `toast`
- `modal`
- `rowInsert`
- `inlineValidation`
- `progressSwap`

## Roadmap

See [ROADMAP.md](ROADMAP.md).

The immediate plan is:

1. stabilize principles and pattern vocabulary
2. add docs and live demos
3. create a `motion/react` adapter
4. build example tool surfaces using the system
5. explore a SwiftUI companion once the semantics are stable

## Project Workflow

This repository now uses:

- OpenSpec for change planning under `openspec/changes/`
- conventional commits for release intent
- `semantic-release` for automated GitHub and npm releases from `main`

Contribution details live in [CONTRIBUTING.md](CONTRIBUTING.md).

## Demo Playground

The repo now includes a React/Vite playground for the current pattern set.

Run it locally:

```bash
npm install
npm run demo
```

Useful companion commands:

```bash
npm run test:run
npm run demo:build
```

The playground is designed as a tool workbench rather than a generic gallery:

- pattern rail on the left
- animated preview stage in the center
- semantic notes and reduced-motion controls on the right

## Why This Exists

This project is meant to sit at the intersection of:

- interaction systems
- design engineering
- developer tools
- AI-native interfaces
- product software with real operational complexity

It should eventually become a strong answer to a real question:

`What should motion feel like in serious software?`

## Status

Early, but now demonstrable.

The current version defines the initial system shape and includes a working demo playground for the core patterns.
The next milestone is extracting a `toolmotion/react` adapter from the proven demo behaviors.

## License

MIT
