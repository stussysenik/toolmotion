# Architecture

## Current Shape

`toolmotion` is intentionally a framework-agnostic core package first.

The current shipping surface is:

- motion tokens in `src/tokens.ts`
- spring presets in `src/springs.ts`
- semantic pattern definitions in `src/patterns.ts`
- root exports in `src/index.ts`

That keeps the system small while the semantics are still being proven.

## Layer Map

### 1. Core Motion System

This is the only implemented runtime layer today.

Responsibilities:

- define tokens, springs, pattern specs, and shared types
- stay framework-neutral
- encode reduced-motion behavior as part of the API contract

Must not include:

- React-specific hooks or components
- demo-only code
- publishing or workflow logic

### 2. Framework Adapters

This is now the first implemented expansion layer.

Responsibilities:

- translate core semantics into framework-specific primitives
- preserve the intent of the core patterns
- document any unavoidable platform-specific divergence

Examples:

- `toolmotion/react` (implemented)
- CSS helper adapters
- future native mappings

### 3. Demo And Documentation Surfaces

This layer proves the system in realistic tool interfaces.

Responsibilities:

- showcase patterns in product-like surfaces
- validate reduced-motion behavior
- provide adoption examples

These surfaces consume the core system and adapters. They do not define new canonical motion values on their own.

### 4. Governance And Delivery

This layer keeps the project maintainable.

Responsibilities:

- OpenSpec change planning
- contribution rules
- commit conventions
- CI validation
- release automation

## Near-Term Repository Strategy

Do not convert this repository into a monorepo yet.

The near-term shape is:

- keep the current TypeScript package as the core runtime
- add architecture and contribution docs around it
- add automated release tooling
- add adapters and demo apps only when there is enough concrete code to justify a new package or app boundary

## Documentation Architecture

The project documentation is organized by audience and purpose:

- **README** — landing page: 30-second pitch, quick start, pattern table, links to depth
- **docs/VISION.md** — north star: problem statement, thesis, success criteria, differentiation
- **docs/DESIGN.md** — design language: motion character, token philosophy, vocabulary rules, scope boundaries
- **docs/PRINCIPLES.md** — the 10 design laws governing motion decisions
- **docs/ARCHITECTURE.md** — this file: repository layers, boundary rules, doc map
- **ROADMAP.md** — current status and phase plan
- **CONTRIBUTING.md** — workflow, commit conventions, OpenSpec change process

Each document has exactly one job. Content has a single canonical home — other documents may summarize in one sentence and link, but never duplicate paragraphs.

## Boundary Rules

- Root package exports stay framework-agnostic.
- Adapters consume core semantics instead of duplicating values.
- Demo surfaces prove the semantics instead of redefining them.
- Governance files describe how changes move from proposal to release.
