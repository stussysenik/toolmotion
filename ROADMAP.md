# Roadmap

## Where We Are Now

toolmotion has a working foundation: 8 semantic patterns, motion tokens, spring presets, a React adapter, and a demo playground proving the system in realistic tool surfaces. The core vocabulary is coherent and the project is consumable via npm.

What's missing is adoption infrastructure — documentation that communicates the vision clearly, visual regression coverage, and at least one real production tool using the system.

For the full vision, see [docs/VISION.md](docs/VISION.md).

## Phase 1: System Foundation (complete)

Define the semantics that the entire system builds on.

- Motion principles documented
- Duration, easing, distance, blur, and scale tokens defined
- Spring presets tuned for productivity software
- First pattern set (8 patterns) with reduced-motion variants
- Architecture and contribution docs

## Phase 2: Pattern Demos (complete)

Prove the system works in realistic interfaces, not abstract galleries.

- Demo playground running as a Vite app
- Each pattern shown in a tool-oriented scene
- Reduced-motion preview mode
- Replay controls without page refresh
- Story catalog with semantic metadata per pattern

## Phase 3: React Adapter (complete)

Make adoption easy for React teams.

- `toolmotion/react` subpath export
- `resolvePatternMotion()` for static resolution
- `usePatternMotion()` hook with system-aware reduced-motion
- Full TypeScript type safety

## Phase 4: Production Quality (in progress)

Make the project credible for real adoption.

- Tests for exported contracts and adapter behavior
- Visual regression coverage for demo scenes
- Performance profiling notes
- Accessibility audit
- Stable versioning via semantic-release

## Phase 5: Cross-Platform Expansion (future)

Validate the semantics beyond web.

- Explore SwiftUI counterpart
- Compare web and native motion semantics
- Identify shared primitives vs platform-specific behavior
- First native pattern examples
